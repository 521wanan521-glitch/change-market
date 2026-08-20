# 易换 App 跨端打包指南

本工程使用 **uni-app（Vue3 + Vite）** 开发。uni-app 的 App 端（Android/iOS/鸿蒙）通过 **HBuilderX** 进行标准发行与云打包，H5/小程序则可用 CLI 直接构建。

> 前置：已 `npm install`，Node 16+。

---

## 1. 安装 HBuilderX（App 端必需）

1. 前往 https://www.dcloud.io/hbuilderx.html 下载 **Windows/Mac** 版，安装并注册 DCloud 账号。
2. 打开 HBuilderX → 菜单 **文件 → 导入 → 从本地目录导入**，选择本仓库根目录。
3. HBuilderX 会自动识别为 uni-app 项目。

> 用 CLI 打开开发时：在项目根目录执行 `npm run dev:h5` 等命令；在 HBuilderX 里则直接点「运行/发行」按钮（它会自己调起内置编译）。

---

## 2. Android App 打包

### 方式 A：HBuilderX 云打包（推荐，无需本地 Android SDK）

1. HBuilderX 中打开项目。
2. 菜单 **发行 → 原生App-云打包**。
3. 勾选 **Android** → 选择打包方式「使用云端证书或使用自有证书」。
4. 点击 **打包**，DCloud 云端生成 `.apk`，下载即安装。

> 本工程 `manifest.json` 已配置 Android 所需权限（联网/相机/存储/录音等）与 `minSdkVersion 21`。

### 方式 B：本地原生打包（企业发布）

- 在 HBuilderX「发行 → 原生App-云打包」选择「生成资源」导出 `dist/dev/app` 标准工程。
- 用 Android Studio 打开导出的离线打包工程（需 uni-app 原生离线 SDK），配置应用 id 与签名后构建 APK/AAB。

---

## 3. iOS App 打包

1. 准备 **Apple 开发者账号**（`$99/年`，需企业或个人）。
2. 在 Apple Developer 后台创建 App ID、描述文件（Provisioning Profile）。
3. HBuilderX **发行 → 原生App-云打包**，勾选 **iOS**，上传 iOS 证书（.p12）与描述文件。
4. 云端打包生成 **.ipa**（Ad-Hoc/发布内测/TestFlight）。
5. 正式上架需通过 App Store Connect 提交审核。

> 本工程 `manifest.json` 的 `ios.distribute.privacyDescription` 已声明相机/相册/麦克风用途文案，这是 App Store 审核必需项。

---

## 4. 鸿蒙 HarmonyOS App 打包

uni-app 官方支持 **HarmonyOS Next（鸿蒙原生）** 编译，流程：

1. 使用 **HBuilderX 4.0+（或支持的版本）** 打开项目。
2. 菜单 **运行 → 运行到手机或模拟器 → HarmonyOS /（发行前先运行验证）**。
3. 正式打包：**发行 → 鸿蒙 App → 云打包/本地打包**，生成 **`.hap` / `.app`** 应用包。
4. 鸿蒙权限已在 `manifest.json → harmony.distribute.permissions` 声明（INTERNET / 相机 / 媒体读写）。

> 若你的 HBuilderX 版本支持「uni-app x」，也可用 uni-app x 构建；本工程保持标准 Vue3 uni-app 以最大化兼容。

---

## 5. H5 构建

```bash
npm run build:h5        # 或统一入口构建
# 产物在 dist/build/h5
```

可用任意静态服务器（Nginx/静态托管）发布，或部署到 uniCloud Host 等。

---

## 6. 微信小程序

```bash
npm run dev:mp-weixin   # 开发监听
npm run build:mp-weixin # 构建
```

用 **微信开发者工具** 导入 `dist/dev/mp-weixin`（开发）/ `dist/build/mp-weixin`（发布），填入自己的小程序 appid 即可。

---

## 7. 常见问题

| 问题 | 解决 |
| --- | --- |
| npm install 慢/失败 | 配置国内镜像 `npm config set registry https://registry.npmmirror.com` |
| HBuilderX 云打包需登录 | 用 DCloud 账号登录（免费额度） |
| 鸿蒙打包报「不支持编译到鸿蒙」 | 升级 HBuilderX 到支持鸿蒙的版本，或用 CLI 的 `app-harmony` 平台 |
| 真机预览图片不显示 | 确认设备联网（占位图来自网络），或改用本地 static 图片 |
