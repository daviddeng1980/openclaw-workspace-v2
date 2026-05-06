# AI智能图片标注系统设计方案

## 需求描述
创建一个AI图片标注功能：
1. 输入：一张图片 + 大模型提示词（描述要识别的物体或场景）
2. 处理：利用大模型的多模态识别能力，根据提示词识别图片中的目标
3. 输出：按YOLO标准格式输出物体位置信息（class_id, x_center, y_center, width, height）

## YOLO格式说明

YOLO标注格式：`class_id x_center y_center width height`

- 所有值都是相对值（0-1）
- x_center, y_center: 目标中心点坐标（相对图片宽高）
- width, height: 目标宽高（相对图片宽高）

### YOLOv8 标准格式要求

**1. 目录结构**
```
dataset/
├── images/
│   ├── train/
│   │   ├── img1.jpg
│   │   └── img2.jpg
│   └── val/
└── labels/
    ├── train/
    │   ├── img1.txt
    │   └── img2.txt
    └── val/
```

**2. Label格式 (.txt)**
- 每行一个目标：`class_id x_center y_center width height`
- **所有坐标必须是归一化的 (0-1)**
- class_id 从 0 开始（零索引）

**3. 示例**
```
# img1.txt (2个对象: 1人 + 1领带)
0 0.5 0.3 0.2 0.4    # class 0 (人), 中心(0.5,0.3), 宽高(0.2,0.4)
27 0.7 0.8 0.1 0.15  # class 27 (领带)
```

**4. 坐标计算方式**
| 字段 | 计算公式 |
|------|---------|
| x_center | 目标中心X / 图像宽度 |
| y_center | 目标中心Y / 图像高度 |
| width | 框宽度 / 图像宽度 |
| height | 框高度 / 图像高度 |

**5. 注意事项**
- 如果图片无目标，不需要 .txt 文件
- 图片和label文件名必须一一对应
- class_id 必须零索引（从0开始）

---

## 1. 系统架构设计

```
┌─────────────────────────────────────────────────────────────────┐
│                         客户端层                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │   Web前端   │  │   API调用   │  │   命令行工具(CLI)       │ │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                        API网关层                                │
│              Flask/FastAPI REST API Gateway                     │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                       业务逻辑层                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐ │
│  │  图片处理    │  │  提示词解析   │  │   YOLO格式转换         │ │
│  │  服务        │  │  服务        │  │   服务                 │ │
│  └──────────────┘  └──────────────┘  └────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                        模型服务层                                │
│                   多模态大模型服务                               │
│              (Claude/GPT-4V/本地多模态模型)                      │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. 核心功能模块

| 模块 | 功能描述 |
|------|----------|
| 图片上传 | 支持单张/批量上传，支持 JPEG、PNG、BMP、WebP |
| 图片验证 | 文件格式检查、尺寸检查、文件大小限制 |
| 提示词解析 | 解析用户输入的识别目标描述 |
| 多模态识别 | 调用大模型识别图片中的目标 |
| 坐标转换 | 像素坐标 → YOLO相对坐标 |
| 标注导出 | 导出为YOLO格式文件 |

---

## 3. API接口设计

### 核心接口

```
POST /api/v1/annotate          # AI标注接口
请求:
{
    "image": "base64或图片URL",
    "prompt": "识别图片中的汽车和行人",
    "model": "claude-sonnet-4-6",  // 可选
    "options": {
        "confidence": 0.5,         // 置信度阈值
        "max_objects": 10           // 最大目标数
    }
}

响应:
{
    "success": true,
    "annotations": [
        {"class_id": 0, "class_name": "car", "x_center": 0.5, "y_center": 0.3, "width": 0.2, "height": 0.15, "confidence": 0.95},
        {"class_id": 1, "class_name": "person", "x_center": 0.7, "y_center": 0.6, "width": 0.1, "height": 0.3, "confidence": 0.88}
    ],
    "image_size": {"width": 1920, "height": 1080}
}
```

---

## 4. 数据流程

```
用户输入              处理流程                    输出
─────────────────────────────────────────────────────────
图片文件        →    图片预处理               →    
                  (格式验证、尺寸归一化)          

提示词          →    提示词解析               →
                  (提取目标类型)                

                                           多模态大模型
                              ──────────→  (Claude/GPT)
                              ←──────────
                              (目标列表+边界框)

                              坐标转换
                              ──────────→
                              (像素→YOLO格式)

                                           YOLO标注结果
                                           class_id x_center y_center width height
```

---

## 5. 技术选型

| 层次 | 技术选型 |
|------|----------|
| Web框架 | FastAPI (高性能异步) |
| 图像处理 | Pillow + OpenCV |
| 多模态模型 | Claude Sonnet 4.6 (推荐) / GPT-4o |
| 数据库 | SQLite (开发) / PostgreSQL (生产) |

---

## 6. 提示词模板

```python
ANNOTATION_PROMPT = """你是一个目标检测助手。请分析以下图片并识别指定目标。

识别目标: {prompt}

请以JSON格式返回识别结果:
{{
    "objects": [
        {{
            "class_name": "目标类别",
            "bbox": [x_min, y_min, x_max, y_max],  # 像素坐标
            "confidence": 0.0-1.0
        }}
    ]
}}

注意:
1. 返回的边界框必须是精确的像素坐标
2. 图片尺寸为 {width}x{height}
3. 只返回识别到的目标
"""
```

---

## 7. 坐标转换逻辑

```python
def pixel_to_yolo(bbox: list, img_width: int, img_height: int) -> tuple:
    """像素坐标转YOLO格式"""
    x_min, y_min, x_max, y_max = bbox
    
    x_center = ((x_min + x_max) / 2) / img_width
    y_center = ((y_min + y_max) / 2) / img_height
    width = (x_max - x_min) / img_width
    height = (y_max - y_min) / img_height
    
    # 确保值在0-1范围内
    x_center = max(0, min(1, x_center))
    y_center = max(0, min(1, y_center))
    width = max(0, min(1, width))
    height = max(0, min(1, height))
    
    return x_center, y_center, width, height
```

---

## 8. 项目目录结构

```
ai智能图片标注功能/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   │       └── annotate.py
│   │   ├── services/
│   │   │   ├── annotator.py   # 标注服务
│   │   │   ├── vision.py      # 视觉模型
│   │   │   └── converter.py  # 格式转换
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   └── package.json
├── models/
├── data/
│   ├── images/
│   └── annotations/
└── README.md
```
