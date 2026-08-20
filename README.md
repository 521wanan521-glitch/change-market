# 易换 Change Market · 闲鱼式二手交易跨端 App

> 一套 Vue3 代码，同时发布 **Android App / iOS App / 鸿蒙 HarmonyOS App / H5 / 微信小程序**。

一个功能完整的闲鱼（Xianyu）风格二手闲置交易平台，包含商品浏览、搜索、分类、发布闲置、商品详情、聊天（`我想买`/留言）、订单（演示）、个人中心、浏览足迹等核心功能。

## ✨ 功能特性

| 模块 | 功能 |
| --- | --- |
| 🏠 首页 | 推荐商品流、分类横滑筛选、下拉刷新、触底加载 |
| 🔍 搜索 | 关键词搜索、历史记录、热门搜索 |
| 📦 商品详情 | 图片轮播预览、卖家信息、商品描述、`我想要`收藏、立即购买(演示下单) |
| ➕ 发布 | 多图上传、标题/描述/价格、成色选择、分类选择、同城发布 |
| 💬 消息/聊天 | 会话列表、未读角标、单聊窗口、对方自动回复(演示) |
| 👤 我的 | 用户卡片、数据统计、我发布的/我买到的/我想要的/浏览足迹 |
| 🧩 架构 | mock / 真实后端 一键切换，Pinia 状态管理，组件化（goods-card） |

## 🏗️ 技术栈与架构

- **跨端框架**: [uni-app](https://uniapp.dcloud.net.cn/)（Vue 3 + Vite）
- **状态管理**: Pinia
- **数据层**: 统一 API 层（`src/api/index.js`），支持两种数据源：
  - **mock 模式**（默认）：内置 `src/utils/mock.js` 本地数据，**无需网络/后端，clone 即跑**
  - **api 模式**：请求 `server/` 下的 Node + Express 参考后端（`GET/POST /api/...`）
- **多端编译**: `-p app`（安卓/iOS）、`-p app-harmony`（鸿蒙）、H5、`-p mp-weixin`

### 目录结构

```
change-market/
├── src/
│   ├── pages/
│   │   ├── index/index.vue      # 首页(推荐流+分类)
│   │   ├── search/search.vue    # 搜索
│   │   ├── publish/publish.vue  # 发布闲置
│   │   ├── detail/detail.vue    # 商品详情
│   │   ├── chat/chat.vue       # 聊天窗
│   │   ├── message/            # 消息(会话)
│   │   ├── user/             # 我的
│   │   └── my-goods/        # 我的闲置(发布/买到/想要/足迹)
│   ├── components/goods-card.vue # 商品卡片(复用)
│   ├── store/index.js           # Pinia 状态管理
│   ├── api/index.js           # 统一 API 层
│   ├── utils/mock.js          # 内置 mock 数据/DB
│   ├── utils/request.js       # 真实后端请求封装
│   ├── manifest.json        # 多端 App 配置(安卓/iOS/鸿蒙权限等)
│   └── pages.json        # 路由 + tabBar
├── server/                # Node + Express 参考后端(可选)
├── docs/build.md        # 安卓/iOS/鸿蒙 详细打包指南
└── README.md
```

## 🚀 快速开始

### 0. 环境要求

- [Node.js](https://nodejs.org/) 16+（推荐 18/20）
- 可选：[HBuilderX](https://www.dcloud.io/hbuilderx.html) 4+（一键云打包 App / 鸿蒙）
- 可选：[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)（小程序）

### 1. 安装依赖

```bash
npm install
```

### 2. 运行（H5 开发预览）

```bash
npm run dev:h5
# 浏览器打开终端提示的地址(默认 http://localhost:5173)
```

默认使用 **mock 数据**，直接浏览完整 App 功能。

### 3. 切换真实后端（可选）

```bash
# 终端 1: 启动后端
cd server && npm install && npm start   # http://127.0.0.1:3000

# 终端 2: 前端设置 useMock=false
#   - mock 源码: 修改 src/store/index.js 里 useMock 初始值, 或
#   - 在 App 运行里通过代码 setUseMock(false)
```

## 📱 多端打包（安卓 / iOS / 鸿蒙 / 小程序）

> 详细图文步骤见 **[docs/build.md](docs/build.md)**

| 目标 | 方式 | 命令/HBuilderX 操作 |
| --- | --- | --- |
| **Android App** | HBuilderX 云打包 / CLI | `npm run build:app` 后用 HBuilderX 「发行→原生App-云打包」 |
| **iOS App** | HBuilderX 云打包(需 Apple 开发者账号出 ipa) | `npm run build:app` |
| **鸿蒙 HarmonyOS** | HBuilderX 4+ 「发行→鸿蒙(HiBoard)" | `npm run build:harmony`" |
| **H5** | Vite 构建 | `npm run build` (uni-app H5) |
| **微信小程序** | 微信开发者工具导入 `dist/dev/mp-weixin` | `npm run dev:mp-weixin` |

### 鸿蒙适配要点

- `src/manifest.json` 的 `harmony.distribute` 已声明鸿蒙权限（`ohos.permission.INTERNET` / `CAMERA` / `READ_MEDIA` 等）
- uni-app 3.0+ 官方支持 **uni-app HarmonyOS Next** 编译，用 HBuilderX 4.0+ 打开项目选「现代版/uni-app x」即可出鸿蒙 App
- 本工程使用 **Vue3 编译模式**，可直接构建鸿蒙 App

## 🔐 说明

- 本仓库为**完整可运行的前端源码 + 参考后端**，App 打包（.apk/.ipa/.hap）需在装有 HBuilderX 的机器/账号执行（uni-app 标准云打包流程），仓库不含二进制安装包。
- 商品图片使用稳定在线占位图（picsum/dummyimage），生产环境替换为 `uni.uploadFile` 上传到自己的 OSS/后端即可（发布功能已预留 `images` 数组）。

## 📄 License

MIT
