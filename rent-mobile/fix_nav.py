#!/usr/bin/env python3
import re

# Read the file
with open('/var/www/html/rent/templates/index_mobile.html', 'r') as f:
    content = f.read()

# The correct mobile nav HTML
mobile_nav = '''    <div class="mobile-nav" id="mobileNav">
        <div class="mobile-nav-items">
            <button class="mobile-nav-item active" data-page="dashboard" onclick="navigate('dashboard')">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                <span>首页</span>
            </button>
            <button class="mobile-nav-item" data-page="properties" onclick="navigate('properties')">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
                <span>房产</span>
            </button>
            <button class="mobile-nav-item" data-page="tenants" onclick="navigate('tenants')">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                <span>租客</span>
            </button>
            <button class="mobile-nav-item" data-page="payments" onclick="navigate('payments')">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                <span>账单</span>
            </button>
            <button class="mobile-nav-item" data-page="analysis" onclick="navigate('analysis')">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                <span>分析</span>
            </button>
        </div>
    </div>'''

# Pattern to find and replace the mobile nav
pattern = r'<div class="mobile-nav" id="mobileNav">.*?</div>\s*<script>\s*// Mobile Bottom Navigation'
replacement = mobile_nav + '\n    <script>\n        // Mobile Bottom Navigation'

content = re.sub(pattern, replacement, content, flags=re.DOTALL)

with open('/var/www/html/rent/templates/index_mobile.html', 'w') as f:
    f.write(content)

print("Fixed mobile nav!")
