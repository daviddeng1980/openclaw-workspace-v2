# AI智能图片标注功能

## 项目简介

AI智能图片标注系统是一款基于多模态大模型（MiniMax Kimi）的图片标注工具，支持通过提示词智能识别图片中的目标，并输出YOLO标准格式的标注结果。

## 功能特点

- **智能识别**：基于大模型多模态能力，理解自然语言提示词
- **YOLO格式**：输出标准YOLO格式（class_id, x_center, y_center, width, height）
- **批量处理**：支持多目标识别
- **置信度过滤**：可设置置信度阈值
- **RESTful API**：提供完整的API接口

## 技术栈

- **后端**：Python, FastAPI
- **多模态模型**：MiniMax Kimi K2.5
- **图像处理**：Pillow

## 快速开始

### 1. 安装依赖

```bash
cd backend
pip install -r requirements.txt
```

### 2. 启动服务

```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

### 3. 访问API文档

浏览器打开：http://localhost:8000/docs

## API接口

### 标注图片

```
POST /api/v1/annotate
```

**参数：**
- `image`: 图片Base64编码
- `prompt`: 识别提示词，如"识别图片中的汽车和行人"
- `confidence`: 置信度阈值（默认0.5）
- `max_objects`: 最大目标数（默认10）

**响应：**
```json
{
  "success": true,
  "annotations": [
    {
      "class_id": 0,
      "class_name": "car",
      "x_center": 0.5,
      "y_center": 0.3,
      "width": 0.2,
      "height": 0.15,
      "confidence": 0.95
    }
  ],
  "image_size": {"width": 1920, "height": 1080},
  "yolo_txt": "0 0.5 0.3 0.2 0.15"
}
```

### 获取支持的类别

```
GET /api/v1/classes
```

## 使用示例

### cURL

```bash
curl -X POST "http://localhost:8000/api/v1/annotate" \
  -F "image=$(base64 -w0 image.jpg)" \
  -F "prompt=识别图片中的汽车" \
  -F "confidence=0.5"
```

### Python

```python
import base64
import requests

# 读取图片
with open("test.jpg", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode()

# 调用API
response = requests.post(
    "http://localhost:8000/api/v1/annotate",
    data={
        "image": image_b64,
        "prompt": "识别图片中的汽车和行人"
    }
)

result = response.json()
print(result["annotations"])
print(result["yolo_txt"])
```

## YOLO格式说明

YOLO标注格式：`class_id x_center y_center width height`

- 所有值都是相对值（0-1）
- x_center, y_center: 目标中心点坐标（相对图片宽高）
- width, height: 目标宽高（相对图片宽高）

### YOLOv8 标准格式

**目录结构：**
```
dataset/
├── images/train/
└── labels/train/
```

**Label格式 (.txt)：**
```
class_id x_center y_center width height
```

**示例：**
```
0 0.5 0.3 0.2 0.4    # class 0 (人)
1 0.7 0.8 0.15 0.1   # class 1 (车)
```

## 项目结构

```
ai智能图片标注功能/
├── backend/
│   ├── app/
│   │   ├── api/v1/
│   │   │   └── annotate.py    # 标注API
│   │   ├── services/
│   │   │   ├── vision.py      # 多模态识别服务
│   │   │   └── converter.py   # 坐标转换服务
│   │   └── main.py            # FastAPI入口
│   └── requirements.txt
├── data/
│   ├── images/                # 图片存储
│   └── annotations/           # 标注存储
├── DESIGN.md                  # 设计方案
└── README.md
```

## License

MIT
