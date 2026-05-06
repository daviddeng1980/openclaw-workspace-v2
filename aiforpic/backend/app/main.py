"""
AI智能图片标注系统 - 后端入口
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import annotate

app = FastAPI(
    title="AI智能图片标注API",
    description="基于多模态大模型的图片标注服务",
    version="1.0.0"
)

# CORS配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(annotate.router, prefix="/api/v1", tags=["标注"])

@app.get("/")
async def root():
    return {"message": "AI智能图片标注API", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}
