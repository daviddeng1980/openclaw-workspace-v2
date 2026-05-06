#!/usr/bin/env python3
"""
ETC行业动态定期抓取任务 (并发版本)
使用scrapling抓取各省份ETC发行方官网动态信息
"""
import json
import os
import signal
from datetime import datetime
from concurrent.futures import ThreadPoolExecutor, as_completed
from scrapling import Fetcher, Selector

# 数据目录
DATA_DIR = os.path.expanduser("~/.openclaw/workspace/data")
WEBSITES_FILE = os.path.join(DATA_DIR, "etc_issuers_websites.json")
OUTPUT_FILE = os.path.join(DATA_DIR, "etc_news_latest.json")

# 抓取配置
TIMEOUT = 8  # 缩短超时时间
MAX_WORKERS = 5  # 并发数

def load_websites():
    """加载ETC发行方网站列表"""
    with open(WEBSITES_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def fetch_one(item):
    """抓取单个网站"""
    province = item['省份']
    issuer = item['ETC发行服务方']
    website = item['官网']
    
    # 提取URL
    url = website.split()[-1] if website else ""
    if not url or url == "无" or "http" not in url.lower():
        return {
            '省份': province,
            '发行方': issuer,
            '官网': url,
            '状态': 'skipped',
            '动态': {},
            '抓取时间': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        }
    
    try:
        fetcher = Fetcher(stealth=True, timeout=TIMEOUT)
        response = fetcher.get(url)
        
        news_info = {}
        if response.status == 200 and response.body:
            body = response.body[:30000]
            selector = Selector(body)
            titles = selector.css('h1::text, h2::text, h3::text, .news-title::text, .notice-title::text, .article-title::text, .title::text')
            news_info = {'titles': [t.strip() for t in titles if t and t.strip()][:10]}
        
        return {
            '省份': province,
            '发行方': issuer,
            '官网': url,
            '状态': response.status,
            '动态': news_info,
            '抓取时间': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        }
    except Exception as e:
        return {
            '省份': province,
            '发行方': issuer,
            '官网': url,
            '状态': 'error',
            '动态': {'error': str(e)[:100]},
            '抓取时间': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        }

def main():
    # 设置超时信号
    signal.signal(signal.SIGALRM, lambda s, f: (_ for _ in ()).throw(TimeoutError()))
    signal.alarm(120)  # 总超时2分钟
    
    print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] 开始抓取ETC行业动态...")
    
    websites = load_websites()
    results = []
    success_count = 0
    
    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        futures = {executor.submit(fetch_one, item): item for item in websites}
        
        for future in as_completed(futures):
            try:
                result = future.result()
                results.append(result)
                status = result.get('状态')
                if status == 200:
                    success_count += 1
                print(f"  [{result['省份']}] {status}")
            except Exception as e:
                print(f"  错误: {e}")
    
    # 保存结果
    output_data = {
        '抓取时间': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        '成功数': success_count,
        '总数': len(results),
        '详情': results
    }
    
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(output_data, f, ensure_ascii=False, indent=2)
    
    print(f"\n完成！成功 {success_count}/{len(results)} 个网站")
    print(f"结果已保存到 {OUTPUT_FILE}")

if __name__ == "__main__":
    main()
