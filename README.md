# SisiGinReactAdmin

娜娜的后台管理系统脚手架：**Gin（后端）+ React（前端）**，接口先 mock，主题 **「Sisi国风科技蓝」**。

> 本仓库由 sisi（开发搭子）为娜娜搭建。后端暂未实现，前端已可独立运行。

## 目录结构

```
SisiGinReactAdmin/
├── frontend/          # React + Vite + Ant Design 5 前端（已就绪）
│   └── src/
│       ├── theme/     # Sisi国风科技蓝主题
│       ├── mock/      # 接口 mock 数据层（后续替换为 /api）
│       ├── components/Layout/  # Header(固定) + Sider(固定)
│       ├── pages/Dashboard/    # 后台首页
│       └── types/
└── backend/           # Gin 后端（待实现）
```

## 前端布局约定（娜娜指定，默认采用）

- 顶部 **Header 固定高度 64px**（不滚动）
- 左侧 **Sider 固定宽度 220px**（可折叠，菜单区内部滚动）
- 内容区 **自适应剩余空间**，超高时内部滚动，不撑破整页
- 整体 **100vw × 100vh**，铺满屏幕

## 主题「Sisi国风科技蓝」

| 元素 | 色值 |
|---|---|
| 深墨蓝底 | `#0A1830` |
| 卡片 / 顶栏 | `#0E2240` / `#0B1C38` |
| 科技蓝主色 | `#2F6BFF` |
| 国风金点缀 | `#D4AF37` |

## 运行前端

```bash
cd frontend
npm install
npm run dev
# 打开 http://localhost:5173
```

## 后续计划

见 [docs/plan.md](docs/plan.md)。后端 Gin + GORM + JWT 脚手架将在娜娜确认后实现。
