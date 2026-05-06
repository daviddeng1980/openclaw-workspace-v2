#!/usr/bin/env python3
"""
ETC行业动态 - 月度报告生成
分析历史数据，生成月度报告
"""
import json
import os
from datetime import datetime, timedelta
from collections import Counter

DATA_DIR = os.path.expanduser("~/.openclaw/workspace/data")
HISTORY_DIR = os.path.join(DATA_DIR, "etc_history")
REPORT_DIR = os.path.join(DATA_DIR, "reports")

def load_history():
    """加载历史数据"""
    history_files = []
    if os.path.exists(HISTORY_DIR):
        for f in sorted(os.listdir(HISTORY_DIR)):
            if f.endswith('.json'):
                with open(os.path.join(HISTORY_DIR, f), 'r', encoding='utf-8') as fp:
                    history_files.append({
                        'file': f,
                        'data': json.load(fp)
                    })
    return history_files

def analyze_trends(history):
    """分析趋势"""
    if not history:
        return {}
    
    # 统计
    daily_stats = []
    for h in history:
        daily_stats.append({
            'date': h['file'].replace('.json', ''),
            'success': h['data'].get('成功数', 0),
            'total': h['data'].get('总数', 0)
        })
    
    # 省份状态变化
    province_status = {}
    for h in history:
        date = h['file'].replace('.json', '')
        for item in h['data'].get('详情', []):
            province = item['省份']
            status = item['状态']
            if province not in province_status:
                province_status[province] = []
            province_status[province].append({'date': date, 'status': status})
    
    # 成功网站列表
    successful_sites = []
    for h in history:
        for item in h['data'].get('详情', []):
            if item['状态'] == 200:
                successful_sites.append(item['官网'])
    successful_sites = list(set(successful_sites))
    
    return {
        'daily_stats': daily_stats,
        'province_status': province_status,
        'successful_sites': successful_sites,
        'total_days': len(history)
    }

def generate_report(history, analysis):
    """生成报告"""
    lines = []
    lines.append(f"# ETC行业动态月度报告")
    lines.append("")
    lines.append(f"**生成时间**: {datetime.now().strftime('%Y年%m月%d日')}") 
    
    # 概览
    lines.append("")
    lines.append("## 一、概览")
    lines.append("")
    lines.append(f"- 统计周期: 最近 {analysis['total_days']} 天")
    
    total_success = sum(s['success'] for s in analysis['daily_stats'])
    total_attempts = sum(s['total'] for s in analysis['daily_stats'])
    avg_success = total_success / analysis['total_stats']['total_days'] if analysis['daily_stats'] else 0
    
    lines.append(f"- 总抓取次数: {total_attempts}")
    lines.append(f"- 成功次数: {total_success}")
    lines.append(f"- 平均成功率: {avg_success:.1%}")
    
    # 稳定运营省份
    lines.append("")
    lines.append("## 二、稳定运营省份")
    lines.append("")
    lines.append("以下省份在统计周期内持续正常运营:")
    lines.append("")
    
    stable_provinces = []
    for province, statuses in analysis['province_status'].items():
        success_count = sum(1 for s in statuses if s['status'] == 200)
        if success_count >= len(statuses) * 0.8:  # 80%以上成功
            stable_provinces.append(province)
    
    if stable_provinces:
        for p in sorted(stable_provinces):
            lines.append(f"- {p}")
    else:
        lines.append("无")
    
    # 问题省份
    lines.append("")
    lines.append("## 三、需要注意的省份")
    lines.append("")
    lines.append("以下省份官网存在访问问题:")
    lines.append("")
    
    issue_provinces = []
    for province, statuses in analysis['province_status'].items():
        error_count = sum(1 for s in statuses if s['status'] != 200)
        if error_count > len(statuses) * 0.5:  # 50%以上失败
            issue_provinces.append(province)
    
    if issue_provinces:
        for p in sorted(issue_provinces):
            lines.append(f"- {p}")
    else:
        lines.append("无")
    
    # 成功网站列表
    lines.append("")
    lines.append("## 四、可访问官网列表")
    lines.append("")
    
    if analysis['successful_sites']:
        lines.append("| 省份 | 官网 |")
        lines.append("| --- | --- |")
        
        # 去重并匹配省份
        seen = set()
        for h in history:
            for item in h['data'].get('详情', []):
                if item['状态'] == 200 and item['官网'] not in seen:
                    seen.add(item['官网'])
                    lines.append(f"| {item['省份']} | {item['官网']} |")
    
    # 建议
    lines.append("")
    lines.append("## 五、建议")
    lines.append("")
    lines.append("1. 定期检查问题省份的官网URL是否变更")
    lines.append("2. 关注各省份ETC官方公众号获取最新动态")
    lines.append("3. 对于频繁失败的省份，可考虑通过客服热线确认最新官网")
    
    lines.append("")
    lines.append("---")
    lines.append("*本报告由自动抓取系统生成*")
    
    return '\n'.join(lines)

def main():
    print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] 生成月度报告...")
    
    # 加载历史
    history = load_history()
    print(f"加载了 {len(history)} 天的历史数据")
    
    if not history:
        print("没有历史数据")
        return
    
    # 分析
    analysis = analyze_trends(history)
    analysis['daily_stats'] = analysis.get('daily_stats', [])
    analysis['total_stats'] = {'total_days': len(history)}
    
    # 生成报告
    report = generate_report(history, analysis)
    
    # 保存
    os.makedirs(REPORT_DIR, exist_ok=True)
    month = datetime.now().strftime('%Y-%m')
    report_file = os.path.join(REPORT_DIR, f"ETC月度报告_{month}.md")
    
    with open(report_file, 'w', encoding='utf-8') as f:
        f.write(report)
    
    print(f"\n报告已保存: {report_file}")
    print(f"\n报告预览:\n{report[:1000]}...")

if __name__ == "__main__":
    main()
