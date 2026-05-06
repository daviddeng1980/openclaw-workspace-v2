"""
AI智能图片标注 - 标注API接口
"""
import base64
import uuid
import os
from io import BytesIO
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field, field_validator
from fastapi import APIRouter, HTTPException, File, UploadFile, Form
from PIL import Image
import aiofiles

from app.services.vision import VisionModelService
from app.services.converter import (
    AnnotationConverter,
    CoordinateConverter,
    YOLOBbox
)
from app.services.renderer import ImageRenderer

router = APIRouter()

# 初始化服务
vision_service = VisionModelService()
converter = AnnotationConverter()
renderer = ImageRenderer()


# ==================== 请求/响应模型 ====================

class AnnotateRequest(BaseModel):
    """标注请求"""
    image: str = Field(..., description="图片Base64编码")
    prompt: str = Field(..., description="识别提示词，如'识别图片中的汽车'")
    confidence: float = Field(0.5, ge=0.0, le=1.0, description="置信度阈值")
    max_objects: int = Field(10, ge=1, le=100, description="最大目标数")
    output_format: str = Field("yolo", description="输出格式: yolo/coco/pixel")
    
    @field_validator('image')
    @classmethod
    def validate_image(cls, v):
        if not v:
            raise ValueError("图片不能为空")
        return v


class BboxResult(BaseModel):
    """边界框结果"""
    x_min: float
    y_min: float
    x_max: float
    y_max: float
    width: float
    height: float


class AnnotationObject(BaseModel):
    """标注对象"""
    class_id: int
    class_name: str
    x_center: float
    y_center: float
    width: float
    height: float
    confidence: float
    bbox_pixel: Optional[BboxResult] = None


class AnnotateResponse(BaseModel):
    """标注响应"""
    success: bool
    message: str = ""
    annotations: List[AnnotationObject]
    image_size: Dict[str, int]
    yolo_txt: str = ""
    total_objects: int
    annotated_image: Optional[str] = None  # 带框图片Base64


# ==================== API接口 ====================

@router.post("/annotate", response_model=AnnotateResponse)
async def annotate_image(
    image: str = Form(..., description="图片Base64"),
    prompt: str = Form(..., description="识别提示词"),
    confidence: float = Form(0.5, description="置信度阈值"),
    max_objects: int = Form(10, description="最大目标数"),
    output_format: str = Form("yolo", description="输出格式")
):
    """
    AI图片标注接口
    
    上传图片和提示词，返回YOLO格式标注
    """
    try:
        # 1. 处理图片
        image_data = _process_image_base64(image)
        
        # 2. 获取图片尺寸
        img = Image.open(BytesIO(image_data))
        img_width, img_height = img.size
        image_b64 = base64.b64encode(image_data).decode()
        
        # 3. 调用视觉模型识别
        raw_annotations = await vision_service.annotate(
            image_base64=image_b64,
            prompt=prompt,
            image_width=img_width,
            image_height=img_height
        )
        
        # 4. 过滤和限制
        raw_annotations = [
            ann for ann in raw_annotations
            if ann.get("confidence", 0) >= confidence
        ][:max_objects]
        
        # 5. 转换为YOLO格式
        yolo_annotations = converter.convert_to_yolo(
            raw_annotations,
            img_width,
            img_height
        )
        
        # 6. 构建响应
        annotations = []
        for yolo_ann in yolo_annotations:
            # 计算像素坐标
            pixel_bbox = yolo_ann.to_pixel(img_width, img_height)
            
            annotations.append(AnnotationObject(
                class_id=yolo_ann.class_id,
                class_name=yolo_ann.class_name,
                x_center=yolo_ann.x_center,
                y_center=yolo_ann.y_center,
                width=yolo_ann.width,
                height=yolo_ann.height,
                confidence=yolo_ann.confidence,
                bbox_pixel=BboxResult(
                    x_min=round(pixel_bbox.x_min, 1),
                    y_min=round(pixel_bbox.y_min, 1),
                    x_max=round(pixel_bbox.x_max, 1),
                    y_max=round(pixel_bbox.y_max, 1),
                    width=round(pixel_bbox.width, 1),
                    height=round(pixel_bbox.height, 1)
                )
            ))
        
        # 7. 生成YOLO txt
        yolo_txt = converter.to_yolo_txt(yolo_annotations)
        
        # 8. 绘制带框图片
        annotated_image = None
        if annotations:
            # 构建绘制用的标注数据
            draw_annotations = []
            for yolo_ann in yolo_annotations:
                pixel_bbox = yolo_ann.to_pixel(img_width, img_height)
                draw_annotations.append({
                    "class_id": yolo_ann.class_id,
                    "class_name": yolo_ann.class_name,
                    "bbox": [pixel_bbox.x_min, pixel_bbox.y_min, pixel_bbox.x_max, pixel_bbox.y_max]
                })
            
            # 绘制带框图片
            annotated_image = renderer.draw_annotations_base64(
                image_b64, draw_annotations, img_width, img_height
            )
            annotated_image = f"data:image/png;base64,{annotated_image}"
        
        return AnnotateResponse(
            success=True,
            message="识别成功",
            annotations=annotations,
            image_size={"width": img_width, "height": img_height},
            yolo_txt=yolo_txt,
            total_objects=len(annotations),
            annotated_image=annotated_image
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/annotate/json", response_model=AnnotateResponse)
async def annotate_image_json(request: AnnotateRequest):
    """JSON格式的标注接口"""
    return await annotate_image(
        image=request.image,
        prompt=request.prompt,
        confidence=request.confidence,
        max_objects=request.max_objects,
        output_format=request.output_format
    )


@router.post("/annotate/file", response_model=AnnotateResponse)
async def annotate_upload_file(
    file: UploadFile = File(...),
    prompt: str = Form(..., description="识别提示词"),
    confidence: float = Form(0.5),
    max_objects: int = Form(10)
):
    """文件上传方式的标注接口"""
    try:
        # 读取文件
        image_data = await file.read()
        image_b64 = base64.b64encode(image_data).decode()
        
        # 获取尺寸
        img = Image.open(BytesIO(image_data))
        img_width, img_height = img.size
        
        # 识别
        raw_annotations = await vision_service.annotate(
            image_base64=image_b64,
            prompt=prompt,
            image_width=img_width,
            image_height=img_height
        )
        
        # 过滤和转换
        raw_annotations = [
            ann for ann in raw_annotations
            if ann.get("confidence", 0) >= confidence
        ][:max_objects]
        
        yolo_annotations = converter.convert_to_yolo(
            raw_annotations, img_width, img_height
        )
        
        # 构建响应
        annotations = []
        for yolo_ann in yolo_annotations:
            pixel_bbox = yolo_ann.to_pixel(img_width, img_height)
            annotations.append(AnnotationObject(
                class_id=yolo_ann.class_id,
                class_name=yolo_ann.class_name,
                x_center=yolo_ann.x_center,
                y_center=yolo_ann.y_center,
                width=yolo_ann.width,
                height=yolo_ann.height,
                confidence=yolo_ann.confidence,
                bbox_pixel=BboxResult(
                    x_min=round(pixel_bbox.x_min, 1),
                    y_min=round(pixel_bbox.y_min, 1),
                    x_max=round(pixel_bbox.x_max, 1),
                    y_max=round(pixel_bbox.y_max, 1),
                    width=round(pixel_bbox.width, 1),
                    height=round(pixel_bbox.height, 1)
                )
            ))
        
        yolo_txt = converter.to_yolo_txt(yolo_annotations)
        
        # 绘制带框图片
        annotated_image = None
        if annotations:
            draw_annotations = []
            for yolo_ann in yolo_annotations:
                pixel_bbox = yolo_ann.to_pixel(img_width, img_height)
                draw_annotations.append({
                    "class_id": yolo_ann.class_id,
                    "class_name": yolo_ann.class_name,
                    "bbox": [pixel_bbox.x_min, pixel_bbox.y_min, pixel_bbox.x_max, pixel_bbox.y_max]
                })
            
            annotated_image = renderer.draw_annotations_base64(
                image_b64, draw_annotations, img_width, img_height
            )
            annotated_image = f"data:image/png;base64,{annotated_image}"
        
        return AnnotateResponse(
            success=True,
            message="识别成功",
            annotations=annotations,
            image_size={"width": img_width, "height": img_height},
            yolo_txt=yolo_txt,
            total_objects=len(annotations),
            annotated_image=annotated_image
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/classes")
async def get_classes():
    """获取支持的类别"""
    return {
        "classes": [
            {"id": 0, "name": "person", "description": "人物"},
            {"id": 1, "name": "car", "description": "汽车"},
            {"id": 2, "name": "truck", "description": "卡车"},
            {"id": 3, "name": "bus", "description": "公交车"},
            {"id": 4, "name": "motorcycle", "description": "摩托车"},
            {"id": 5, "name": "bicycle", "description": "自行车"},
            {"id": 6, "name": "dog", "description": "狗"},
            {"id": 7, "name": "cat", "description": "猫"},
            {"id": 8, "name": "bird", "description": "鸟"},
            {"id": 9, "name": "other", "description": "其他"}
        ]
    }


@router.post("/classes")
async def add_class(class_name: str = Form(...)):
    """添加自定义类别"""
    class_id = converter.add_class(class_name)
    return {
        "success": True,
        "class_id": class_id,
        "class_name": class_name
    }


@router.get("/formats")
async def get_formats():
    """获取支持的输出格式"""
    return {
        "formats": [
            {"name": "yolo", "description": "YOLO格式: class_id x_center y_center width height"},
            {"name": "coco", "description": "COCO格式: COCO JSON"},
            {"name": "pixel", "description": "像素坐标: x_min y_min x_max y_max"}
        ]
    }


# ==================== 辅助函数 ====================

def _process_image_base64(image: str) -> bytes:
    """处理Base64图片数据"""
    # 移除data URL前缀
    if "," in image:
        image = image.split(",", 1)[1]
    
    try:
        return base64.b64decode(image)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"图片解码失败: {str(e)}")


def _validate_image(image_data: bytes) -> Image.Image:
    """验证图片"""
    try:
        img = Image.open(BytesIO(image_data))
        # 转换为RGB
        if img.mode not in ("RGB", "L"):
            img = img.convert("RGB")
        return img
    except Exception:
        raise HTTPException(status_code=400, detail="无效的图片格式")
