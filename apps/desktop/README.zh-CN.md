# Pi AGENT

`Pi AGENT` 是基于 [pi-gui](https://github.com/minghinmatthewlam/pi-gui) 的非官方简体中文构建，可与官方 macOS 应用并存。

- 上游版本：`v0.1.0-beta.33`
- 上游提交：`fe26a58452b57d2f6bd2a1bb11e93d3394ea1b24`
- 中文构建版本：`0.1.0-beta.33.zh.1`
- Bundle ID：`com.lark.pi-agent`
- 应用名称：`Pi AGENT`
- 用户数据目录：`~/Library/Application Support/Pi AGENT`
- 签名：ad-hoc 签名，未公证（见下方「安装与信任」）

## 与官方版的隔离

中文版使用独立的应用名称、Bundle ID、用户数据目录和单实例锁，不会覆盖官方版 `pi-gui.app` 的 GUI 设置。Pi CLI 的提供商配置仍由上游运行时从 `~/.pi/agent` 读取；认证文件不会进入源码或构建产物。

中文版不会检查或安装官方 `pi-gui` 的 GitHub Releases，避免被英文官方包替换。

## 安装与信任

从 [GitHub Releases](../../releases) 下载 `PiAGENT-<版本>-arm64.dmg`，打开后把 `Pi AGENT` 拖入「应用程序」。由于使用 ad-hoc 签名（未公证），首次打开时 macOS 会提示「无法验证开发者」。按以下任一方式放行：

- 右键点击 `Pi AGENT.app` → 打开
- 或 系统设置 → 隐私与安全性 → 仍然打开
- 或终端执行：`xattr -dr com.apple.quarantine "/Applications/Pi AGENT.app"`

放行一次后即可正常使用。若想零警告直装，需 Apple Developer Program（$99/年）做 Developer ID 签名 + notarization，本仓库的打包配置已预留升级路径。

## 开发与构建

在仓库根目录运行：

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm test
pnpm --filter @pi-gui/desktop run package:zh
```

构建输出位于 `apps/desktop/release/`，包括 Apple Silicon 的 DMG 和 ZIP。

## 维护流程

本仓库为官方 `pi-gui` 的 fork（`origin` 指向自己的仓库，`upstream` 指向官方）。发布新版本：

1. 同步上游：`git fetch upstream --tags`
2. 基于新标签切分支：`git switch -c zh-cn/<新版本> <新标签>`
3. 按交接文档移植 i18n、应用隔离、打包配置等改动
4. 打中文版标签：`git tag zh-v<版本>`，例如 `zh-v0.1.0-beta.33.zh.1`
5. 推送标签：`git push origin zh-v<版本>` —— 触发 GitHub Actions 自动构建并发布 DMG/ZIP 到 Releases

## 许可证与归属

本项目保留上游的 MIT License 和版权声明。`Pi AGENT` 是非官方中文构建，不代表上游作者发布或背书。
