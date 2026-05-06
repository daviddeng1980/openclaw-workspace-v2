# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

## API Tokens

### Vercel

- Token: `vcp_REDACTED`
- Account: daviddeng1980s-projects

### Tavily (搜索)
- Key: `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`
- 用途：AI优化的网页搜索
- 申请地址：https://tavily.com
- 注意：这是开发版，建议后续换成正式版

### 使用方式
```bash
TAVILY_API_KEY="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" node scripts/search.mjs "关键词" -n 5
```
