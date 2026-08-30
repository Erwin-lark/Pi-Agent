# pi-gui-zh

`pi-gui-zh` 是基于 [pi-gui](https://github.com/minghinmatthewlam/pi-gui) 的非官方简体中文构建，可与官方 macOS 应用并存。

- 上游版本：`v0.1.0-beta.33`
- 上游提交：`fe26a58452b57d2f6bd2a1bb11e93d3394ea1b24`
- 中文构建版本：`0.1.0-beta.33.zh.1`
- Bundle ID：`com.lark.pi-gui-zh`
- 应用名称：`pi-gui-zh`
- 用户数据目录：`~/Library/Application Support/pi-gui-zh`
- 签名：本机 ad-hoc 签名，未公证

## 与官方版的隔离

中文版使用独立的应用名称、Bundle ID、用户数据目录和单实例锁，不会覆盖官方版 `pi-gui.app` 的 GUI 设置。Pi CLI 的提供商配置仍由上游运行时从 `~/.pi/agent` 读取；认证文件不会进入源码或构建产物。

中文版不会检查或安装官方 `pi-gui` 的 GitHub Releases，避免被英文官方包替换。

## 开发与构建

在仓库根目录运行：

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm test
pnpm --filter @pi-gui/desktop run package:zh
```

构建输出位于 `apps/desktop/release/`，包括 Apple Silicon 的 DMG 和 ZIP。未公证的 ad-hoc 签名只适合本机测试；公开分发前应使用 Developer ID 签名并完成 Apple notarization。

## 许可证与归属

本项目保留上游的 MIT License 和版权声明。`pi-gui-zh` 是非官方中文构建，不代表上游作者发布或背书。
