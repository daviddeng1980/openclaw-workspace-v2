# AIForPic - AI智能图片标注系统

**版本**: 1.0.0  
**日期**: 2026-03-14

---

## 1. 项目概述

### 1.1 需求背景

随着深度学习在计算机视觉领域的广泛应用，目标检测已成为自动驾驶、智能监控、图像标注等场景的核心技术。传统的图片标注工作需要人工手动框选目标物体，耗时耗力。本系统旨在利用大模型的多模态识别能力，自动识别图片中的目标物体，并输出标准的YOLO格式标注数据。

### 1.2 项目目标

- 输入一张图片 + 文字提示词（描述要识别的物体或场景）
- 利用大模型的多模态识别能力，根据提示词识别图片中的目标
- 输出标准YOLO格式的标注数据
- 生成带边界框和标签的可视化图片

---

## 2. 功能需求

### 2.1 核心功能

| 功能 | 描述 |
|------|------|
| **图片输入** | 支持Base64编码的图片、文件上传、URL图片 |
| **提示词输入** | 用户输入自然语言描述要识别的目标 |
| **AI识别** | 调用多模态大模型识别图片中的目标 |
| **坐标转换** | 将模型返回的像素坐标转换为YOLO相对坐标 |
| **标注输出** | 输出标准YOLO格式标注数据 |
| **可视化** | 生成带边界框和类别标签的图片 |

### 2.2 输入输出

#### 输入
```
- image: 图片文件 (Base64 / File / URL)
- prompt: 识别提示词 (如 "识别图片中的汽车")
```

#### 输出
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
      "confidence": 0.95,
      "bbox_pixel": {
        "x_min": 100,
        "y_min": 50,
        "x_max": 300,
        "y_max": 200
      }
    }
  ],
  "image_size": {"width": 800, "height": 600},
  "yolo_txt": "0 0.5 0.3 0.2 0.15",
  "total_objects": 1,
  "annotated_image": "data:image/png;base64,..."
}
```

---

## 3. 技术方案

### 3.1 技术栈

| 层级 | 技术选型 |
|------|----------|
| 后端框架 | FastAPI (Python异步) |
| 多模态模型 | Moonshot Kimi K2.5 |
| 图像处理 | Pillow (PIL) |
| 部署 | Docker |

### 3.2 系统架构

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   客户端     │────▶│  FastAPI   │────▶│  Kimi K2.5  │
│  (Web/API)  │     │   后端      │     │  多模态模型  │
└─────────────┘     └─────────────┘     └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  坐标转换   │
                    │  + 渲染    │
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   YOLO标注  │
                    │  + 可视化图 │
                    └─────────────┘
```

### 3.3 API接口设计

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/v1/annotate` | POST | Base64图片标注 |
| `/api/v1/annotate/json` | POST | JSON请求标注 |
| `/api/v1/annotate/file` | POST | 文件上传标注 |
| `/api/v1/classes` | GET | 获取类别列表 |
| `/api/v1/classes` | POST | 添加自定义类别 |
| `/api/v1/formats` | GET | 获取输出格式 |

---

## 4. YOLO格式标准

### 4.1 目录结构

```
dataset/
├── images/
│   ├── train/
│   └── val/
└── labels/
    ├── train/
    └── val/
```

### 4.2 标注格式

- 文件格式：`.txt` (每张图片对应一个同名txt文件)
- 坐标格式：`class_id x_center y_center width height`
- 所有值必须归一化 (0-1)
- class_id 从 0 开始 (零索引)

### 4.3 示例

```
# 图片 img1.jpg 对应的标签文件 img1.txt
0 0.5 0.3 0.2 0.4    # class 0 (人), 中心(0.5,0.3), 宽高(0.2,0.4)
1 0.7 0.8 0.15 0.1   # class 1 (车), 中心(0.7,0.8), 宽高(0.15,0.1)
```

### 4.4 坐标计算

| 字段 | 计算公式 |
|------|---------|
| x_center | 目标中心X / 图像宽度 |
| y_center | 目标中心Y / 图像高度 |
| width | 框宽度 / 图像宽度 |
| height | 框高度 / 图像高度 |

---

## 5. 提示词模板

### 5.1 系统提示词

```
你是一个目标检测助手。请分析以下图片并识别指定目标。

识别目标: {用户输入的提示词}

请以JSON格式返回识别结果:
{"objects": [{"class_name": "类别", "bbox": [x_min, y_min, x_max, y_max], "confidence": 0.0-1.0}]}

注意:
1. 返回的边界框必须是精确的像素坐标
2. 图片尺寸为 {width}x{height}
3. 只返回识别到的目标
4. 如果没有识别到任何目标，返回空数组
5. 直接返回JSON，不要有任何其他文字
6. bbox格式: [左x, 上y, 右x, 下y]
```

### 5.2 使用示例

| 提示词 | 识别目标 |
|--------|---------|
| 识别图片中的汽车 | 车辆 |
| 识别图片中的人物 | 人 |
| 识别图片中的红绿灯 | 交通信号灯 |
| 识别图片中的车辆和行人 | 多目标 |
| 识别图片中的建筑物 | 建筑 |

### 5.3 提示词技巧

- 明确具体：使用具体名称而非泛指
- 多目标用"和"连接
- 可指定属性：如"红色的汽车"、"骑自行车的人"

---

## 6. 可视化功能

### 6.1 边界框绘制

- 不同类别使用不同颜色
- 预定义12种颜色，自动循环使用
- 框的粗细可配置

### 6.2 标签显示

- 类别名称显示在边界框上方
- 标签背景与边界框同色
- 文字为白色

### 6.3 颜色方案

| 类别ID | 颜色 |
|--------|------|
| 0 | 红色 |
| 1 | 绿色 |
| 2 | 蓝色 |
| 3 | 黄色 |
| 4 | 紫色 |
| 5 | 青色 |
| ... | 循环 |

---

## 7. 项目结构

```
aiforpic/
├── backend/
│   ├── app/
│   │   ├── api/v1/
│   │   │   └── annotate.py    # 标注API
│   │   ├── services/
│   │   │   ├── vision.py      # 多模态识别服务
│   │   │   ├── converter.py    # 坐标转换服务
│   │   │   └── renderer.py    # 图片渲染服务
│   │   └── main.py            # FastAPI入口
│   ├── requirements.txt
│   └── Dockerfile
├── data/
│   ├── images/                # 图片存储
│   └── annotations/           # 标注存储
├── DESIGN.md                  # 设计方案
└── README.md                  # 使用说明
```

---

## 8. 使用示例

### 8.1 cURL调用

```bash
curl -X POST "http://localhost:8000/api/v1/annotate" \
  -F "image=$(base64 -w0 test.jpg)" \
  -F "prompt=识别图片中的汽车" \
  -F "confidence=0.5"
```

### 8.2 Python调用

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
print(result["yolo_txt"])
print(result["annotated_image"])  # 可直接显示
```

---

## 9. 后续功能 (待开发)

- [ ] 批量图片标注
- [ ] 多种导出格式 (COCO, VOC)
- [ ] 前端Web界面
- [ ] 模型微调接口
- [ ] 标注结果管理

---

**文档结束**
