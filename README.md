# 二次元玻璃皮肤 · Anime Glass Skin

给 DeepSeek Harness 的 Web 界面铺一张壁纸，并把侧栏、聊天区、输入框、卡片、代码块换成半透明磨砂玻璃。**只在深色主题下生效。**

Wallpaper background plus translucent frosted panels for the DeepSeek Harness Web UI. **Dark theme only.**

<img src="screenshots/wallpaper-1280.jpg" alt="默认壁纸 / bundled wallpaper" width="100%">

![界面效果 / the skin applied](screenshots/preview.png)

## 效果 / What it does

- 页面最底层铺一张壁纸（自带这张已把柔焦、暗角、左侧渐隐烘进图片本身，不用 CSS 滤镜）。
- 重定向界面那批背景色主题变量（`--dsw-alias-bg-base`、`--dsw-alias-bg-layer-1..4`、侧栏、输入框、气泡、卡片、代码块），于是面板都会透出壁纸。
- 菜单、浮层、提示框保持接近不透明，文字不会糊在图上。

- Paints the wallpaper as the page background, using a byte-identical local copy served by the plugin's own Host route with a base64 fallback baked into the stylesheet.
- Re-points the surface tokens at translucent values, so every panel, card, composer and code block becomes glass without touching another plugin's DOM.
- Keeps menus and tooltips near-opaque so text never fights the picture.

## 安装 / Install

从插件市场安装 / From the plugin market:

**Plugins → Discover**（或内置插件市场标签页）搜索 `anime-glass-skin`，点 **Install**。

命令行 / CLI:

```sh
dsh plugin --profile <profile> add anime-glass-skin
```

然后**完全退出 DSH 再重启** —— Web 客户端模块只在启动时加载，刷新页面不够。
Then **fully quit and relaunch DSH** — client modules load at startup only; a page refresh is not enough.

## 使用前提 / Requirement

界面必须是**深色主题**（Settings → 外观 → 深色）。所有规则都挂在 `body[data-ds-dark-theme]` 上，浅色主题下完全不会变化 —— 看起来像"没装成功"，其实是主题不对。
The UI must be on the **dark theme**; every rule is scoped to `body[data-ds-dark-theme]`.

## 换壁纸 / Replace the wallpaper

把图片放进插件的 `assets/` 目录，命名为 `wallpaper.jpg`（也支持 `png` / `webp` / `avif` / `gif` / `svg`；同时存在时按 `webp → jpg → jpeg → png → avif → gif → svg` 取第一个），刷新页面即可 —— Host 路由每次请求都重新读文件。

Drop an image into the plugin's `assets/` directory as `wallpaper.jpg` (or `png`/`webp`/`avif`/`gif`/`svg`), then refresh the page. The Host route re-reads the file on every request.

样式表里还内嵌了一份 base64 兜底图，只在 Host 路由不可用时才会用到；要连兜底一起换，需要重新生成 `client.js`。

## 调观感 / Tune it

改 `client.js` 顶部 `:root` 里的变量，然后完全重启：

| 变量 | 默认值 | 作用 |
|---|---|---|
| `--ags-veil` | `rgba(7,7,11,0.05)` | 盖在壁纸上的压暗层，觉得暗先动它 |
| `--ags-surface` | `rgba(13,13,19,0.07)` | 主面板（聊天区、背景板） |
| `--ags-surface-strong` | `rgba(16,16,24,0.26)` | 抬升层、覆盖层 |
| `--ags-sidebar` | `rgba(8,8,14,0.38)` | 左侧栏（文字最密，留得比别处实） |
| `--ags-code` | `rgba(5,5,9,0.52)` | 代码块 |
| `--ags-card` / `--ags-bubble` / `--ags-input` | `0.055` / `0.10` / `0.07` 白 | 卡片、气泡、输入框 |
| `--ags-float` | `rgba(18,18,26,0.88)` | 菜单与提示框，故意接近不透明 |

## 关闭与卸载 / Disable and remove

在 Plugins 里禁用立即恢复原样；卸载则整块移除。插件不改动 DSH 本体，也不写 profile 之外的任何文件。
Disable it in Plugins to restore the stock interface; uninstall removes it entirely. Nothing in the DSH installation is modified.

## 已知限制 / Known limitations

- 只在深色主题下生效。/ Dark theme only.
- macOS 的侧栏用的是 `--dsw-specific-sidebar-tint` / `--dsw-specific-sidebar-wash-*`，本插件未覆盖，macOS 上侧栏玻璃感会弱一些。/ On macOS the sidebar paints from different tokens and looks less glassy.
- 换壁纸后若只刷新页面，样式表内嵌的兜底图不会更新（Host 路由的图会更新）。

## License

MIT