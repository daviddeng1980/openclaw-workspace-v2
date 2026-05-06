# 网点经理数据统计系统 - API接口文档

## 接口列表

### 1. 数据录入

#### POST /api/v1/data/daily
录入每日数据

**请求体：**
```json
{
  "date": "2025-09-01",
  "branch": "宿松路",
  "configured_count": 10,
  "actual_count": 9,
  "morning_flow": 150,
  "afternoon_flow": 200,
  "evening_flow": 80,
  "total_flow": 430,
  "business_count": 85,
  "external_count": 20,
  "remark": ""
}
```

### 2. 数据查询

#### GET /api/v1/data/daily
查询每日数据

**参数：**
- date: 日期
- branch: 网点名称

### 3. 统计分析

#### GET /api/v1/stats/summary
数据汇总

#### GET /api/v1/stats/trend
趋势分析

#### GET /api/v1/stats/compare
多网点对比

### 4. 报表导出

#### GET /api/v1/report/monthly
月度报表

#### GET /api/v1/report/export
导出Excel

---

## 网点列表

| ID | 名称 |
|----|------|
| 1 | 宿松路 |
| 2 | 当涂路 |
| 3 | 望江西路 |
| 4 | 合作化路 |
| 5 | 滁州 |
| 6 | 六安 |
| 7 | 淮南 |
| 8 | 淮北 |
| 9 | 亳州 |
| 10 | 阜阳 |
| 11 | 黄山 |
| 12 | 蚌埠 |
| 13 | 宿州 |
| 14 | 马鞍山 |
| 15 | 芜湖 |
| 16 | 铜陵 |
| 17 | 池州 |
| 18 | 安庆 |
| 19 | 宣城 |
