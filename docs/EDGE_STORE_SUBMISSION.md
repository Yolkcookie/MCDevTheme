# Microsoft Edge Add-ons 商店上架申请完整指南与表单文案

本指南涵盖 **开源协议选型说明**、**商店压缩包生成**、**Partner Center 逐页填表可直接复制的中英文文案**、**审核备注模板** 以及 **常见拒审避坑清单**。

---

## 一、开源协议为什么最终选定 GPL-3.0？

在为个人独立开源浏览器扩展选型时，核心权衡如下：

| 协议 | 宽松度 | 防闭源套壳上架 | 免责保护 | 商业/二次分发约束 | 对本项目适用性 |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **GPL-3.0** *(已选用)* | 中（强 Copyleft） | **极强**：改源码再发/上架必须开源并保留署名 | 极强 | 衍生扩展必须同样 GPL-3.0 开源 | **最推荐**：uBlock Origin、Violentmonkey、Stylus 等标杆扩展均采用，专治国内搬运党拿源码改名加广告闭源上架 |
| **MPL-2.0** | 中高（文件级 Copyleft） | 中强：仅修改过的原文件需开源，新文件可闭源 | 强 | 适合库/大型项目，对小型扩展防护略弱于 GPL-3.0 | 备选 |
| **Apache-2.0** | 高（宽松 + 专利授权） | 弱：允许拿走全部代码闭源改名上架（仅要求留 NOTICE） | 强 | 适合企业级 SDK / 框架 | 不防闭源套壳 |
| **MIT** | 极高（最宽松） | 极弱：仅需保留一段版权声明即可完全闭源商用 | 较强 | 几乎无约束 | 若不在意他人闭源套壳可选 |

**如何消除“第三方不敢做主题包”的顾虑？**  
已在 [README.md](../README.md) 与 [THEME_SDK.md](../THEME_SDK.md) 写明豁免声明：*仅扩展主体代码遵循 GPL-3.0；社区创作者按 SDK 独立编写的 `.mcdev-theme.json` 主题包归作者本人所有，不受 GPL-3.0 传染*。

---

## 二、上传前的 3 项准备工作

### 1. 生成纯净商店上传包（ZIP）
在项目根目录下依次执行：

```bash
node scripts/build-userscript.mjs
node scripts/pack-store.mjs
```

执行后会在 `dist/` 生成纯净扩展压缩包：`dist/MCDevTheme-edge-store-v1.0.0.zip`（**仅含** `manifest.json`、`icons/`、`src/`、`LICENSE`，自动排除了 `dist/` 油猴脚本、`scripts/`、`themes/`、`docs/` 等容易触发误报的文件）。

### 2. 准备 GitHub 与 Gitee 独立开源仓库
1. 正式提审前请确保 GitHub（`https://github.com/Yolkcookie/MCDevTheme`）与 Gitee（`https://gitee.com/Yolkcookie/mcdev-theme`）仓库已设为**公开（Public）**，以便商店审核员正常访问隐私政策页面：
   - GitHub 主页：`https://github.com/Yolkcookie/MCDevTheme`
   - Gitee 主页：`https://gitee.com/Yolkcookie/mcdev-theme`
   - 隐私政策直链（用于填进 Edge 商店后台）：`https://github.com/Yolkcookie/MCDevTheme/blob/main/PRIVACY.md`
2. *(可选)* 仓库公开后，若希望用户在浏览器扩展详情页看到主页链接，可在 `manifest.json` 补上一行 `"homepage_url": "https://github.com/Yolkcookie/MCDevTheme"` 后重新执行 `node scripts/pack-store.mjs`。

### 3. 准备商店图片素材（Partner Center 硬性尺寸要求）
- **商店图标（Store logo）**：`300 × 300 px` PNG（无透明底或干净透明底均可，把 `icons/icon128.png` 居中无损放大/重绘到 `300×300`，**建议别放官方文字 Logo**）。
- **功能截图（Screenshots）**：至少 `1` 张，推荐 `4~5` 张，尺寸 **`1280 × 800 px`**（或 `640 × 400 px`）PNG/JPEG，无黑边：
  1. 广场主页 — 方块世界（默认 OreUI）
  2. 广场主页 — 简约浅白 + 展开专业调色板换色
  3. 广场主页 — 贺新春（故宫海水江崖流云）
  4. 列表/收益页 — 极客暗黑或橙色警告
  5. 扩展弹窗 — 主题列表 + 本地导入主题包界面
- **宣传磁贴（Promotional tiles，可选）**：小图 `440 × 280 px`、大图 `1400 × 560 px`。

---

## 三、Edge Partner Center 完整提交流程与填表文案

登录 [Microsoft Partner Center - Microsoft Edge](https://partner.microsoft.com/dashboard/microsoftedge/overview)，点击 **Create new extension（创建新扩展）**，按左侧 4 个步骤依次填写：

---

### 步骤 1：Packages（上传扩展包）
- 上传刚才生成的 `dist/MCDevTheme-edge-store-v1.0.0.zip`。
- 系统会自动解析 `manifest.json`，核对显示：
  - 名称：`MCDevTheme - 开发者平台主题管理器`
  - 版本：`1.0.0`
  - 权限：`storage`
  - 主机匹配：`https://mcdev.webapp.163.com/*`

---

### 步骤 2：Properties（属性配置）
- **Category（分类）**：选择 **`Productivity`（效率工具）** 或 **`Developer tools`（开发者工具）**（推荐 **Developer tools**）。
- **Privacy policy URL（隐私政策网址）**：填写你开源仓库里的 `PRIVACY.md` 公网链接：  
  `https://github.com/Yolkcookie/MCDevTheme/blob/main/PRIVACY.md`
- **Website URL（官网网址）**：`https://github.com/Yolkcookie/MCDevTheme`
- **Support contact / URL（支持链接）**：`https://github.com/Yolkcookie/MCDevTheme/issues`
- **Privacy practices（隐私声明勾选）**：
  - 是否收集任何用户数据？选 **No（否）**；
  - 勾选确认「不向第三方出售数据、仅将权限用于声明的核心功能」。

---

### 步骤 3：Store listings（商店列表信息 — 建议至少填「中文(简体)」和「English」）

#### 3.1 中文（简体 `zh-CN`）— 设为默认语言或次语言

- **Extension name（扩展名，同步 manifest）**：
  ```text
  MCDevTheme - 开发者平台主题管理器
  ```
- **Short description（简短描述，≤ 132 字符）**：
  ```text
  为开发者内容管理平台提供多套精致界面风格、专业自由调色板与本地主题包导入功能，零联网纯本地美化。
  ```
- **Description（详细描述，可直接复制）**：
  ```text
  MCDevTheme 是一款专为开发者内容管理平台（mcdev.webapp.163.com）打造的开源多主题界面美化管理器，首帧零闪烁，让日常作品上架、数据分析与收益查看更加清晰舒适。

  【核心功能】
  1. 内置原皮 + 8 套精品皮肤（除原皮外全部支持软卸载与一键恢复）：
     • 方块世界（默认）：高还原像素立体视觉、立体按键与离散像素加载指示器
     • 简约浅白：现代大圆角浅色卡片风格，内置自由调色板随时换色
     • 极客暗黑：参考 VS Code Dark Modern 的中性炭黑护眼配色，内置自由调色板
     • 居家木纹：手绘卡通横向木纹侧栏搭配暖奶油画布
     • 极简工业：硬朗零圆角纯色块工业风（同时作为开发者主题包标准范例）
     • 奶油曲奇：治愈系花边曲奇无缝顶栏与温润烤金按键
     • 橙色警告：极夜黑橙高对比醒目配色
     • 贺新春：朱红鎏金海水江崖流云与暖宣画布

  2. 自研 HSV + RGB 专业自由调色板：
     支持 2D 选色画布、色相条、明度条及 R/G/B/V 精确数值调节，简约浅白与极客暗黑全站实时换色。

  3. 开放本地主题包导入（Theme Pack SDK v1）：
     支持直接导入本地 .mcdev-theme.json 样式包，热切换生效，禁止外部脚本与远程链接，安全可控。

  4. 极简权限与绝对隐私：
     仅申请 storage 单一本地存储权限，仅作用于 mcdev.webapp.163.com，零外部网络请求、零广告、零数据采集。

  【免责声明】
  本扩展为独立第三方开源美化工具，与 Mojang AB、Microsoft Corporation 及网易公司无任何官方关联。
  ```
- **Search terms（搜索关键词，最多 7 个）**：
  ```text
  MCDevTheme, 开发者平台, 主题, 皮肤, 暗黑模式, 样式美化, 主题管理器
  ```

#### 3.2 English (`en-US`) — 建议一并填写，方便海外审核员快速理解

- **Short description**：
  ```text
  Local-only theme manager for mcdev.webapp.163.com with 8 built-in skins, HSV/RGB color picker, and local JSON theme pack import.
  ```
- **Description**：
  ```text
  MCDevTheme is a lightweight, open-source UI theme manager designed exclusively for the developer portal at mcdev.webapp.163.com.

  Key Features:
  - 8 Built-in Removable Themes + Native Mode: Block World (voxel style), Minimal Light, Geek Dark (VS Code inspired neutral dark), Cozy Wood, Minimal Industrial, Butter Cookie, Amber Warning, and Spring Festival.
  - Built-in HSV + RGB Color Picker: Real-time accent color customization for Minimal Light and Geek Dark themes.
  - Local JSON Theme Pack Support (Theme Pack SDK v1): Import local .mcdev-theme.json theme files containing only safe CSS tokens and inline data URIs (no scripts or external URLs allowed).
  - Zero Flicker & Full-Page Polish: Applies cached theme tokens at document_start and polishes dashboards, tables, forms, modals, and loading skeletons.
  - Privacy First: Uses only the "storage" permission, runs solely on mcdev.webapp.163.com, makes zero external network requests, and collects no user data.

  Disclaimer: This is an independent third-party open-source styling tool and is not affiliated with, endorsed by, or sponsored by Mojang AB, Microsoft Corporation, or NetEase.
  ```

---

### 步骤 4：Availability & Notes for certification（发布范围与审核备注 — 非常关键！）

- **Visibility（可见性）**：选择 **`Public`（公开）**。
- **Markets（发布地区）**：全部市场或按需选择（默认全选即可）。
- **Notes for certification（给审核员的测试备注，直接复制下方英文，极大幅提升一次过审率！）**：

```text
Hello Reviewer,

Thank you for reviewing MCDevTheme. Please note the following details for verification:

1. Purpose & Target Site:
   This extension is a purely local CSS styling and theme manager exclusively for https://mcdev.webapp.163.com/* (a Chinese developer content management portal). It does not modify any other website.

2. Login Requirement Note:
   The target portal (https://mcdev.webapp.163.com/) requires a registered NetEase developer account to access inner dashboard pages. However:
   - You can click the extension toolbar icon on any tab to inspect the full Popup UI (theme switcher, built-in soft-uninstall & restore, HSV/RGB color picker for "简约浅白" and "极客暗黑", and local JSON pack import).
   - Opening https://mcdev.webapp.163.com/#/login/ directly will also demonstrate the styled login container and theme variables applied via content scripts.

3. Permission Justification:
   - "storage": Used strictly to store local UI preferences (selected theme ID, custom accent hex color, soft-uninstalled built-in theme IDs, and user-imported local JSON theme packs) in chrome.storage.local.
   - No remote code execution, no external network requests (0 fetch/XHR), and no user data collection.

4. Local JSON Theme Pack Safety:
   The "+ 导入" (Import) button only parses local .json files containing CSS custom properties and static CSS rules. Our validator (src/shared/themes.js) strictly blocks scripts, @import, javascript:, expression(), and any external http(s):// URLs.

5. Trademark & Affiliation Disclaimer:
   This is an independent open-source third-party tool (GPL-3.0) with no official affiliation with Mojang AB, Microsoft Corporation, or NetEase.

Thank you!
```

---

## 四、提审后时间与注意事项

1. **审核周期**：Edge Add-ons 首次提交通常需要 **3 ~ 7 个工作日**，后续小版本更新一般 **1 ~ 3 个工作日**。
2. **如果收到退回邮件**：Partner Center 会给出具体条款编号（如 `1.1.4` 命名、`1.2` 隐私政策等），针对邮件点名项调整后重新打包上传 `dist/MCDevTheme-edge-store-vX.Y.Z.zip` 即可，不会影响开发者账号信誉。
3. **后续发版**：桌面商店版用户会自动收到 Edge 推送的新版；只需要每次更新 `manifest.json` 里的 `version` 并运行 `node scripts/pack-store.mjs` 上传新 ZIP 即可。
