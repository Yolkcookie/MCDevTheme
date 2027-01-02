# MCDevTheme 主题包开发规范（Theme Pack SDK v1）

本规范定义 **MCDevTheme - 开发者平台主题管理器** 的开放主题包格式。任何开发者或用户只需编写一个标准的 `.mcdev-theme.json`（或 `.json`）文件，即可通过扩展弹窗或页面顶栏快捷面板的 **「+ 导入」** 按钮直接装载、热切换并卸载。

> **安全与版权说明**：
> - 为保障浏览器扩展商店合规与用户隐私，`tokens` 与 `extraCss` 严禁包含 `@import`、`javascript:`、`expression()` 及任何外部 `http(s)://` 远程链接；自定义纹样请以内联 `data:image/...` 写入 `assets`。
> - 开发者按本规范独立编写或参考随附示例改写的 `.mcdev-theme.json` 独立主题包，只要不包含扩展主体程序代码，创作者可完全自由地使用、修改、公开、分享或按任意许可协议处置（包括自行决定是否商用），不受扩展主体 `MCDevTheme-NC-SA-1.0` 非商用与同协议共享条款的限制。

---

## 1. 快速上手（1 分钟做出一套主题）

最简单的主题包只需填写 `palette` 核心色板，SDK 会自动推导并补全全部 50+ 语义 CSS 变量（含悬停态、按下态、柔和选中底色、表格条纹、边框、输入框焦点环，以及高对比度按钮文字与链接文字防看不清保护）。

最小可用配置示例（只需填写 `palette` 核心色板）：

```json
{
  "schemaVersion": 1,
  "id": "my-slate-theme",
  "name": "灰蓝极简",
  "version": "1.0.0",
  "author": "你的名字",
  "scheme": "light",
  "family": "minimal",
  "preview": {
    "header": "#f7f9fb",
    "sidebar": "#dce3ec",
    "canvas": "#edf1f5",
    "card": "#ffffff",
    "accent": "#445d75"
  },
  "palette": {
    "primary": "#445d75",
    "canvas": "#edf1f5",
    "surface": "#ffffff",
    "header": "#f7f9fb",
    "sidebar": "#dce3ec",
    "text": "#1f2d3d",
    "border": "#cfd9e4",
    "radius": "6px"
  }
}
```

官方推荐的标准开发者范例为 **极简工业**：[industrial-slate.mcdev-theme.json](themes/industrial-slate.mcdev-theme.json)（零外链、纯色块、结构清晰，最适合复制改写）；带内联 SVG 纹样的高阶范例可参考 `themes/yolk-cookie.mcdev-theme.json` 或 `themes/spring-festival.mcdev-theme.json`。

---

## 2. 完整字段规范（Schema v1）

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `schemaVersion` | `number` | 是 | 固定为 `1`。 |
| `id` | `string` | 是 | 唯一主题 ID，须匹配 `^[a-z0-9][a-z0-9-]{1,31}$`，不可占用核心保留 ID（`original` / `snow` / `cool-dark` / `oreui`）。 |
| `name` | `string` | 是 | 主题显示名称（1~16 字，建议 2~6 字）。 |
| `shortName` | `string` | 否 | 顶栏按钮显示短名，默认同 `name`。 |
| `version` | `string` | 否 | 主题包版本号，例如 `"1.0.0"`。 |
| `author` | `string` | 否 | 作者名。 |
| `description` | `string` | 否 | 简短描述。 |
| `scheme` | `"light" \| "dark"` | 是 | 基础明暗模式，用于自动适配系统滚动条、图标反色、ECharts 图表亮度与自动文字对比度保护。 |
| `family` | `"minimal" \| "oreui" \| "wood" \| "custom"` | 否 | 基础结构家族，默认 `"minimal"`（现代扁平圆角）；设为 `"custom"` 可完全通过 `extraCss` 自定义布局细节。 |
| `preview` | `object` | 否 | 缩略预览图配色：`header`、`sidebar`、`canvas`、`card`、`accent`（省略时自动从 `palette` 推导）。 |
| `palette` | `object` | 否 | 快捷色板（推荐新手使用）：`primary`、`primaryHover`、`primaryActive`、`canvas`、`surface`、`header`、`sidebar`、`text`、`headerText`、`border`、`radius`。 |
| `assets` | `Record<string, string>` | 否 | 内联贴图资产，键值必须为 `data:image/...`（如 SVG / PNG / WebP Data URI）。运行时自动注册为 `--mcdev-asset-<key>: url("...")`，可在 `tokens` 或 `extraCss` 中通过 `var(--mcdev-asset-<key>)` 引用。 |
| `tokens` | `Record<string, string>` | 否 | 精细覆盖任意 `--mcdev-*` 或 `--mc-*` CSS 变量，优先级高于 `palette` 自动推导值。 |
| `extraCss` | `string` | 否 | 高阶扩展样式。支持占位符 `{{theme}}`，运行时自动替换为 `html[data-mcdev-enabled="true"][data-mcdev-theme="<id>"]`。 |

---

## 3. 核心 CSS Token 速查表

在 `tokens` 字段中可直接精确覆盖以下语义变量：

- **背景层级**：`--mcdev-bg-canvas`、`--mcdev-bg-sidebar`、`--mcdev-bg-header`、`--mcdev-bg-surface`、`--mcdev-bg-surface-alt`、`--mcdev-bg-surface-hover`、`--mcdev-bg-surface-sunken`、`--mcdev-bg-header-image`、`--mcdev-bg-sidebar-image`
- **文字与链接**：`--mcdev-text-primary`、`--mcdev-text-secondary`、`--mcdev-text-muted`、`--mcdev-text-on-primary`、`--mcdev-text-on-secondary`、`--mcdev-header-text`、`--mcdev-header-text-muted`、`--mcdev-link`、`--mcdev-link-hover`
- **品牌强调与按钮**：`--mcdev-primary`、`--mcdev-primary-hover`、`--mcdev-primary-active`、`--mcdev-primary-soft`、`--mcdev-secondary-bg`、`--mcdev-secondary-hover`、`--mcdev-secondary-border`、`--mcdev-btn-primary-shadow`
- **导航与页签**：`--mcdev-nav-item-hover`、`--mcdev-nav-item-active-bg`、`--mcdev-nav-item-active-border`、`--mcdev-nav-item-active-text`、`--mcdev-nav-indicator`、`--mcdev-tab-bg`、`--mcdev-tab-active-bg`、`--mcdev-tab-active-text`
- **表单与表格**：`--mcdev-input-bg`、`--mcdev-input-border`、`--mcdev-input-focus-border`、`--mcdev-select-bg`、`--mcdev-table-header-bg`、`--mcdev-table-row-bg`、`--mcdev-table-row-hover-bg`、`--mcdev-table-border`
- **圆角与阴影**：`--mcdev-radius-sm`、`--mcdev-radius-md`、`--mcdev-radius-lg`、`--mcdev-card-shadow`、`--mcdev-dialog-shadow`、`--mcdev-border-subtle`、`--mcdev-border-strong`

面向开发者的首选参考模板为 **极简工业**：[industrial-slate.mcdev-theme.json](themes/industrial-slate.mcdev-theme.json)；包含自定义内联矢量背景贴图的进阶写法可参考 [spring-festival.mcdev-theme.json](themes/spring-festival.mcdev-theme.json)。

---

## 4. 安全与限制说明

- 单文件上限 **512 KB**，全部资源（如自定义纹理）需通过 `assets` 内联为 Data URI，零外链依赖。
- `extraCss` 中禁止 `@import`、`javascript:`、`expression(` 与 `behavior:`，确保离线安全无副作用。
- 相同 `id` 重复导入时会自动覆盖升级，便于本地迭代调试主题。

---

## 5. 如何导入与卸载

- **桌面端扩展**：点击浏览器右上角 MCDev 图标 → 在「选择界面风格」右侧点 **「+ 导入」**，选择你的 `.mcdev-theme.json` 文件即可立即生效；点击可卸载皮肤右侧的 **「×」** 可随时卸载（预装皮肤支持软卸载并通过 **「恢复」** 一键还原，自制外部皮肤包会被彻底物理删除）。
- **手机端油猴脚本**：点击页面顶栏主题切换按钮 → 在面板底部点 **「+ 导入主题」** 选择手机本地的 `.mcdev-theme.json` 即可导入；同样支持一键卸载与恢复预装主题。
