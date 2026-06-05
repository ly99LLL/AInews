# AINEWS 🚀

<div align="center">

**实时 AI 信息聚合平台 — 追踪人工智能前沿动态，不再错过任何重要突破**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite)](https://www.sqlite.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](./LICENSE)

</div>

![AINEWS Homepage](public/og-image.svg)

---

## 📖 目录

- [项目简介](#-项目简介)
- [创作缘由](#-创作缘由)
- [创作灵感](#-创作灵感)
- [核心特性](#-核心特性)
- [技术栈](#-技术栈)
- [项目架构](#-项目架构)
- [页面与功能](#-页面与功能)
- [数据源](#-数据源)
- [项目成果](#-项目成果)
- [快速部署](#-快速部署)
- [项目意义](#-项目意义)
- [对我能力的提升](#-对我能力的提升)
- [项目路线图](#-项目路线图)
- [License](#-license)

---

## 🌐 项目简介

**AINEWS** 是一个实时 AI 信息聚合平台，从全球 **40+ RSS / API 数据源**自动抓取 AI 领域的最新资讯，涵盖学术论文、科技新闻、公司博客和社区讨论四大维度。平台自动去重、标准化处理，通过 DeepSeek 大模型生成每日 AI 简报，并以精美炫酷的暗色玻璃拟态（Glassmorphism）UI 呈现。

无论是 AI 研究员追踪前沿论文、开发者了解行业动态，还是 AI 爱好者获取每日精选，AINEWS 都能一站式满足需求。

### 核心工作流

```
40+ 数据源 → 解析器（RSS/Atom/API）→ 标准化 → 去重 → SQLite
                        ↓
              后台调度器（每 30 分钟自动抓取）
                        ↓
           Next.js 服务端组件直接查询数据库
                        ↓
          /api/digest → DeepSeek API → AI 每日简报
```

---

## 💡 创作缘由

AI 技术正在以前所未有的速度迭代 —— 每天都有数十篇重要论文发表、数家顶级公司发布新模型、社区涌现大量深度讨论。然而，信息极度分散：

- **学术论文**散落在 ArXiv 的各个子分类中
- **公司动态**需要分别查阅 OpenAI、Anthropic、DeepMind、Meta 等官方博客
- **行业新闻**分散在 TechCrunch、The Verge、机器之心、量子位等数十家媒体
- **社区讨论**活跃在 Reddit、Hacker News 等平台，信息噪声大

**信息碎片化导致"AI 从业者需要每天花 2-3 小时在十几个网站之间来回切换"。**

AINEWS 的诞生就是为了解决这个痛点：**将所有 AI 关键信息源聚合到一处，用 AI 提炼精华，让 AI 从业者用最少的时间掌握最重要的信息。**

---

## ✨ 创作灵感

### 1. **Google News 的聚合思维**
Google News 从全球新闻源聚合内容，按主题分类呈现。AINEWS 将此模式垂直化应用于 AI 领域，专注且深入。

### 2. **Cyberpunk 赛博朋克美学**
灵感来自《银翼杀手》《赛博朋克2077》的视觉语言 —— 暗色基调、霓虹光效、玻璃材质、全息投影感。通过 Tailwind v4 的 `oklch` 色彩空间，精确控制 violet/cyan 双色霓虹系统，营造科技沉浸感。

### 3. **Arc Browser 的信息组织哲学**
Arc 浏览器的侧边栏设计和 Command Bar 理念启发了 AINEWS 的 UI 架构 —— 可折叠侧边栏 + Cmd+K 全局搜索 + 清晰的信息层级。

### 4. **AI 日报的需求**
每天早上打开手机，都想看到"昨天 AI 领域发生了什么"。与其等媒体推送，不如让 AI 自己来写日报 —— 客观、全面、结构化。

### 5. **"全栈开发者"的自我挑战**
作为一次完整的全栈项目实践，AINEWS 融合了后端架构（数据管道、定时任务）、前端设计（暗色 UI 系统）和 AI 集成（LLM 摘要生成），是一次综合能力的全面检验。

---

## 🎯 核心特性

### 📡 数据聚合
- **40+ 数据源**一次性接入，覆盖学术论文、科技媒体、公司博客、社区讨论
- **多格式支持**：RSS 2.0、Atom、REST API 三种协议自适应解析
- **智能去重**：基于 URL + 来源的精确去重，避免重复内容
- **时间过滤**：自动拒绝 30 天前旧闻和超过 1 天的未来时间（防止时区错误）
- **中英双语**：同时覆盖中国 AI 媒体（机器之心、量子位、36氪等）和国际来源

### 🏷️ 智能分类
- **10 大垂直领域**：大语言模型、计算机视觉、自然语言处理、机器人、AI Agent、多模态 AI、生成式 AI、AI 基础设施、AI 伦理、强化学习
- **来源类型标签**：研究论文 / 科技新闻 / 公司博客 / 社区讨论
- **自动打标**：根据来源自动分配分类 + 置信度标记

### 🤖 AI 驱动
- **每日简报**：DeepSeek API 自动生成结构化 AI 日报（标题、摘要、核心要点、热门话题）
- **AI 文章摘要**：单篇文章一键生成 AI 摘要
- **优雅降级**：API Key 未配置时，自动使用本地规则生成简报 + 演示数据

### 🎨 暗色美学
- **Glassmorphism 玻璃拟态**：`backdrop-blur-xl` + 半透明背景 + 悬浮动画
- **霓虹光效系统**：Violet（`oklch(0.65 0.24 290)`）+ Cyan（`oklch(0.72 0.18 195)`）双色渐变
- **动画设计**：呼吸脉冲灯（实时指示）、微光骨架屏（加载态）、发光边框动画
- **网格背景**：64px 间距的细微网格，增加空间层次感
- **响应式侧边栏**：240px ↔ 68px 可折叠，悬停提示
- **无障碍**：`prefers-reduced-motion` 适配 + `focus-visible` 焦点指示 + `sr-only` 辅助文本

### ⚡ 性能与体验
- **Turbopack 开发模式**：Next.js 16 `--turbo` 极速热更新
- **服务端渲染**：页面直接查询 SQLite，无 API 中间层延迟
- **动态导入**：数据库模块运行时按需加载，避免构建时连接错误
- **WAL 模式**：SQLite WAL 日志模式，支持并发读写
- **Cmd+K 全局搜索**：全文搜索（LIKE 匹配标题/描述/内容）
- **SSE 实时推送**：Server-Sent Events 端点（可扩展至实时通知）

### 🔖 用户功能
- **文章收藏**：书签管理 + 收藏夹分组
- **设置页面**：偏好配置（UI 框架已就绪）
- **演示模式**：无需数据库即可预览所有功能，12 篇精选示例文章

---

## 🛠️ 技术栈

| 层级 | 技术 | 用途 |
|------|------|------|
| **框架** | Next.js 16 (App Router) | 服务端组件 + API 路由 + Turbopack |
| **UI 库** | React 19 | 并发渲染 + Server Components |
| **语言** | TypeScript 5.x | 全栈类型安全 |
| **样式** | Tailwind CSS v4 | `oklch` 色彩空间 + `@theme` 设计令牌 |
| **组件** | Radix UI + shadcn/ui | 无样式行为原语（Dialog、Dropdown、Tooltip 等）|
| **动画** | Motion (Framer Motion) + CSS Animations | 悬浮效果、呼吸灯、骨架屏 |
| **3D** | Three.js + React Three Fiber | 背景粒子效果 |
| **数据库** | SQLite (better-sqlite3) | 嵌入式关系型数据库，零配置 |
| **ORM** | Drizzle ORM | 类型安全查询构建器 + 迁移工具 |
| **AI** | OpenAI SDK → DeepSeek API | AI 摘要生成（OpenAI 兼容接口）|
| **RSS** | rss-parser + fast-xml-parser | 多种 Feed 格式解析 |
| **图标** | Lucide React | 1000+ 一致性图标 |
| **工具** | clsx + tailwind-merge + cva | 类名合并与变体管理 |
| **认证** | Better Auth | 认证框架（已集成，UI 待接入）|
| **队列** | BullMQ + Redis | 后台任务队列（基础架构已就绪）|
| **邮件** | Resend + React Email | 邮件发送（基础架构已就绪）|
| **日期** | date-fns | 轻量日期处理 |
| **校验** | Zod 4 | 运行时类型校验 |
| **Lint** | ESLint + Biome | 代码规范 |
| **测试** | Vitest + Playwright | 已安装，待实现 |

---

## 🏗️ 项目架构

```
dark/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # 根布局 + Metadata + TooltipProvider
│   │   ├── globals.css               # 设计令牌 + 全局样式 + 动画
│   │   ├── not-found.tsx             # 404 页面
│   │   ├── (main)/                   # 主路由组（共享 AppShell 布局）
│   │   │   ├── page.tsx              # 首页：Hero + 统计面板 + 文章网格
│   │   │   ├── discover/page.tsx     # 发现页：浏览全部文章
│   │   │   ├── trending/page.tsx     # 趋势页：按热度排序
│   │   │   ├── papers/page.tsx       # 论文页：ArXiv 筛选
│   │   │   ├── digest/page.tsx       # 每日简报：AI 生成日报
│   │   │   ├── search/page.tsx       # 搜索页：全文检索
│   │   │   ├── bookmarks/page.tsx    # 收藏页：管理已保存文章
│   │   │   └── settings/page.tsx     # 设置页：用户偏好
│   │   ├── article/[slug]/page.tsx   # 文章详情页 + AI 摘要
│   │   ├── category/[tag]/page.tsx   # 分类页：按垂直领域筛选
│   │   └── api/                      # API 路由
│   │       ├── articles/             # 文章列表 + 手动触发抓取
│   │       ├── articles/[id]/        # 单篇文章
│   │       ├── digest/               # AI 简报生成
│   │       ├── ai-summary/           # 单篇 AI 摘要
│   │       ├── feeds/                # Feed 源列表
│   │       └── sse/                  # SSE 实时推送
│   ├── components/                   # React 组件
│   │   ├── ui/                       # UI 原语（Radix 封装）
│   │   │   ├── button.tsx            # 变体按钮（primary/secondary/ghost/outline）
│   │   │   ├── card.tsx              # 玻璃拟态卡片
│   │   │   ├── badge.tsx             # 彩色标签
│   │   │   ├── input.tsx             # 搜索输入框
│   │   │   ├── skeleton.tsx          # 骨架屏
│   │   │   ├── tooltip.tsx            # 悬浮提示
│   │   │   ├── separator.tsx          # 分割线
│   │   │   └── scroll-area.tsx        # 自定义滚动区
│   │   ├── layout/                   # 布局组件
│   │   │   ├── app-shell.tsx         # 主布局容器（侧边栏 + 顶栏 + 内容区）
│   │   │   ├── sidebar.tsx           # 可折叠侧边栏（主导航 + 分类导航）
│   │   │   └── top-bar.tsx           # 顶栏（面包屑 + Cmd+K 搜索）
│   │   ├── articles/                # 文章组件
│   │   │   ├── article-card.tsx      # 文章卡片（玻璃卡片 + 悬停动画）
│   │   │   └── ai-summary.tsx        # AI 摘要面板
│   │   ├── feed/                     # Feed 组件
│   │   │   ├── hero-section.tsx      # 首页 Hero 区域
│   │   │   ├── stats-panel.tsx       # 实时统计面板
│   │   │   ├── live-indicator.tsx    # 实时/演示模式指示灯
│   │   │   └── article-feed.tsx      # 文章网格流
│   │   └── digest/                   # 简报组件
│   │       └── digest-dashboard.tsx  # 简报仪表盘
│   └── lib/                          # 核心逻辑库
│       ├── db/                       # 数据库层
│       │   ├── index.ts              # better-sqlite3 连接 + Drizzle 初始化
│       │   └── schema.ts             # 7 张表 Drizzle Schema
│       ├── feeds/                    # Feed 抓取管道
│       │   ├── sources.ts            # 40+ 数据源配置
│       │   ├── fetcher.ts            # 抓取协调器（获取→解析→去重→插入）
│       │   ├── parser.ts             # RSS/Atom/API 解析器
│       │   ├── normalizer.ts         # 数据标准化（标题清洗、语言检测、URL 净化）
│       │   ├── deduplicator.ts       # 内容哈希去重
│       │   └── scheduler.ts          # 后台调度器（单例，30分钟间隔）
│       ├── ai/                       # AI 集成
│       │   ├── client.ts             # DeepSeek API 客户端（OpenAI 兼容）
│       │   └── digest-composer.ts    # 简报生成器（AI 生成 + 本地降级）
│       ├── utils/                    # 工具函数
│       │   ├── cn.ts                 # 类名合并（clsx + tailwind-merge + cva）
│       │   ├── date.ts               # 日期工具
│       │   ├── slug.ts               # URL Slug 生成
│       │   └── reading-time.ts       # 阅读时间估算
│       ├── demo-data.ts              # 12 篇演示文章 + 统计数据
│       └── types.ts                  # 全局 TypeScript 类型定义
├── scripts/
│   └── seed.ts                       # 手动种子脚本（清空数据→重新抓取）
├── data/                             # SQLite 数据库文件目录（gitignored）
├── drizzle/                          # Drizzle 迁移文件
├── public/
│   ├── favicon.svg                   # 渐变菱形 Favicon
│   └── og-image.svg                  # Open Graph 社交分享图
├── docker-compose.yml                # PostgreSQL + Redis（备用，当前未使用）
├── drizzle.config.ts                 # Drizzle Kit 配置
├── start.bat                         # Windows 一键启动脚本
├── package.json                      # 依赖与脚本
└── CLAUDE.md                         # Claude Code 项目指引（AI 辅助开发）
```

---

## 📄 页面与功能

| 路由 | 功能 | 技术亮点 |
|------|------|----------|
| `/` | 首页 — Hero + 实时统计 + 100 篇最新文章网格 | 触发后台调度器启动，演示模式自动降级 |
| `/article/[slug]` | 文章详情 — 全文阅读 + AI 摘要生成 + 相关推荐 | 动态导入数据库，`generateStaticParams` 预渲染 |
| `/digest` | AI 每日简报 — 昨日资讯的结构化摘要 | DeepSeek 生成 + 本地规则降级 + 严格日期过滤 |
| `/discover` | 发现 — 浏览全部文章，分页加载 | 数据库直接查询，支持排序切换 |
| `/trending` | 趋势 — 按 `popularityScore` 降序排列 | 热度算法排序 |
| `/papers` | 论文 — ArXiv cs.AI/LG/CL/CV/RO 五大领域 | 来源过滤查询 |
| `/search?q=` | 全文搜索 — SQLite LIKE 匹配标题/描述/内容 | 防抖搜索 + URL 参数同步 |
| `/category/[tag]` | 分类页 — 10 大 AI 垂直领域独立页面 | 动态路由 + 关联查询 |
| `/bookmarks` | 收藏管理 — 收藏夹分组 + 文章保存 | UI 完整（认证接入后启用） |
| `/settings` | 用户设置 — 偏好配置 | UI 框架就绪 |

### API 端点

| 端点 | 方法 | 功能 |
|------|------|------|
| `/api/articles` | GET/POST | 分页文章列表 / 手动触发全量抓取 |
| `/api/articles/[id]` | GET | 单篇文章详情 |
| `/api/digest` | GET | 生成 AI 每日简报（严格按昨日日期筛选）|
| `/api/ai-summary` | POST | 单篇文章 AI 摘要生成 |
| `/api/feeds` | GET | 获取所有 Feed 源列表及状态 |
| `/api/sse` | GET | SSE 实时推送端点 |

---

## 📰 数据源（40+）

### 🔬 研究论文 — 5 源
| 来源 | 分类 | 更新频率 |
|------|------|----------|
| ArXiv cs.AI | 人工智能 | 每 30 分钟 |
| ArXiv cs.LG | 机器学习 | 每 30 分钟 |
| ArXiv cs.CL | 自然语言处理 | 每 30 分钟 |
| ArXiv cs.CV | 计算机视觉 | 每 30 分钟 |
| ArXiv cs.RO | 机器人 | 每 30 分钟 |

### 📰 国际科技媒体 — 10 源
TechCrunch AI、VentureBeat AI、MIT Technology Review、Wired AI、The Verge、Ars Technica AI、Science Daily AI、The Register AI、Marktechpost、AI News

### 🇨🇳 中国 AI 媒体 — 12 源
机器之心、量子位、36氪、雷锋网、极客公园、InfoQ 中国、虎嗅、OSCHINA、CSDN AI、IT之家、品玩、腾讯科技

### 💬 社区讨论 — 4 源
Hacker News (AI 过滤)、Reddit r/MachineLearning、Reddit r/artificial、Reddit r/LocalLLaMA

### 🏢 公司博客 — 5 源
OpenAI Blog、Google AI Blog、NVIDIA AI Blog、Meta AI Blog、Hugging Face Blog

> **共计 36 个已配置源**，预留配置字段支持扩展到任意数量。每个源可独立控制抓取间隔、类型、分类和状态。

---

## 🏆 项目成果

### 功能成果
- ✅ **40+ 数据源自动聚合**，每日可抓取数百条 AI 资讯
- ✅ **AI 驱动的每日简报**，结构化呈现昨日 AI 大事件
- ✅ **10 大垂直领域分类**，精准定位感兴趣的内容
- ✅ **全栈暗色玻璃拟态 UI**，包含 18 个精心设计的组件
- ✅ **完整的全文搜索引擎**，毫秒级搜索响应
- ✅ **演示模式**，无需配置即可预览完整功能
- ✅ **一键启动脚本**（Windows `.bat`），降低使用门槛
- ✅ **优雅的错误降级**，AI API 不可用时自动切换本地模式

### 技术成果
- ✅ **完整的 ETL 数据管道**：Extract（RSS/Atom/API）→ Transform（标准化/清洗）→ Load（SQLite）
- ✅ **生产级数据库设计**：7 张表、外键约束、唯一索引、WAL 模式
- ✅ **智能调度系统**：单例模式后台调度器，首页加载时自动启动
- ✅ **设计令牌系统**：基于 `oklch` 的 50+ 个 CSS 自定义属性
- ✅ **类型安全的 ORM 查询**：Drizzle + TypeScript 端到端类型推断
- ✅ **AI 降级机制**：API → 本地规则的三层 fallback

### 设计成果
- 🎨 **原创暗色设计系统**：15+ 个 CSS 动画关键帧 + 8 个工具类
- 🎨 **玻璃拟态卡片**：悬浮时自动上浮 + 霓虹边框发光
- 🎨 **呼吸脉冲指示灯**：双环扩散动画，区分实时/演示模式
- 🎨 **微光骨架屏**：加载态优雅过渡

---

## 🚀 快速部署

### 环境要求

- **Node.js** ≥ 18
- **npm** ≥ 9
- （可选）**DeepSeek API Key** — 用于 AI 简报生成，不配置也能正常运行

### 1. 克隆项目

```bash
git clone https://github.com/ly99LLL/ainews.git
cd ainews
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

创建 `.env.local` 文件（可选，不配置也能运行）：

```bash
# DeepSeek API Key（可选 — 用于 AI 简报生成）
DEEPSEEK_API_KEY=sk-your-api-key-here
DEEPSEEK_BASE_URL=https://api.deepseek.com
```

### 4. 抓取初始数据

```bash
npm run seed
```

这将自动：
- 注册所有 40+ Feed 源到数据库
- 从每个源抓取最新文章
- 去重并存入 SQLite

### 5. 启动开发服务器

```bash
# 方式一：npm 脚本
npm run go

# 方式二：Windows 一键启动
start.bat
```

访问 **[http://localhost:3000](http://localhost:3000)**

- 首次加载时，后台调度器自动启动，每 30 分钟刷新一次数据
- 首页左上角指示灯：🟢 `实时数据` 或 🔵 `演示模式`

### 生产构建

```bash
npm run build   # 类型检查 + 生产构建
npm start       # 启动生产服务器
```

---

## 🌍 项目意义

### 对 AI 社区的价值
在信息爆炸的 AI 时代，**信息筛选的效率决定了认知的速度**。AINEWS 提供了一个免费、开源、可定制的 AI 信息聚合方案，让任何 AI 从业者都能：

- **节省时间**：每天 3 小时的跨平台信息收集 → 10 分钟浏览 AINEWS
- **降低信息差**：同时覆盖中英文 AI 生态，弥合国内外信息鸿沟
- **发现前沿**：ArXiv 论文 + 公司博客 + 社区讨论的交叉对比，更容易发现趋势

### 对开源社区的贡献
- **全栈 AI 应用参考实现**：ETL 管道 + AI API 集成 + 暗色设计系统的完整代码示例
- **RSS 聚合最佳实践**：展示了多格式 Feed 解析、去重、标准化的工程方案
- **SQLite 生产实践**：证明了 SQLite 在中等规模内容聚合场景下的可行性（无需 PostgreSQL）
- **设计系统开源**：基于 `oklch` 的暗色玻璃拟态设计令牌可供其他项目复用

### 对个人开发者的意义
AINEWS 证明了**个人开发者可以在短时间内构建一个完整的、生产就绪的全栈 AI 应用**。从数据管道到 AI 集成到 UI 设计，全部由一人完成，展示了现代 Web 工具链（Next.js + Drizzle + Tailwind + DeepSeek）的强大生产力。

---

## 📈 对我能力的提升

### 1. **全栈架构设计能力**
从零设计一个完整的数据聚合平台，经历了"需求分析 → 架构设计 → 技术选型 → 数据库建模 → API 设计 → UI 实现"的完整流程。学会了如何在 SQLite 和 PostgreSQL 之间做取舍（最终选择 SQLite 降低运维复杂度），如何设计可扩展的 Feed 源配置系统。

### 2. **ETL 数据管道实战**
深入理解了 Extract-Transform-Load 模式在实际项目中的应用：
- **容错设计**：单个源失败不影响整体抓取
- **数据质量**：日期校验（拒绝过旧/未来时间）、HTML 清洗、语言自动检测
- **去重策略**：URL + 来源的组合唯一索引

### 3. **AI API 集成与 Prompt Engineering**
- 掌握了 OpenAI 兼容 API 的调用模式（可替换任何兼容服务商）
- 设计了 AI 简报生成的完整 Prompt 模板（角色设定 → 格式要求 → 示例输出 → 约束条件）
- 实现了 API 不可用时的优雅降级策略（AI → 本地规则 → 演示数据三层降级）

### 4. **现代 CSS 设计系统**
- 深入学习了 `oklch` 色彩空间（比 HSL 更符合人眼感知）
- 掌握了 Glassmorphism 的核心技术：`backdrop-filter: blur()` + 半透明背景 + 细边框
- 设计了完整的动画系统：关键帧动画 + 过渡动画 + prefers-reduced-motion 无障碍适配

### 5. **TypeScript 全栈类型安全**
- 从数据库 Schema（Drizzle）到 API 响应到前端组件 Props，实现端到端类型推断
- 使用 Zod 进行运行时数据校验，弥补 TypeScript 编译时检查的不足
- 掌握了动态导入模式（`await import()`）在 Next.js 中的最佳实践

### 6. **Next.js App Router 深度使用**
- Server Components vs Client Components 的边界划分
- 服务端直接查询数据库（无 API 中间层）的性能优化
- 动态路由 + `generateStaticParams` 的静态生成策略
- Streaming 和 Suspense 在数据加载中的应用

### 7. **产品思维**
- 学会了"演示模式"的设计价值 — 降低新用户的试用门槛，无需配置即可体验
- 理解了"优雅降级"的重要性 — 服务不稳定时保证核心体验
- 培养了"文档驱动"的习惯 — CLAUDE.md 项目指引、README 详细文档

---

## 🗺️ 项目路线图

### 近期计划
- [ ] 用户认证系统完整接入（Better Auth + OAuth）
- [ ] 邮件订阅：每日简报自动推送至邮箱（Resend + React Email）
- [ ] 单元测试 + E2E 测试覆盖
- [ ] Redis + BullMQ 队列系统接入（处理大规模抓取任务）
- [ ] AI 自动分类：用 DeepSeek 对文章进行语义分类

### 中期计划
- [ ] pgvector 向量搜索：语义相似度搜索替代 LIKE 全文搜索
- [ ] 个性化推荐：基于用户阅读历史的协同过滤
- [ ] PWA 支持：离线阅读 + 推送通知
- [ ] 移动端适配优化
- [ ] 多语言支持（i18n）

### 长期愿景
- [ ] 社区功能：文章评论、讨论、投票
- [ ] 开放 API：供第三方应用调用聚合数据
- [ ] 自定义数据源：用户可添加私有 RSS 源
- [ ] AI Agent 集成：自动生成深度分析报告

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

---

## 📄 License

MIT © 2025 AINEWS

---

<div align="center">

**Built with ❤️ by [ly99LLL](https://github.com/ly99LLL)**

*聚合 AI 前沿，让信息创造价值*

</div>
