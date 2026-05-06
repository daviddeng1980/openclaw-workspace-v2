#!/usr/bin/env python3
"""
ETC行业动态 - 飞书文档同步
将抓取结果同步到飞书文档
"""
import json
import os
import sys
from datetime import datetime

# 添加父目录到路径以便导入feishu工具
sys.path.insert(0, os.path.expanduser("~/.local/share/pnpm/global/5/.pnpm/openclaw@2026.3.8_@napi-rs+canvas@0.1.96_@types+express@5.0.6_hono@4.12.7_node-llama-cpp@3.16.2/node_modules/openclaw"))

DATA_DIR = os.path.expanduser("~/.openclaw/workspace/data")
CONFIG_FILE = os.path.join(DATA_DIR, "etc_feishu_config.json")
LATEST_FILE = os.path.join(DATA_DIR, "etc_news_latest.json")
HISTORY_DIR = os.path.join(DATA_DIR, "etc_history")

# 飞书文档ID (首次运行后保存)
DOC_ID = "M1q0dIoQRoxLI9xb0btchjX8nwJ"

def load_latest():
    """加载最新抓取数据"""
    with open(LATEST_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def format_for_feishu(data):
    """格式化数据为飞书表格内容"""
    lines = []
    lines.append(f"# ETC行业动态 ({data['抓取时间']})")
    lines.append("")
    lines.append(f"**成功抓取: {data['成功数']}/{data['总数']}**")
    lines.append("")
    lines.append("## 各省ETC动态")
    lines.append("")
    
    # 表头
    lines.append("| 省份 | 发行方 | 状态 | 动态摘要 |")
    lines.append("| --- | --- | --- | --- |")
    
    for item in data['详情']:
        province = item['省份']
        issuer = item['发行方'][:15]  # 截断
        status = str(item['状态'])
        
        # 动态摘要
        dynamic = item.get('动态', {})
        if dynamic.get('titles'):
            titles = dynamic['titles'][:2]
            summary = ', '.join([t[:20] for t in titles])
        elif dynamic.get('error'):
            summary = f"错误: {dynamic['error'][:20]}"
        else:
            summary = "-"
        
        # 状态emoji
        if status == '200':
            status_icon = "✅"
        elif status == 'skipped':
            status_icon = "⏭️"
        else:
            status_icon = "❌"
        
        lines.append(f"| {province} | {issuer} | {status_icon}{status} | {summary} |")
    
    lines.append("")
    lines.append("*每日自动更新*")
    
    return '\n'.join(lines)

def save_to_history(data):
    """保存到历史文件夹"""
    os.makedirs(HISTORY_DIR, exist_ok=True)
    date_str = datetime.now().strftime('%Y-%m-%d')
    history_file = os.path.join(HISTORY_DIR, f"{date_str}.json")
    with open(history_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    return history_file

def save_config(config):
    """保存配置"""
    with open(CONFIG_FILE, 'w', encoding='utf-8') as f:
        json.dump(config, f, ensure_ascii=False, indent=2)

def load_config():
    """加载配置"""
    if os.path.exists(CONFIG_FILE):
        with open(CONFIG_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {}

def main():
    print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] 同步到飞书...")
    
    # 加载数据
    data = load_latest()
    
    # 保存历史
    history_file = save_to_history(data)
    print(f"已保存历史: {history_file}")
    
    # 格式化
    content = format_for_feishu(data)
    print(f"\n内容长度: {len(content)} 字符")
    
    # 保存markdown
    md_file = os.path.join(DATA_DIR, "etc_news_latest.md")
    with open(md_file, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"已保存Markdown: {md_file}")
    
    # 写入飞书文档
    print(f"\n飞书文档ID: {DOC_ID}")
    print("请在终端运行以下命令更新飞书文档:")
    print(f"feishu_doc action=write doc_token={DOC_ID} content='{content[:500]}...'")
    
    # 保存配置
    config = load_config()
    config['doc_id'] = DOC_ID
    config['last_sync'] = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    save_config(config)
    print(f"\n配置已保存")

if __name__ == "__main__":
    main()
