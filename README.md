# MCDevTheme - 开发者平台主题管理器

<p align="center">
  <strong>为开发者内容管理平台（<code>mcdev.webapp.163.com</code>）打造的轻量、多风格、可扩展界面主题管理器</strong>
</p>

<p align="center">
  <img alt="Version" src="https://img.shields.io/badge/version-1.0.3-2f76c7?style=flat-square">
  <img alt="Manifest" src="https://img.shields.io/badge/Manifest-V3-3c8527?style=flat-square">
  <img alt="Platform" src="https://img.shields.io/badge/Edge%20%7C%20Chrome%20%7C%20Userscript-supported-0078d4?style=flat-square">
  <img alt="License" src="https://img.shields.io/badge/License-MCDevTheme--NC--SA--1.0-c62828?style=flat-square">
</p>

> **免责与非官方声明**：本项目为独立第三方网页美化工具，仅在本地浏览器中重绘页面视觉样式，**与 Mojang AB、Microsoft Corporation 及网易公司（NetEase）无任何官方从属、授权或合作关系**。所有提及的平台与产品商标归其各自权利人所有。

---

## 核心特性

- **首帧零闪烁**：`document_start` 阶段同步应用本地缓存的主题样式，页面刷新不闪原生黑底。
- **内置原皮 + 8 套精品风格**：除「原皮」外，全部 8 套皮肤均支持在面板中自由**软卸载**与**一键恢复**；桌面弹窗与页面顶栏切换器实时双向同步。
- **专业级自研自由调色板**：内置 HSV 2D 画布、色相条、明度条与 R/G/B/V 精准数值输入，支持「简约浅白」与「极客暗黑」全站实时换色（含链接、按钮、图标、趋势箭头全联动）。
- **开放主题包 SDK（Theme Pack SDK v1）**：支持编写纯 JSON（`.mcdev-theme.json`）自制皮肤一键导入、热切换与卸载；提供零外部依赖的「极简工业」范例包与完整文档 [THEME_SDK.md](THEME_SDK.md)。
- **全站页面深度精修**：覆盖广场、上架与资源管理（含加载骨架屏与像素旋转指示器）、玩家反馈、数据分析、收益管理与结算、作品榜单、账号管理全子页、推广券、作品活动、推广位日历、周末秒杀、批量赠送、系统消息弹窗及移动端 `390px` 响应式适配。
- **运行时隐私防护遮罩**：支持「隐藏收益数据」「隐藏组件信息」「隐藏敏感资料」三档独立开关与一键全开，自动采样所在背景提亮生成不可逆纯色块，适配截图、录屏与直播演示。
- **极简权限与绝对隐私**：扩展仅申请 `storage` 单一权限，仅匹配 `https://mcdev.webapp.163.com/*`，**零外部联网、零数据收集、零广告埋点**，详见 [PRIVACY.md](PRIVACY.md)。

---

## 内置主题一览（默认：方块世界）

| 排序 | 名称 | ID | 风格定位 | 特色能力 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **原皮** | `original` | 平台原生界面 | 一键切回原版零注入（不可卸载） |
| 2 | **方块世界** *(默认)* | `oreui` | 像素体素立体风 | 浅石顶栏、凹凸斜切侧栏、整体变暗悬停按键、8 帧离散像素加载环 |
| 3 | **简约浅白** | `snow` | 现代轻盈大圆角浅色 | 默认清透淡蓝，支持**专业自由调色板**实时换色 |
| 4 | **极客暗黑** | `cool-dark` | VS Code Dark Modern 中性炭黑 | `#252526` 零偏蓝护眼层级，默认科技蓝，支持**专业自由调色板**实时换色 |
| 5 | **居家木纹** | `warm-wood` | 慵懒卡通木质家居 | 横向卡通木纹侧栏、简约凹槽选定与暖奶油画布 |
| 6 | **极简工业** | `industrial-slate` | 零圆角纯色块工业风 | **开发者官方范例包**（`themes/industrial-slate.mcdev-theme.json`），最适合学习改写 |
| 7 | **奶油曲奇** | `yolk-cookie` | 治愈系烘焙甜品风 | 复古蓝纸标与花边饼干无缝顶栏/侧栏，配温润烤金按键 |
| 8 | **橙色警告** | `amber-cinema` | 极夜黑橙高对比工业风 | 纯黑顶栏、`#1B1B1B` 深炭卡片与醒目琥珀橙 `#FF9000` 标题数值高亮 |
| 9 | **贺新春** | `spring-festival` | 故宫海水江崖流云红金风 | 宫墙朱红配无缝鎏金扇鳞波浪与飘逸长尾流云、雅致暖宣画布 |

---

## 安装方式

### 方式一：Microsoft Edge 扩展商店（推荐桌面端）
- 前往 Microsoft Edge Add-ons 商店搜索 **「MCDevTheme - 开发者平台主题管理器」** 一键安装（自动后台静默更新）。
- *(上架审核通过后在此补充商店直链)*

### 方式二：桌面端开发者模式手动安装（Edge / Chrome）
1. 下载本仓库源码或 Releases 中的扩展压缩包并解压。
2. 打开 `edge://extensions/`（Chrome 为 `chrome://extensions/`），开启 **开发人员模式**。
3. 点击 **加载解压缩的扩展**，选择扩展目录即可生效。
4. 打开或刷新 `https://mcdev.webapp.163.com/` 即可通过顶栏或工具栏图标切换主题。

### 方式三：全平台用户脚本（Android Edge / iOS Safari / 各类手机浏览器）
单文件脚本位于 `dist/mcdev-theme.user.js`（已内联全部样式与静态 SVG 资源，自动检测桌面扩展防冲突）：
- **Edge Android**：在扩展中心安装 **Tampermonkey** 或 **Violentmonkey**，从以下任一直链导入（国内推荐 Gitee）：
  - Gitee：`https://gitee.com/Yolkcookie/mcdev-theme/raw/main/dist/mcdev-theme.user.js`
  - GitHub：`https://raw.githubusercontent.com/Yolkcookie/MCDevTheme/main/dist/mcdev-theme.user.js`
- **iOS Safari**：安装 **Stay** 或 **Userscripts**，导入上述链接或本地 `dist/mcdev-theme.user.js`。
- **Via / X浏览器 / 狐猴浏览器**：直接导入 `dist/mcdev-theme.user.js` 即可。

---

## 自制主题包（Theme Pack SDK v1）

无需修改扩展代码，只需创建一个 `.mcdev-theme.json` 文件即可定制专属皮肤：
1. 阅读完整规范：[THEME_SDK.md](THEME_SDK.md)
2. 复制标准示例改写：[themes/industrial-slate.mcdev-theme.json](themes/industrial-slate.mcdev-theme.json)
3. 在扩展弹窗或网页顶栏切换面板点击 **「+ 导入」** 即可校验并实时生效。

---

## 本地开发与打包命令

需要 Node.js 18+：

```bash
# 1. 同步 themes/*.mcdev-theme.json 到 src/shared/builtin-packs.js 并重新构建单文件油猴脚本
node scripts/build-userscript.mjs

# 2. 生成专供 Edge Add-ons / Chrome Web Store 上传的纯净扩展 ZIP 包（仅含 manifest.json / icons / src / LICENSE）
node scripts/pack-store.mjs
```

---

## 目录结构

```text
MCDevTheme/
├── manifest.json                 # Manifest V3 扩展清单
├── LICENSE                       # MCDevTheme-NC-SA-1.0 源码可见非商用同协议共享许可证
├── PRIVACY.md                    # 隐私政策（中英双语）
├── THEME_SDK.md                  # 开放主题包 SDK v1 规范
├── icons/                        # 16 / 32 / 48 / 128 扩展图标
├── src/
│   ├── shared/                   # 核心主题引擎、预装包数据、自研 HSV+RGB 调色板
│   ├── content/                  # 首帧注入与页面顶栏切换器
│   ├── popup/                    # 浏览器工具栏弹窗界面
│   ├── styles/                   # 令牌、全局框架、组件、业务页面与切换器样式
│   └── assets/                   # 本地静态 SVG 纹理资源
├── themes/                       # 预装主题包 JSON 源码（供修改与 SDK 参考）
├── scripts/                      # 油猴构建脚本与商店纯净包打包脚本
├── dist/                         # 构建产物（mcdev-theme.user.js 及商店 ZIP 包）
└── docs/                         # 商店上架申请流程与文档
```

---

## 许可协议（License）

- **扩展主体源码**采用 **[MCDevTheme-NC-SA-1.0（源码可见非商用同协议共享许可证 1.0）](LICENSE)** 发布：
  - ✅ **人人免费使用**：欢迎任何个人、团队、工作室或企业开发者在自己的浏览器中**完全免费安装与日常使用**本扩展（含隐私遮罩下的截图、录屏与直播演示）；
  - ✅ **个人与工作室可自由修改自用**：允许个人或工作室自行修改并在**同一工作室/团队内部成员之间**免费部署使用，内部自用无须对外公开修改版源码；
  - ✅ **非商用对外分发**：允许非商用对外公开二改版本，但对外分发修改版时必须**保留原作者署名、公开完整未混淆源码、继续沿用本协议**，且**更换显著不同的项目名称与辨识标识**，不得冒充官方版本；
  - ❌ **严禁商业贩卖与募集打赏**：未经作者书面授权，严禁对本扩展及其修改版进行任何形式的售卖、变相收费、电商/发卡/付费群/拉新网盘分发、植入广告引流、套壳上架、对外有偿捆绑，亦**严禁以本软件或修改版名义募集任何形式的赞赏、打赏或捐赠**；
  - 本软件按「现状（AS IS）」提供，不附带任何明示或暗示的担保。
- **独立主题包完全豁免**：依据 [THEME_SDK.md](THEME_SDK.md) 编写或参考改写随附 `.mcdev-theme.json` 示例制作的独立主题包，只要不包含扩展主体程序代码，创作者可完全自由地使用、修改、公开、分享或按任意许可协议处置（包括自行决定是否商用），**不受本扩展主体非商用及同协议共享条款的限制**。

---

## 反馈与致谢

- 发现页面样式遗漏、平台改版适配问题或有新风格创意，欢迎提交 **Issue** 或 **Pull Request**！
- 如果这个小工具让你的日常开发上架更舒心，欢迎点一颗 **Star** 支持！
