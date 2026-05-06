"""
AI智能图片标注 - 图片绘制服务
在图片上绘制边界框和标签
"""
import base64
import io
from typing import List, Dict, Any, Tuple, Optional
from PIL import Image, ImageDraw, ImageFont
import random


# 预定义颜色方案
DEFAULT_COLORS = [
    (255, 0, 0),       # 红色
    (0, 255, 0),       # 绿色
    (0, 0, 255),       # 蓝色
    (255, 255, 0),     # 黄色
    (255, 0, 255),     # 紫色
    (0, 255, 255),     # 青色
    (255, 128, 0),     # 橙色
    (128, 0, 255),     # 紫罗兰
    (255, 0, 128),     # 玫瑰红
    (0, 128, 255),     # 天蓝
    (128, 255, 0),     # 草绿
    (255, 128, 128),   # 浅红
]


class ColorPalette:
    """颜色调色板"""
    
    def __init__(self, colors: List[Tuple[int, int, int]] = None):
        self.colors = colors or DEFAULT_COLORS
        self.class_colors = {}
    
    def get_color(self, class_id: int, class_name: str = None) -> Tuple[int, int, int]:
        """获取类别颜色"""
        # 如果已有映射，返回已有颜色
        if class_id in self.class_colors:
            return self.class_colors[class_id]
        
        # 如果有相同名称的类别，使用相同颜色
        if class_name:
            for cid, name in self.class_colors.items():
                if name == class_name:
                    return self.class_colors[cid]
        
        # 分配新颜色
        color = self.colors[class_id % len(self.colors)]
        self.class_colors[class_id] = color
        if class_name:
            self.class_colors[class_id] = (color[0], color[1], color[2], class_name)
        return color
    
    def reset(self):
        """重置调色板"""
        self.class_colors = {}


class ImageRenderer:
    """图片渲染器"""
    
    def __init__(self, font_size: int = 20, box_thickness: int = 3):
        self.font_size = font_size
        self.box_thickness = box_thickness
        self.palette = ColorPalette()
    
    def draw_annotations(
        self,
        image_data: bytes,
        annotations: List[Dict[str, Any]],
        img_width: int,
        img_height: int
    ) -> bytes:
        """
        在图片上绘制标注
        
        Args:
            image_data: 图片原始数据
            annotations: 标注列表 [{"class_id": 0, "class_name": "car", "bbox": [x_min, y_min, x_max, y_max]}, ...]
            img_width: 图片宽度
            img_height: 图片高度
        
        Returns:
            绘制后的图片数据
        """
        # 打开图片
        img = Image.open(io.BytesIO(image_data))
        
        # 转换为RGBA以便绘制
        if img.mode != 'RGBA':
            img = img.convert('RGBA')
        
        # 创建绘制对象
        draw = ImageDraw.Draw(img)
        
        # 尝试加载字体
        try:
            font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", self.font_size)
        except:
            try:
                font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", self.font_size)
            except:
                font = ImageFont.load_default()
        
        # 绘制每个标注
        for ann in annotations:
            class_id = ann.get("class_id", 0)
            class_name = ann.get("class_name", f"class_{class_id}")
            bbox = ann.get("bbox", ann.get("bbox_pixel", {}))
            
            # 获取坐标
            if isinstance(bbox, dict):
                x_min = bbox.get("x_min", 0)
                y_min = bbox.get("y_min", 0)
                x_max = bbox.get("x_max", 0)
                y_max = bbox.get("y_max", 0)
            else:
                x_min, y_min, x_max, y_max = bbox[0], bbox[1], bbox[2], bbox[3]
            
            # 获取颜色
            color = self.palette.get_color(class_id, class_name)
            
            # 绘制边界框
            self._draw_box(draw, x_min, y_min, x_max, y_max, color)
            
            # 绘制标签
            self._draw_label(draw, x_min, y_min, class_name, color, font)
        
        # 转换回RGB
        if img.mode != 'RGB':
            img = img.convert('RGB')
        
        # 转换为bytes
        output = io.BytesIO()
        img.save(output, format='PNG')
        return output.getvalue()
    
    def _draw_box(
        self,
        draw: ImageDraw.ImageDraw,
        x_min: float,
        y_min: float,
        x_max: float,
        y_max: float,
        color: Tuple[int, int, int]
    ):
        """绘制边界框"""
        # 确保坐标在有效范围内
        x_min = max(0, x_min)
        y_min = max(0, y_min)
        x_max = max(x_min + 1, x_max)
        y_max = max(y_min + 1, y_max)
        
        # 绘制矩形框
        for i in range(self.box_thickness):
            offset = i
            draw.rectangle(
                [x_min + offset, y_min + offset, x_max - offset, y_max - offset],
                outline=color,
                width=1
            )
    
    def _draw_label(
        self,
        draw: ImageDraw.ImageDraw,
        x: float,
        y: float,
        label: str,
        color: Tuple[int, int, int],
        font: ImageFont.FreeTypeFont
    ):
        """绘制标签"""
        # 获取文字尺寸
        bbox = draw.textbbox((0, 0), label, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        # 背景位置
        bg_x0 = x
        bg_y0 = max(0, y - text_height - 4)
        bg_x1 = x + text_width + 8
        bg_y1 = y
        
        # 绘制背景
        draw.rectangle([bg_x0, bg_y0, bg_x1, bg_y1], fill=color)
        
        # 绘制文字
        draw.text((x + 4, bg_y0 + 2), label, fill=(255, 255, 255), font=font)
    
    def draw_annotations_base64(
        self,
        image_base64: str,
        annotations: List[Dict[str, Any]],
        img_width: int,
        img_height: int
    ) -> str:
        """
        从Base64图片绘制标注，返回Base64
        
        Args:
            image_base64: 图片Base64
            annotations: 标注列表
            img_width: 图片宽度
            img_height: 图片高度
        
        Returns:
            绘制后的图片Base64
        """
        # 解码图片
        if "," in image_base64:
            image_base64 = image_base64.split(",", 1)[1]
        
        image_data = base64.b64decode(image_base64)
        
        # 绘制
        result_data = self.draw_annotations(image_data, annotations, img_width, img_height)
        
        # 编码返回
        return base64.b64encode(result_data).decode()


def draw_boxes_on_image(
    image_data: bytes,
    annotations: List[Dict[str, Any]],
    img_width: int,
    img_height: int
) -> bytes:
    """便捷函数：在图片上绘制边界框"""
    renderer = ImageRenderer()
    return renderer.draw_annotations(image_data, annotations, img_width, img_height)


def draw_boxes_on_image_base64(
    image_base64: str,
    annotations: List[Dict[str, Any]],
    img_width: int,
    img_height: int
) -> str:
    """便捷函数：在图片上绘制边界框（Base64版本）"""
    renderer = ImageRenderer()
    return renderer.draw_annotations_base64(image_base64, annotations, img_width, img_height)
