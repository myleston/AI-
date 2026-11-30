# Movin 学园

秋日校园风格的职业探索与求职服务 Demo，包含学员端、Movin 管理端及企业展示端。

## 本地启动

需要 Node.js 24 或更新版本，无需额外 npm 依赖。

```sh
npm run dev
```

打开 http://localhost:4173 ，选择演示身份登录。首次启动自动创建本地 SQLite 数据库和演示用户。模拟面试使用预设选项，不需要 OpenAI API 密钥或摄像头。

## 检查和构建

```sh
npm test
npm run build
```

## 内容

- `public/`：前端、地图移动与碰撞、人物动作、课程及企业资料。
- `public/assets/`：全部场景和角色 PNG / WebP 原始与运行素材。
- `worker/`：后端 API、通知、面试与数据记录。
- `server.mjs`：本地 Node + SQLite 服务。
- `drizzle/`：数据库结构。
- `scripts/`、`tests.mjs`：构建及测试。

本仓库是 2026-11-30 当前工作区源码快照，包含尚未发布至演示网站的新修改。不包含真实用户数据、登录会话或密钥。本地演示数据在启动时生成。

31 项测试及 Canvas 交互检查曾通过；本轮浏览器视觉和全屏验证尚未完成（预览服务连接超时）。项目仍处于 Demo 开发阶段。

更多实现背景见 `ART-AND-MOTION.md`。`.openai/hosting.json` 是原 Sites 项目的部署标识；自行部署时应改用自己的站点配置。
