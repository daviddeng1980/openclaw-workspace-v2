"""
AI智能图片标注 - 多模态识别服务
基于 Moonshot Kimi K2.5 多模态模型
"""
import base64
import json
import re
import logging
import time
from typing import List, Dict, Any, Optional
from dataclasses import dataclass
import httpx

# 配置日志
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


# ==================== 配置 ====================
@dataclass
class ModelConfig:
    """模型配置"""
    api_key: str = "sk-wiSBIOYjEEgdjNfV40KBYoLD3xvHku50ZM9IblrrKNHsfeUY"
    base_url: str = "https://api.moonshot.cn/v1"
    model: str = "kimi-k2.5"
    temperature: float = 0.7
    max_tokens: int = 4096
    timeout: int = 120


# 默认配置
DEFAULT_CONFIG = ModelConfig()


# ==================== 核心服务 ====================

class VisionModelService:
    """多模态视觉模型服务"""
    
    def __init__(self, config: ModelConfig = None):
        self.config = config or DEFAULT_CONFIG
    
    async def annotate(
        self,
        image_base64: str,
        prompt: str,
        image_width: int,
        image_height: int,
        system_prompt: str = None
    ) -> List[Dict[str, Any]]:
        """
        标注图片
        
        Args:
            image_base64: 图片base64编码
            prompt: 用户提示词
            image_width: 图片宽度
            image_height: 图片高度
            system_prompt: 自定义系统提示词
        
        Returns:
            识别结果列表
        """
        start_time = time.time()
        
        # 构建提示词
        if system_prompt is None:
            system_prompt = self._build_system_prompt(prompt, image_width, image_height)
        
        # 调用API
        try:
            result = await self._call_api(image_base64, system_prompt)
            elapsed = time.time() - start_time
            logger.info(f"识别完成，耗时: {elapsed:.2f}秒, 结果数: {len(result)}")
            return result
        except Exception as e:
            logger.error(f"识别失败: {e}")
            raise
    
    def _build_system_prompt(self, prompt: str, width: int, height: int) -> str:
        """构建系统提示词"""
        return f"""你是一个目标检测助手。请分析以下图片并识别指定目标。

识别目标: {prompt}

请以JSON格式返回识别结果，格式如下:
{{
    "objects": [
        {{
            "class_name": "目标类别",
            "bbox": [x_min, y_min, x_max, y_max],
            "confidence": 0.0-1.0
        }}
    ]
}}

注意:
1. 返回的边界框必须是精确的像素坐标
2. 图片尺寸为 {width}x{height}
3. 只返回识别到的目标，不要返回不存在的对象
4. 如果没有识别到任何目标，返回空数组
5. 直接返回JSON，不要有任何其他文字
6. bbox格式: [左x, 上y, 右x, 下y]"""
    
    async def _call_api(
        self,
        image_base64: str,
        system_prompt: str
    ) -> List[Dict[str, Any]]:
        """调用API"""
        url = f"{self.config.base_url}/chat/completions"
        headers = {
            "Authorization": f"Bearer {self.config.api_key}",
            "Content-Type": "application/json"
        }
        
        messages = [
            {"role": "system", "content": system_prompt},
            {
                "role": "user",
                "content": [
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:image/jpeg;base64,{image_base64}"
                        }
                    }
                ]
            }
        ]
        
        payload = {
            "model": self.config.model,
            "messages": messages,
            "temperature": self.config.temperature,
            "max_tokens": self.config.max_tokens
        }
        
        async with httpx.AsyncClient(timeout=self.config.timeout) as client:
            response = await client.post(url, headers=headers, json=payload)
            response.raise_for_status()
            result = response.json()
            
            content = result["choices"][0]["message"]["content"]
            return self._parse_response(content)
    
    def _parse_response(self, content: str) -> List[Dict[str, Any]]:
        """解析模型响应"""
        # 清理内容
        content = content.strip()
        
        # 移除代码块标记
        content = re.sub(r'^```json\s*', '', content)
        content = re.sub(r'\s*```$', '', content)
        
        # 尝试提取JSON
        json_match = re.search(r'\{[\s\S]*\}', content)
        if json_match:
            try:
                data = json.loads(json_match.group())
                objects = data.get("objects", [])
                # 验证和清理结果
                return self._validate_objects(objects)
            except json.JSONDecodeError as e:
                logger.warning(f"JSON解析失败: {e}")
        
        # 尝试直接解析
        try:
            data = json.loads(content)
            return self._validate_objects(data.get("objects", []))
        except:
            pass
        
        logger.warning("无法解析模型响应")
        return []
    
    def _validate_objects(self, objects: List[Dict]) -> List[Dict]:
        """验证和清理识别结果"""
        valid_objects = []
        
        for obj in objects:
            # 检查必要字段
            if "class_name" not in obj or "bbox" not in obj:
                continue
            
            bbox = obj["bbox"]
            if not isinstance(bbox, list) or len(bbox) != 4:
                continue
            
            # 确保坐标是数字
            try:
                bbox = [float(x) for x in bbox]
                confidence = float(obj.get("confidence", 1.0))
            except (ValueError, TypeError):
                continue
            
            valid_objects.append({
                "class_name": str(obj["class_name"]),
                "bbox": bbox,
                "confidence": min(1.0, max(0.0, confidence))
            })
        
        return valid_objects


# ==================== 便捷函数 ====================

async def annotate_image(
    image_base64: str,
    prompt: str,
    image_width: int,
    image_height: int
) -> List[Dict[str, Any]]:
    """
    便捷函数：标注图片
    
    Args:
        image_base64: 图片base64
        prompt: 提示词
        image_width: 图片宽度
        image_height: 图片高度
    
    Returns:
        识别结果列表
    """
    service = VisionModelService()
    return await service.annotate(image_base64, prompt, image_width, image_height)


async def batch_annotate(
    images: List[Dict],
    prompt: str
) -> List[Dict[str, Any]]:
    """
    批量标注图片
    
    Args:
        images: [{"image_base64": "...", "width": 1920, "height": 1080}, ...]
        prompt: 统一提示词
    
    Returns:
        结果列表
    """
    service = VisionModelService()
    results = []
    
    for img in images:
        try:
            result = await service.annotate(
                img["image_base64"],
                prompt,
                img["width"],
                img["height"]
            )
            results.append({
                "success": True,
                "objects": result
            })
        except Exception as e:
            results.append({
                "success": False,
                "error": str(e)
            })
    
    return results
