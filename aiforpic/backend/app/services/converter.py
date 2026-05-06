"""
AI智能图片标注 - 坐标转换服务
YOLO格式与像素坐标互转
"""
from typing import List, Dict, Any, Tuple, Optional
from dataclasses import dataclass
import math


@dataclass
class BoundingBox:
    """边界框"""
    x_min: float
    y_min: float
    x_max: float
    y_max: float
    
    @property
    def width(self) -> float:
        return self.x_max - self.x_min
    
    @property
    def height(self) -> float:
        return self.y_max - self.y_min
    
    @property
    def center(self) -> Tuple[float, float]:
        return (self.x_min + self.x_max) / 2, (self.y_min + self.y_max) / 2
    
    def to_dict(self) -> Dict[str, float]:
        return {
            "x_min": self.x_min,
            "y_min": self.y_min,
            "x_max": self.x_max,
            "y_max": self.y_max,
            "width": self.width,
            "height": self.height
        }


@dataclass
class YOLOBbox:
    """YOLO格式边界框"""
    class_id: int
    class_name: str
    x_center: float  # 0-1 相对坐标
    y_center: float
    width: float
    height: float
    confidence: float = 1.0
    
    def to_dict(self) -> Dict[str, Any]:
        return {
            "class_id": self.class_id,
            "class_name": self.class_name,
            "x_center": round(self.x_center, 6),
            "y_center": round(self.y_center, 6),
            "width": round(self.width, 6),
            "height": round(self.height, 6),
            "confidence": round(self.confidence, 2)
        }
    
    def to_pixel(self, img_width: int, img_height: int) -> BoundingBox:
        """转换为像素坐标"""
        x_center = self.x_center * img_width
        y_center = self.y_center * img_height
        w = self.width * img_width
        h = self.height * img_height
        
        return BoundingBox(
            x_min=x_center - w / 2,
            y_min=y_center - h / 2,
            x_max=x_center + w / 2,
            y_max=y_center + h / 2
        )
    
    def to_txt_line(self) -> str:
        """转换为YOLO txt格式行"""
        return f"{self.class_id} {self.x_center:.6f} {self.y_center:.6f} {self.width:.6f} {self.height:.6f}"


class CoordinateConverter:
    """坐标转换器"""
    
    @staticmethod
    def pixel_to_yolo(
        bbox: List[float],
        img_width: int,
        img_height: int
    ) -> Tuple[float, float, float, float]:
        """
        像素坐标转YOLO格式
        
        Args:
            bbox: [x_min, y_min, x_max, y_max] 像素坐标
            img_width: 图片宽度
            img_height: 图片高度
        
        Returns:
            (x_center, y_center, width, height) 相对坐标
        """
        x_min, y_min, x_max, y_max = bbox
        
        # 计算中心点
        x_center = (x_min + x_max) / 2
        y_center = (y_min + y_max) / 2
        
        # 计算宽高
        width = x_max - x_min
        height = y_max - y_min
        
        # 转换为相对坐标
        x_center_rel = x_center / img_width
        y_center_rel = y_center / img_height
        width_rel = width / img_width
        height_rel = height / img_height
        
        # 确保在有效范围内
        x_center_rel = max(0.0, min(1.0, x_center_rel))
        y_center_rel = max(0.0, min(1.0, y_center_rel))
        width_rel = max(0.0, min(1.0, width_rel))
        height_rel = max(0.0, min(1.0, height_rel))
        
        return x_center_rel, y_center_rel, width_rel, height_rel
    
    @staticmethod
    def yolo_to_pixel(
        x_center: float,
        y_center: float,
        width: float,
        height: float,
        img_width: int,
        img_height: int
    ) -> List[float]:
        """
        YOLO格式转像素坐标
        
        Args:
            x_center, y_center, width, height: YOLO相对坐标
            img_width: 图片宽度
            img_height: 图片高度
        
        Returns:
            [x_min, y_min, x_max, y_max] 像素坐标
        """
        # 转换为像素
        x_center_px = x_center * img_width
        y_center_px = y_center * img_height
        width_px = width * img_width
        height_px = height * img_height
        
        # 计算边界
        x_min = x_center_px - width_px / 2
        y_min = y_center_px - height_px / 2
        x_max = x_center_px + width_px / 2
        y_max = y_center_px + height_px / 2
        
        # 确保在有效范围内
        x_min = max(0, min(img_width, x_min))
        y_min = max(0, min(img_height, y_min))
        x_max = max(0, min(img_width, x_max))
        y_max = max(0, min(img_height, y_max))
        
        return [x_min, y_min, x_max, y_max]


class AnnotationConverter:
    """标注格式转换器"""
    
    def __init__(self, class_mapping: Optional[Dict[str, int]] = None):
        """
        初始化
        
        Args:
            class_mapping: 类别映射表 {"类别名": id}
        """
        self.class_mapping = class_mapping or {}
        self.reverse_mapping = {v: k for k, v in self.class_mapping.items()}
        self._next_class_id = len(self.class_mapping)
    
    def add_class(self, class_name: str) -> int:
        """添加类别"""
        if class_name in self.class_mapping:
            return self.class_mapping[class_name]
        
        class_id = self._next_class_id
        self.class_mapping[class_name] = class_id
        self.reverse_mapping[class_id] = class_name
        self._next_class_id += 1
        return class_id
    
    def convert_to_yolo(
        self,
        annotations: List[Dict[str, Any]],
        img_width: int,
        img_height: int,
        min_confidence: float = 0.0
    ) -> List[YOLOBbox]:
        """
        转换为YOLO格式
        
        Args:
            annotations: 原始标注 [{"class_name": "...", "bbox": [...], "confidence": ...}]
            img_width: 图片宽度
            img_height: 图片高度
            min_confidence: 最小置信度
        
        Returns:
            YOLO格式标注列表
        """
        yolo_annotations = []
        
        for ann in annotations:
            # 过滤低置信度
            confidence = ann.get("confidence", 1.0)
            if confidence < min_confidence:
                continue
            
            class_name = ann.get("class_name", "unknown")
            bbox = ann.get("bbox", [])
            
            if len(bbox) != 4:
                continue
            
            # 获取或创建类别ID
            if class_name not in self.class_mapping:
                self.add_class(class_name)
            class_id = self.class_mapping[class_name]
            
            # 转换坐标
            x_center, y_center, width, height = CoordinateConverter.pixel_to_yolo(
                bbox, img_width, img_height
            )
            
            yolo_annotations.append(YOLOBbox(
                class_id=class_id,
                class_name=class_name,
                x_center=x_center,
                y_center=y_center,
                width=width,
                height=height,
                confidence=confidence
            ))
        
        return yolo_annotations
    
    def to_yolo_txt(self, annotations: List[YOLOBbox]) -> str:
        """
        转换为YOLO txt格式
        
        Args:
            annotations: YOLO格式标注
        
        Returns:
            YOLO txt内容
        """
        lines = [ann.to_txt_line() for ann in annotations]
        return "\n".join(lines)
    
    def to_coco_format(
        self,
        annotations: List[YOLOBbox],
        img_width: int,
        img_height: int,
        image_id: int = 1,
        annotation_id: int = 1
    ) -> List[Dict[str, Any]]:
        """
        转换为COCO格式
        
        Args:
            annotations: YOLO格式标注
            img_width: 图片宽度
            img_height: 图片高度
            image_id: 图片ID
            annotation_id: 起始标注ID
        
        Returns:
            COCO格式标注列表
        """
        coco_annotations = []
        
        for ann in annotations:
            # 转换为像素坐标
            pixel_bbox = ann.to_pixel(img_width, img_height)
            
            coco_annotations.append({
                "id": annotation_id,
                "image_id": image_id,
                "category_id": ann.class_id,
                "bbox": [
                    pixel_bbox.x_min,
                    pixel_bbox.y_min,
                    pixel_bbox.width,
                    pixel_bbox.height
                ],
                "area": pixel_bbox.width * pixel_bbox.height,
                "iscrowd": 0,
                "confidence": ann.confidence
            })
            annotation_id += 1
        
        return coco_annotations


# ==================== 便捷函数 ====================

def convert_to_yolo_format(
    annotations: List[Dict[str, Any]],
    img_width: int,
    img_height: int,
    class_mapping: Dict[str, int] = None
) -> List[Dict[str, Any]]:
    """便捷函数：转换为YOLO格式"""
    converter = AnnotationConverter(class_mapping)
    yolo_annotations = converter.convert_to_yolo(annotations, img_width, img_height)
    return [ann.to_dict() for ann in yolo_annotations]


def annotations_to_txt(annotations: List[Dict[str, Any]]) -> str:
    """便捷函数：转换为YOLO txt"""
    converter = AnnotationConverter()
    yolo_annotations = converter.convert_to_yolo(
        annotations,
        annotations[0].get("img_width", 1) if annotations else 1,
        annotations[0].get("img_height", 1) if annotations else 1
    )
    return converter.to_yolo_txt(yolo_annotations)
