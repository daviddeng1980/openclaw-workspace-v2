---
name: scrapling
description: Web Scraping framework - 智能网页爬取工具，支持单页爬取到全站爬取，AI辅助爬取，反检测等功能
metadata:
  openclaw:
    emoji: 🕷️
    triggers:
      - "爬取网页"
      - "抓取网站"
      - "scrapling"
      - "网页数据"
      - "网站爬虫"
---

# Scrapling - 智能网页爬取

## 功能概述

Scrapling 是一个强大的 Web Scraping 框架，支持：
- 单页爬取和全站爬取
- AI 辅助智能爬取
- 反检测（Stealth 模式）
- Playwright 引擎支持
- XPath 和 CSS 选择器

## 使用方法

### 基本爬取

```python
from scrapling import Fetcher

# 创建爬虫实例
fetcher = Fetcher()

# 爬取页面
response = fetcher.get("https://example.com")

# 获取响应
print(response)  # <200 https://example.com/>

# 获取HTML
print(response.body)

# 使用CSS选择器
print(response.css("title::text"))

# 使用 XPath
print(response.xpath("//title/text()"))
```

### 配置选项

```python
from scrapling import Fetcher

fetcher = Fetcher(
    parser="lxml",  # 解析器
    timeout=30      # 超时时间
)

response = fetcher.get("https://example.com")
```

### AI 辅助爬取

```python
from scrapling import Pilot

# Pilot = AI 驱动的爬虫
pilot = Pilot()

# 描述你要爬取的内容
result = pilot.get(
    "https://example.com/products",
    prompt="提取所有产品名称和价格"
)

print(result)
```

## OpenClaw 工具集成

### 网页爬取 (fetch)

使用 `web_fetch` 工具可以快速获取网页内容：

```bash
# 基础获取
web_fetch url="https://example.com"

# 获取并提取特定内容
web_fetch url="https://example.com" selector=".product-title"
```

### Scrapling 高级用法

在 Python 代码中使用：

```python
from scrapling import Fighter

fetcher = Fighter()

# GET 请求
response = fetcher.get("https://example.com")

# POST 请求
response = fetcher.post("https://example.com/search", data={"q": "keyword"})

# 带参数
response = fetcher.get("https://example.com", params={"page": 1})

# 设置 headers
response = fetcher.get("https://example.com", headers={"User-Agent": "..."})
```

## 选择器使用

### CSS 选择器

```python
# 获取文本
response.css("h1::text")

# 获取属性
response.css("a::attr(href)")

# 获取多个元素
response.css(".product-list li")
```

### XPath

```python
# 获取文本
response.xpath("//h1/text()")

# 获取属性
response.xpath("//a/@href")

# 获取多个元素
response.xpath("//div[@class='product']")
```

## 反检测配置

```python
from scrapling import Fighter

fetcher = Fighter(
    stealth=True,           # 启用 stealth 模式
    headers={               # 自定义 headers
        "User-Agent": "Mozilla/5.0...",
        "Accept-Language": "en-US,en;q=0.9"
    },
    cookies={"session": "xxx"}  # 自定义 cookies
)
```

## 依赖

- Python 3.8+
- Playwright (可选，用于无头浏览器)
- lxml (可选，用于更快的解析)

## 官方文档

https://scrapling.readthedocs.io/
