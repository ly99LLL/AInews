@echo off
chcp 65001 >nul
title AINEWS — 实时AI信息聚合平台

echo.
echo   ╔════════════════════════════════╗
echo   ║     AINEWS 正在启动...        ║
echo   ║  实时AI信息聚合平台            ║
echo   ╚════════════════════════════════╝
echo.
echo   启动后将自动：
echo   · 检测数据库状态
echo   · 拉取最新AI新闻（如需要）
echo   · 每30分钟自动更新
echo.
echo   浏览器打开 http://localhost:3000
echo.
echo   ────────────────────────────────
echo.

cd /d "%~dp0"
start http://localhost:3000
npm run dev
