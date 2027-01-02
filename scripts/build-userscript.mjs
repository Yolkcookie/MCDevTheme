/* 自动同步内置可卸载主题包（src/shared/builtin-packs.js）并构建单文件全平台用户脚本。 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'manifest.json'), 'utf8'));

/* 1. 从 themes/*.mcdev-theme.json 按固定排序读取全部官方预装可软卸载主题包并生成 src/shared/builtin-packs.js */
const builtinPackFiles = [
  'themes/warm-wood.mcdev-theme.json',
  'themes/industrial-slate.mcdev-theme.json',
  'themes/yolk-cookie.mcdev-theme.json',
  'themes/amber-cinema.mcdev-theme.json',
  'themes/spring-festival.mcdev-theme.json',
];
const builtinPacks = builtinPackFiles.map((rel) =>
  JSON.parse(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'))
);

const builtinPacksModule = `/* 由 scripts/build-userscript.mjs 根据 themes/*.mcdev-theme.json 自动生成，请勿手工修改。 */
(function initMcDevBuiltinPacks(globalScope) {
  'use strict';
  globalScope.MCDEV_BUILTIN_PACKS = ${JSON.stringify(builtinPacks, null, 2)};
})(globalThis);
`;
fs.writeFileSync(path.join(ROOT_DIR, 'src/shared/builtin-packs.js'), builtinPacksModule, 'utf8');

/* 2. 合并全量样式、卡通木纹 SVG、图标与单一来源的 themes.js 核心 SDK */
const cssFiles = [
  'src/styles/tokens.css',
  'src/styles/base.css',
  'src/styles/components.css',
  'src/styles/pages.css',
  'src/styles/switcher.css',
  'src/styles/privacy.css',
];

const combinedCss = cssFiles
  .map((rel) => {
    const content = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8').replace(/\r\n/g, '\n');
    return `/* === ${rel} === */\n${content}`;
  })
  .join('\n\n');

const woodSvgRaw = fs.readFileSync(path.join(ROOT_DIR, 'src/assets/wood-cartoon-h.svg'), 'utf8');
const woodSvgDataUri = `data:image/svg+xml;base64,${Buffer.from(woodSvgRaw, 'utf8').toString('base64')}`;

const iconPngRaw = fs.readFileSync(path.join(ROOT_DIR, 'icons/icon48.png'));
const iconDataUri = `data:image/png;base64,${iconPngRaw.toString('base64')}`;

/* 将 themes.js 与 color-picker.js 包装进 localScope，使油猴脚本 100% 复用扩展核心 SDK 与自研调色板 */
const themesSrc = fs
  .readFileSync(path.join(ROOT_DIR, 'src/shared/themes.js'), 'utf8')
  .replace(/\r\n/g, '\n')
  .replace(/\}\)\(globalThis\);\s*$/, '})(localScope);');

const colorPickerSrc = fs
  .readFileSync(path.join(ROOT_DIR, 'src/shared/color-picker.js'), 'utf8')
  .replace(/\r\n/g, '\n')
  .replace(/\}\)\(globalThis\);\s*$/, '})(localScope);');

const privacySrc = fs
  .readFileSync(path.join(ROOT_DIR, 'src/shared/privacy.js'), 'utf8')
  .replace(/\r\n/g, '\n')
  .replace(/\}\)\(globalThis\);\s*$/, '})(localScope);');

const RAW_BASE = 'https://gitee.com/Yolkcookie/mcdev-theme/raw/main/dist/mcdev-theme.user.js';

const output = `// ==UserScript==
// @name         ${manifest.name}
// @namespace    https://github.com/Yolkcookie/MCDevTheme
// @version      ${manifest.version}
// @description  ${manifest.description}
// @author       Yolkcookie
// @license      MCDevTheme-NC-SA-1.0
// @match        https://mcdev.webapp.163.com/*
// @icon         ${iconDataUri}
// @homepageURL  https://github.com/Yolkcookie/MCDevTheme
// @downloadURL  ${RAW_BASE}
// @updateURL    ${RAW_BASE}
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

/*
 * Copyright (c) 2026 Yolkcookie
 * License: MCDevTheme-NC-SA-1.0 (https://github.com/Yolkcookie/MCDevTheme/blob/main/LICENSE)
 * 人人免费使用，允许个人及工作室内部修改自用；严禁任何商业贩卖、变相收费、广告拉新引流及募集打赏；
 * 对外分发修改版本须保留署名、公开完整未混淆源码、继续沿用本协议并更换显著不同的项目名称与辨识标识。
 * 由 scripts/build-userscript.mjs 根据扩展源码自动生成，请勿手工修改本文件。
 */
(function initMcDevThemeUserScript() {
  'use strict';

  /* 若浏览器扩展版已接管当前页面，则避免重复注入样式与顶栏控件。 */
  if (globalThis.MCDEV_OREUI || globalThis.__MCDEV_THEME_USERSCRIPT_LOADED__) return;
  globalThis.__MCDEV_THEME_USERSCRIPT_LOADED__ = true;

  const STYLE_ID = 'mcdev-theme-userscript-style';
  const SWITCHER_ID = 'mcdev-oreui-switcher';
  const WOOD_TEX_URI = ${JSON.stringify(woodSvgDataUri)};
  const ALL_CSS = ${JSON.stringify(combinedCss)};

  /* 在局部沙箱对象上初始化与桌面扩展完全一致的 Theme Pack SDK、自研调色板与隐私防护引擎 */
  const localScope = {
    MCDEV_BUILTIN_PACKS: ${JSON.stringify(builtinPacks)}
  };
  ${themesSrc}
  ${colorPickerSrc}
  ${privacySrc}

  const core = localScope.MCDEV_OREUI;
  const pickerLib = localScope.MCDEV_COLOR_PICKER;
  const privacyLib = localScope.MCDEV_PRIVACY;
  const PRIVACY_ITEMS = [
    { key: 'hideIncome', label: '隐藏收益数据', title: '纯色块遮盖首页收益、下载及收益/数据分析指标' },
    { key: 'hideComponent', label: '隐藏组件信息', title: '纯色块遮盖组件名称、组件 ID 与模组码等标识' },
    { key: 'hideSensitive', label: '隐藏敏感资料', title: '纯色块遮盖开发者头像、个人姓名、总收益、银行卡号等敏感资料' }
  ];
  let noticeTimer = null;
  let pendingUninstallId = null;
  let expandedDescId = null;
  let lastWriteTs = 0;
  let isCustomPickerOpen = false;
  let pickerInstance = null;

  /* 统一信封存储：用 JSON 字符串双写 localStorage 与 GM_setValue，按单调时间戳取最新值，彻底根治手机端异步落盘滞后导致的卸载反弹。 */
  function parseEnvelope(raw) {
    if (raw == null) return null;
    let obj = raw;
    if (typeof obj === 'string') {
      try {
        obj = JSON.parse(obj);
      } catch (_) {
        return null;
      }
    }
    if (!obj || typeof obj !== 'object') return null;
    if (obj.__mcdevEnv === 1 && typeof obj.updatedAt === 'number' && 'data' in obj) {
      return { updatedAt: obj.updatedAt, data: obj.data, isEnvelope: true };
    }
    return { updatedAt: 0, data: obj, isEnvelope: false };
  }

  function readVersionedStore(gmKey, lsKey) {
    let gmEnv = null;
    let lsEnv = null;
    try {
      if (typeof GM_getValue === 'function') {
        gmEnv = parseEnvelope(GM_getValue(gmKey, null));
      }
    } catch (_) {}
    try {
      lsEnv = parseEnvelope(localStorage.getItem(lsKey));
    } catch (_) {}

    if (!gmEnv && !lsEnv) return null;
    let chosen = gmEnv || lsEnv;
    if (gmEnv && lsEnv) {
      if (lsEnv.updatedAt > gmEnv.updatedAt) chosen = lsEnv;
      else if (gmEnv.updatedAt > lsEnv.updatedAt) chosen = gmEnv;
      else if (lsEnv.isEnvelope && !gmEnv.isEnvelope) chosen = lsEnv;
    }

    if (chosen.updatedAt > lastWriteTs) lastWriteTs = chosen.updatedAt;
    const serialized = JSON.stringify({ __mcdevEnv: 1, updatedAt: chosen.updatedAt || Date.now(), data: chosen.data });
    if (!lsEnv || lsEnv.updatedAt < chosen.updatedAt || !lsEnv.isEnvelope) {
      try { localStorage.setItem(lsKey, serialized); } catch (_) {}
    }
    if (!gmEnv || gmEnv.updatedAt < chosen.updatedAt || !gmEnv.isEnvelope) {
      try { if (typeof GM_setValue === 'function') GM_setValue(gmKey, serialized); } catch (_) {}
    }
    return chosen.data;
  }

  function writeVersionedStore(gmKey, lsKey, data) {
    const now = Date.now();
    lastWriteTs = now > lastWriteTs ? now : lastWriteTs + 1;
    const serialized = JSON.stringify({ __mcdevEnv: 1, updatedAt: lastWriteTs, data });
    try { localStorage.setItem(lsKey, serialized); } catch (_) {}
    try {
      if (typeof GM_setValue === 'function') GM_setValue(gmKey, serialized);
    } catch (_) {}
  }

  function readStoredPacks() {
    const raw = readVersionedStore(core.PACKS_STORAGE_KEY, core.PACKS_CACHE_KEY);
    return core.setInstalledPacks(Array.isArray(raw) ? raw : []);
  }

  function writeStoredPacks(packs) {
    const clean = core.setInstalledPacks(packs);
    writeVersionedStore(core.PACKS_STORAGE_KEY, core.PACKS_CACHE_KEY, clean);
    return clean;
  }

  function readStoredSettings() {
    const raw = readVersionedStore(core.STORAGE_KEY, core.LOCAL_CACHE_KEY);
    return core.normalizeSettings(raw && typeof raw === 'object' ? raw : null);
  }

  function writeStoredSettings(settings) {
    writeVersionedStore(core.STORAGE_KEY, core.LOCAL_CACHE_KEY, settings);
  }

  function injectStyleSheet() {
    if (!document.getElementById(STYLE_ID)) {
      const styleEl = document.createElement('style');
      styleEl.id = STYLE_ID;
      styleEl.textContent = ALL_CSS;
      const target = document.head || document.documentElement;
      if (target) target.appendChild(styleEl);
    }
    if (document.documentElement && document.documentElement.dataset.mcdevWoodAssetsReady !== '1') {
      document.documentElement.style.setProperty('--mcdev-wood-cartoon-tex', \`url("\${WOOD_TEX_URI}")\`);
      document.documentElement.dataset.mcdevWoodAssetsReady = '1';
    }
  }

  /* 首帧立即注入基础样式、预装/自制主题包并应用主题，避免闪烁。 */
  readStoredPacks();
  let currentSettings = readStoredSettings();
  injectStyleSheet();
  core.applyThemeToRoot(document.documentElement, currentSettings);

  function showPanelNotice(root, message, isError) {
    const notice = root && root.querySelector('.mcdev-sw-notice');
    if (!notice) return;
    notice.textContent = message;
    notice.className = 'mcdev-sw-notice is-visible' + (isError ? ' is-error' : '');
    if (noticeTimer) clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove('is-visible'), 3200);
  }

  function handleImportPackFile(root, file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const pack = core.validateAndNormalizePack(parsed);
        const nextPacks = core.getInstalledPacks().filter((p) => p.id !== pack.id);
        nextPacks.push(pack);
        writeStoredPacks(nextPacks);
        const nextUninstalled = (currentSettings.uninstalledBuiltinIds || []).filter((id) => id !== pack.id);
        persistSettings({ enabled: true, theme: pack.id, uninstalledBuiltinIds: nextUninstalled });
        showPanelNotice(root, '已安装并切换：' + pack.name, false);
      } catch (err) {
        showPanelNotice(root, '导入失败：' + (err && err.message ? err.message : 'JSON 格式无效'), true);
      }
    };
    reader.onerror = () => showPanelNotice(root, '读取主题文件失败', true);
    reader.readAsText(file, 'utf-8');
  }

  function openUninstallConfirm(root, themeId) {
    const { map } = core.getActiveThemeRegistry(currentSettings);
    const meta = map[themeId];
    if (!meta || !meta.removable) return;
    pendingUninstallId = themeId;
    const box = root && root.querySelector('.mcdev-sw-confirm');
    const textEl = root && root.querySelector('.mcdev-sw-confirm-text');
    if (!box || !textEl) return;
    const sub = core.REMOVABLE_BUILTIN_IDS.includes(themeId)
      ? '卸载后可随时点击“恢复预装”找回'
      : '卸载后需重新导入主题文件';
    textEl.textContent = '确认卸载「' + meta.name + '」吗？';
    const subEl = document.createElement('span');
    subEl.className = 'mcdev-sw-confirm-sub';
    subEl.textContent = sub;
    textEl.appendChild(subEl);
    box.classList.add('is-open');
  }

  function closeUninstallConfirm(root) {
    pendingUninstallId = null;
    const box = root && root.querySelector('.mcdev-sw-confirm');
    if (box) box.classList.remove('is-open');
  }

  function handleUninstallTheme(root, themeId) {
    const { map } = core.getActiveThemeRegistry(currentSettings);
    const meta = map[themeId];
    if (!meta || !meta.removable) return;
    writeStoredPacks(core.getInstalledPacks().filter((p) => p.id !== themeId));
    const nextUninstalled = new Set(currentSettings.uninstalledBuiltinIds || []);
    if (core.REMOVABLE_BUILTIN_IDS.includes(themeId)) nextUninstalled.add(themeId);
    const patch = { uninstalledBuiltinIds: [...nextUninstalled] };
    if (expandedDescId === themeId) expandedDescId = null;
    if (currentSettings.theme === themeId) {
      patch.theme = core.DEFAULT_SETTINGS.theme;
      patch.enabled = true;
    }
    persistSettings(patch);
    showPanelNotice(root, '已卸载主题：' + meta.name, false);
  }

  function getActiveThemeMeta(settings) {
    const { map } = core.getActiveThemeRegistry(settings);
    if (!settings.enabled || settings.theme === 'original') return map.original;
    return map[settings.theme] || map.oreui || map.original;
  }

  function getTriggerLabel(settings) {
    const meta = getActiveThemeMeta(settings);
    return meta ? meta.shortName : '方块世界';
  }

  /* 与扩展 Popup 完全同款的程序动态迷你界面缩略图生成器 */
  function buildMiniPreview(preview, accentHex, isTrigger) {
    const box = document.createElement('span');
    box.className = 'mcdev-sw-mini' + (isTrigger ? ' is-trigger' : '');

    const head = document.createElement('span');
    head.className = 'mp-head';
    head.style.backgroundColor = preview.header;

    const side = document.createElement('span');
    side.className = 'mp-side';
    side.style.backgroundColor = preview.sidebar;

    const main = document.createElement('span');
    main.className = 'mp-main';
    main.style.backgroundColor = preview.canvas;

    const card = document.createElement('span');
    card.className = 'mp-card';
    card.style.backgroundColor = preview.surface || preview.card;

    const btn = document.createElement('span');
    btn.className = 'mp-btn';
    btn.style.backgroundColor = accentHex || preview.accent;

    card.appendChild(btn);
    main.appendChild(card);
    box.appendChild(head);
    box.appendChild(side);
    box.appendChild(main);
    return box;
  }

  function updateTriggerPreview(root, settings) {
    const slot = root && root.querySelector('.mcdev-sw-trigger-icon');
    if (!slot) return;
    const meta = getActiveThemeMeta(settings);
    if (!meta || !meta.preview) return;
    const accentHex = core.getThemeAccent(settings, meta.id);
    slot.textContent = '';
    slot.appendChild(buildMiniPreview(meta.preview, accentHex, true));
  }

  function buildOptionRow(meta, active) {
    const isDescOpen = expandedDescId === meta.id;
    const item = document.createElement('div');
    item.className = 'mcdev-sw-item' + (isDescOpen ? ' is-desc-open' : '');

    const row = document.createElement('div');
    row.className = 'mcdev-sw-option-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mcdev-sw-option' + (active ? ' is-active' : '');
    btn.dataset.themeId = meta.id;

    const left = document.createElement('span');
    left.className = 'mcdev-sw-option-left';

    const accentColor = core.getThemeAccent(currentSettings, meta.id);
    const mini = buildMiniPreview(meta.preview, accentColor, false);

    const text = document.createElement('span');
    text.textContent = meta.name;

    left.appendChild(mini);
    left.appendChild(text);
    btn.appendChild(left);
    row.appendChild(btn);

    if (meta.removable) {
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'mcdev-sw-remove';
      del.dataset.removeThemeId = meta.id;
      del.title = '卸载「' + meta.name + '」';
      del.textContent = '×';
      row.appendChild(del);
    }

    const descBtn = document.createElement('button');
    descBtn.type = 'button';
    descBtn.className = 'mcdev-sw-desc-toggle' + (isDescOpen ? ' is-open' : '');
    descBtn.dataset.descThemeId = meta.id;
    descBtn.title = isDescOpen ? '收起主题描述' : '查看主题描述';
    descBtn.setAttribute('aria-expanded', isDescOpen ? 'true' : 'false');
    descBtn.textContent = '▾';
    row.appendChild(descBtn);

    item.appendChild(row);

    const descPanel = document.createElement('div');
    descPanel.className = 'mcdev-sw-desc-panel';
    const descText = document.createElement('div');
    descText.textContent = meta.description || '用户导入的自定义主题包。';
    descPanel.appendChild(descText);

    const metaParts = [];
    if (meta.version) metaParts.push('v' + meta.version);
    if (meta.author) metaParts.push(meta.author);
    if (metaParts.length > 0) {
      const metaEl = document.createElement('div');
      metaEl.className = 'mcdev-sw-desc-meta';
      metaEl.textContent = metaParts.join(' · ');
      descPanel.appendChild(metaEl);
    }
    item.appendChild(descPanel);

    return item;
  }

  function ensurePanelPicker(root, initialHex) {
    if (!pickerLib || !root) return;
    const slot = root.querySelector('.mcdev-sw-picker-slot');
    if (!slot) return;
    if (!pickerInstance) {
      pickerInstance = pickerLib.createColorPicker({
        initialHex,
        onChange(hex) {
          const tid = currentSettings.theme;
          const { map } = core.getActiveThemeRegistry(currentSettings);
          if (map[tid]?.customizable) {
            persistSettings({ customColors: { [tid]: hex } });
          }
        }
      });
      slot.textContent = '';
      slot.appendChild(pickerInstance.el);
    } else {
      pickerInstance.setHex(initialHex);
    }
  }

  function renderAccentSection(root) {
    const box = root.querySelector('.mcdev-sw-accent');
    const panel = root.querySelector('.mcdev-sw-panel');
    if (!box) return;
    const activeTheme = currentSettings.enabled ? currentSettings.theme : 'original';
    const { map } = core.getActiveThemeRegistry(currentSettings);
    const meta = map[activeTheme];
    const showAccent = !!(meta && meta.customizable);
    box.classList.toggle('is-visible', showAccent);
    if (!showAccent) {
      isCustomPickerOpen = false;
      const slot = box.querySelector('.mcdev-sw-picker-slot');
      if (slot) slot.classList.remove('is-open');
      if (panel) panel.classList.remove('is-picker-open');
      return;
    }

    const currentHex = currentSettings.customColors[activeTheme];
    const defaultHex = core.DEFAULT_CUSTOM_COLORS[activeTheme];
    const resetBtn = box.querySelector('.mcdev-sw-accent-reset');
    if (resetBtn) resetBtn.classList.toggle('is-default', currentHex === defaultHex);

    const row = box.querySelector('.mcdev-sw-accent-row');
    if (!row) return;
    row.textContent = '';

    const pickerBtn = document.createElement('button');
    pickerBtn.type = 'button';
    pickerBtn.className = 'mcdev-sw-color-picker' + (isCustomPickerOpen ? ' is-open' : '');
    pickerBtn.title = isCustomPickerOpen ? '收起调色板' : '打开自定义调色板';

    const left = document.createElement('span');
    left.className = 'mcdev-sw-color-picker-left';
    const swatch = document.createElement('span');
    swatch.className = 'mcdev-sw-color-swatch';
    swatch.style.backgroundColor = currentHex;
    const hexLabel = document.createElement('span');
    hexLabel.className = 'mcdev-sw-color-hex';
    hexLabel.textContent = currentHex.toUpperCase();
    left.appendChild(swatch);
    left.appendChild(hexLabel);

    const caret = document.createElement('span');
    caret.className = 'mcdev-sw-color-caret';
    caret.textContent = isCustomPickerOpen ? '收起 ▴' : '调色板 ▾';

    pickerBtn.appendChild(left);
    pickerBtn.appendChild(caret);
    row.appendChild(pickerBtn);

    const slot = box.querySelector('.mcdev-sw-picker-slot');
    if (slot) {
      slot.classList.toggle('is-open', isCustomPickerOpen);
      if (isCustomPickerOpen) ensurePanelPicker(root, currentHex);
    }
    if (panel) panel.classList.toggle('is-picker-open', isCustomPickerOpen);
  }

  function renderSwitcherContent(root) {
    updateTriggerPreview(root, currentSettings);
    const triggerLabel = root.querySelector('.mcdev-sw-label');
    if (triggerLabel) triggerLabel.textContent = getTriggerLabel(currentSettings);

    const enableCheckbox = root.querySelector('.mcdev-sw-enable-input');
    if (enableCheckbox) enableCheckbox.checked = currentSettings.enabled;

    const listEl = root.querySelector('.mcdev-sw-list');
    if (!listEl) return;
    listEl.textContent = '';

    const { map, order } = core.getActiveThemeRegistry(currentSettings);
    for (const id of order) {
      const meta = map[id];
      const isActive = (!currentSettings.enabled && id === 'original')
        || (currentSettings.enabled && currentSettings.theme === id);
      listEl.appendChild(buildOptionRow(meta, isActive));
    }

    const restoreBtn = root.querySelector('.mcdev-sw-restore');
    if (restoreBtn) {
      restoreBtn.classList.toggle('is-visible', (currentSettings.uninstalledBuiltinIds || []).length > 0);
    }

    renderAccentSection(root);
    renderPrivacySection(root);
    root.classList.toggle('is-hidden', !currentSettings.showTopSwitcher);
  }

  function renderPrivacySection(root) {
    const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
    const activeCount = (p.hideIncome ? 1 : 0) + (p.hideComponent ? 1 : 0) + (p.hideSensitive ? 1 : 0);
    const dot = root.querySelector('.mcdev-sw-privacy-dot');
    if (dot) {
      dot.classList.toggle('is-active', activeCount > 0);
      dot.title = activeCount > 0 ? '隐私防护已开启（' + activeCount + '/3）' : '';
    }
    const allBtn = root.querySelector('.mcdev-sw-privacy-all');
    if (allBtn) {
      allBtn.textContent = activeCount > 0 ? '全部关闭' : '一键全开';
      allBtn.classList.toggle('is-active', activeCount > 0);
    }
    const inputs = root.querySelectorAll('.mcdev-sw-privacy-input');
    for (const inp of inputs) {
      const key = inp.dataset.privacyKey;
      if (key) inp.checked = !!p[key];
    }
  }

  function createSwitcherElement() {
    const root = document.createElement('div');
    root.id = SWITCHER_ID;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'mcdev-sw-trigger';
    trigger.title = '切换界面主题风格';

    const iconSlot = document.createElement('span');
    iconSlot.className = 'mcdev-sw-trigger-icon';
    iconSlot.style.display = 'inline-flex';
    iconSlot.style.alignItems = 'center';
    const label = document.createElement('span');
    label.className = 'mcdev-sw-label';
    const privacyDot = document.createElement('span');
    privacyDot.className = 'mcdev-sw-privacy-dot';
    privacyDot.setAttribute('aria-hidden', 'true');
    const caret = document.createElement('span');
    caret.className = 'mcdev-sw-caret';
    caret.textContent = '▾';
    trigger.appendChild(iconSlot);
    trigger.appendChild(label);
    trigger.appendChild(privacyDot);
    trigger.appendChild(caret);

    const panel = document.createElement('div');
    panel.className = 'mcdev-sw-panel';

    const head = document.createElement('div');
    head.className = 'mcdev-sw-head';
    const title = document.createElement('span');
    title.className = 'mcdev-sw-title';
    title.textContent = '界面主题';

    const toggleLabel = document.createElement('label');
    toggleLabel.className = 'mcdev-sw-toggle';
    const enableInput = document.createElement('input');
    enableInput.type = 'checkbox';
    enableInput.className = 'mcdev-sw-enable-input';
    const toggleText = document.createElement('span');
    toggleText.textContent = '启用美化';
    toggleLabel.appendChild(enableInput);
    toggleLabel.appendChild(toggleText);
    head.appendChild(title);
    head.appendChild(toggleLabel);

    const list = document.createElement('div');
    list.className = 'mcdev-sw-list';

    const accentBox = document.createElement('div');
    accentBox.className = 'mcdev-sw-accent';
    const accentHead = document.createElement('div');
    accentHead.className = 'mcdev-sw-accent-head';
    const accentLabel = document.createElement('span');
    accentLabel.className = 'mcdev-sw-accent-label';
    accentLabel.textContent = '主题色';
    const accentReset = document.createElement('button');
    accentReset.type = 'button';
    accentReset.className = 'mcdev-sw-accent-reset';
    accentReset.textContent = '默认';
    accentHead.appendChild(accentLabel);
    accentHead.appendChild(accentReset);
    const accentRow = document.createElement('div');
    accentRow.className = 'mcdev-sw-accent-row';
    const pickerSlot = document.createElement('div');
    pickerSlot.className = 'mcdev-sw-picker-slot';
    accentBox.appendChild(accentHead);
    accentBox.appendChild(accentRow);
    accentBox.appendChild(pickerSlot);

    const privacyBox = document.createElement('div');
    privacyBox.className = 'mcdev-sw-privacy';
    const privacyHead = document.createElement('div');
    privacyHead.className = 'mcdev-sw-privacy-head';
    const privacyTitle = document.createElement('span');
    privacyTitle.className = 'mcdev-sw-privacy-title';
    privacyTitle.textContent = '隐私防护';
    const privacyAllBtn = document.createElement('button');
    privacyAllBtn.type = 'button';
    privacyAllBtn.className = 'mcdev-sw-privacy-all';
    privacyAllBtn.textContent = '一键全开';
    privacyHead.appendChild(privacyTitle);
    privacyHead.appendChild(privacyAllBtn);

    const privacyList = document.createElement('div');
    privacyList.className = 'mcdev-sw-privacy-list';
    for (const item of PRIVACY_ITEMS) {
      const row = document.createElement('label');
      row.className = 'mcdev-sw-privacy-row';
      row.title = item.title;

      const textSpan = document.createElement('span');
      textSpan.className = 'mcdev-sw-privacy-label';
      textSpan.textContent = item.label;

      const sw = document.createElement('span');
      sw.className = 'mcdev-sw-mini-switch';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'mcdev-sw-privacy-input';
      cb.dataset.privacyKey = item.key;
      cb.addEventListener('change', () => {
        persistSettings({ privacy: { [item.key]: cb.checked } });
      });
      const track = document.createElement('span');
      track.className = 'mcdev-sw-mini-track';
      const thumb = document.createElement('span');
      thumb.className = 'mcdev-sw-mini-thumb';
      track.appendChild(thumb);
      sw.appendChild(cb);
      sw.appendChild(track);

      row.appendChild(textSpan);
      row.appendChild(sw);
      privacyList.appendChild(row);
    }
    privacyBox.appendChild(privacyHead);
    privacyBox.appendChild(privacyList);

    const foot = document.createElement('div');
    foot.className = 'mcdev-sw-pack-actions';
    const importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.className = 'mcdev-sw-import';
    importBtn.textContent = '+ 导入主题';
    const restoreBtn = document.createElement('button');
    restoreBtn.type = 'button';
    restoreBtn.className = 'mcdev-sw-restore';
    restoreBtn.textContent = '恢复预装';
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json,.mcdev-theme.json,application/json';
    fileInput.className = 'mcdev-sw-file-input';
    fileInput.addEventListener('click', (event) => event.stopPropagation());
    fileInput.addEventListener('change', (event) => {
      event.stopPropagation();
      const file = event.target.files && event.target.files[0];
      if (file) handleImportPackFile(root, file);
      event.target.value = '';
    });
    foot.appendChild(importBtn);
    foot.appendChild(restoreBtn);
    foot.appendChild(fileInput);

    const confirmBox = document.createElement('div');
    confirmBox.className = 'mcdev-sw-confirm';
    const confirmText = document.createElement('div');
    confirmText.className = 'mcdev-sw-confirm-text';
    const confirmActions = document.createElement('div');
    confirmActions.className = 'mcdev-sw-confirm-actions';
    const confirmCancel = document.createElement('button');
    confirmCancel.type = 'button';
    confirmCancel.className = 'mcdev-sw-confirm-cancel';
    confirmCancel.textContent = '取消';
    const confirmOk = document.createElement('button');
    confirmOk.type = 'button';
    confirmOk.className = 'mcdev-sw-confirm-ok';
    confirmOk.textContent = '确认卸载';
    confirmActions.appendChild(confirmCancel);
    confirmActions.appendChild(confirmOk);
    confirmBox.appendChild(confirmText);
    confirmBox.appendChild(confirmActions);

    const notice = document.createElement('div');
    notice.className = 'mcdev-sw-notice';

    panel.appendChild(head);
    panel.appendChild(list);
    panel.appendChild(accentBox);
    panel.appendChild(privacyBox);
    panel.appendChild(foot);
    panel.appendChild(confirmBox);
    panel.appendChild(notice);
    root.appendChild(trigger);
    root.appendChild(panel);

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      closeUninstallConfirm(root);
      expandedDescId = null;
      renderSwitcherContent(root);
      root.classList.toggle('is-open');
    });

    panel.addEventListener('click', (event) => {
      event.stopPropagation();
      const descBtn = event.target.closest('.mcdev-sw-desc-toggle');
      if (descBtn && descBtn.dataset.descThemeId) {
        const tid = descBtn.dataset.descThemeId;
        expandedDescId = expandedDescId === tid ? null : tid;
        renderSwitcherContent(root);
        if (expandedDescId) {
          const openEl = root.querySelector('.mcdev-sw-item.is-desc-open');
          if (openEl && typeof openEl.scrollIntoView === 'function') openEl.scrollIntoView({ block: 'nearest' });
        }
        return;
      }
      if (event.target.closest('.mcdev-sw-confirm-cancel')) {
        closeUninstallConfirm(root);
        return;
      }
      if (event.target.closest('.mcdev-sw-confirm-ok')) {
        const targetId = pendingUninstallId;
        closeUninstallConfirm(root);
        if (targetId) handleUninstallTheme(root, targetId);
        return;
      }
      const removeBtn = event.target.closest('.mcdev-sw-remove');
      if (removeBtn && removeBtn.dataset.removeThemeId) {
        openUninstallConfirm(root, removeBtn.dataset.removeThemeId);
        return;
      }
      const optionBtn = event.target.closest('.mcdev-sw-option');
      if (optionBtn && optionBtn.dataset.themeId) {
        closeUninstallConfirm(root);
        const nextId = optionBtn.dataset.themeId;
        const { map } = core.getActiveThemeRegistry(currentSettings);
        persistSettings({ enabled: true, theme: nextId });
        if (!map[nextId]?.customizable) root.classList.remove('is-open');
        return;
      }
      const colorDot = event.target.closest('.mcdev-sw-color-dot');
      if (colorDot && colorDot.dataset.accentHex) {
        const tid = currentSettings.theme;
        const { map } = core.getActiveThemeRegistry(currentSettings);
        if (map[tid]?.customizable) persistSettings({ customColors: { [tid]: colorDot.dataset.accentHex } });
        return;
      }
      if (event.target.closest('.mcdev-sw-color-picker')) {
        isCustomPickerOpen = !isCustomPickerOpen;
        renderAccentSection(root);
        return;
      }
      if (event.target.closest('.mcdev-sw-accent-reset')) {
        const tid = currentSettings.theme;
        const { map } = core.getActiveThemeRegistry(currentSettings);
        if (map[tid]?.customizable) persistSettings({ customColors: { [tid]: core.DEFAULT_CUSTOM_COLORS[tid] } });
        return;
      }
      if (event.target.closest('.mcdev-sw-privacy-all')) {
        const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
        const nextVal = !(p.hideIncome || p.hideComponent || p.hideSensitive);
        persistSettings({
          privacy: {
            hideIncome: nextVal,
            hideComponent: nextVal,
            hideSensitive: nextVal
          }
        });
        return;
      }
      if (event.target.closest('.mcdev-sw-import')) {
        fileInput.click();
        return;
      }
      if (event.target.closest('.mcdev-sw-restore')) {
        persistSettings({ uninstalledBuiltinIds: [] });
        showPanelNotice(root, '已恢复内置主题包', false);
      }
    });

    enableInput.addEventListener('change', () => {
      persistSettings({ enabled: enableInput.checked });
    });

    renderSwitcherContent(root);
    return root;
  }

  function ensureSwitcherMounted() {
    const rightMenu = document.querySelector('.navbar .right-menu');
    if (!rightMenu) return;
    let switcher = document.getElementById(SWITCHER_ID);
    if (!switcher) switcher = createSwitcherElement();
    if (switcher.parentElement !== rightMenu) {
      rightMenu.insertBefore(switcher, rightMenu.firstChild);
    }
    renderSwitcherContent(switcher);
  }

  function applyAndRefreshUI() {
    injectStyleSheet();
    core.applyThemeToRoot(document.documentElement, currentSettings);
    if (privacyLib && typeof privacyLib.sync === 'function') {
      privacyLib.sync(currentSettings);
    }
    const switcher = document.getElementById(SWITCHER_ID);
    if (switcher) renderSwitcherContent(switcher);
    else ensureSwitcherMounted();
  }

  function persistSettings(patch) {
    const merged = Object.assign({}, currentSettings, patch);
    if (patch && patch.customColors) {
      merged.customColors = Object.assign({}, currentSettings.customColors, patch.customColors);
    }
    if (patch && patch.privacy) {
      merged.privacy = Object.assign({}, currentSettings.privacy, patch.privacy);
    }
    currentSettings = core.normalizeSettings(merged);
    writeStoredSettings(currentSettings);
    applyAndRefreshUI();
  }

  function registerManagerMenu() {
    if (typeof GM_registerMenuCommand !== 'function') return;
    try {
      const { map, order } = core.getActiveThemeRegistry(currentSettings);
      for (const id of order) {
        GM_registerMenuCommand('切换主题：' + map[id].name, () => {
          persistSettings({ enabled: true, theme: id });
        });
      }
      GM_registerMenuCommand('恢复全部预装皮肤', () => {
        persistSettings({ uninstalledBuiltinIds: [] });
      });
      GM_registerMenuCommand('开关：启用/暂停主题美化', () => {
        persistSettings({ enabled: !currentSettings.enabled });
      });
      GM_registerMenuCommand('开关：显示/隐藏顶栏切换按钮', () => {
        persistSettings({ showTopSwitcher: !currentSettings.showTopSwitcher });
      });
      GM_registerMenuCommand('隐私防护：切换隐藏收益数据', () => {
        const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
        persistSettings({ privacy: { hideIncome: !p.hideIncome } });
      });
      GM_registerMenuCommand('隐私防护：切换隐藏组件信息', () => {
        const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
        persistSettings({ privacy: { hideComponent: !p.hideComponent } });
      });
      GM_registerMenuCommand('隐私防护：切换隐藏敏感资料', () => {
        const p = currentSettings.privacy || core.DEFAULT_PRIVACY;
        persistSettings({ privacy: { hideSensitive: !p.hideSensitive } });
      });
    } catch (_) {}
  }

  function bootstrapDom() {
    injectStyleSheet();
    applyAndRefreshUI();

    document.addEventListener('click', () => {
      if (pickerLib && pickerLib.isRecentlyDragging()) return;
      const switcher = document.getElementById(SWITCHER_ID);
      if (switcher) {
        closeUninstallConfirm(switcher);
        if (expandedDescId) {
          expandedDescId = null;
          renderSwitcherContent(switcher);
        }
        switcher.classList.remove('is-open');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        const switcher = document.getElementById(SWITCHER_ID);
        if (switcher) {
          if (pendingUninstallId) closeUninstallConfirm(switcher);
          else switcher.classList.remove('is-open');
        }
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key === core.PACKS_CACHE_KEY && event.newValue) {
        const env = parseEnvelope(event.newValue);
        if (env && env.updatedAt >= lastWriteTs) {
          if (env.updatedAt > lastWriteTs) lastWriteTs = env.updatedAt;
          core.setInstalledPacks(Array.isArray(env.data) ? env.data : []);
          currentSettings = core.normalizeSettings(currentSettings);
          applyAndRefreshUI();
        }
      } else if (event.key === core.LOCAL_CACHE_KEY && event.newValue) {
        const env = parseEnvelope(event.newValue);
        if (env && env.updatedAt >= lastWriteTs) {
          if (env.updatedAt > lastWriteTs) lastWriteTs = env.updatedAt;
          currentSettings = core.normalizeSettings(env.data && typeof env.data === 'object' ? env.data : null);
          applyAndRefreshUI();
        }
      }
    });

    const observer = new MutationObserver(() => {
      if (!document.getElementById(STYLE_ID)) injectStyleSheet();
      const rightMenu = document.querySelector('.navbar .right-menu');
      if (rightMenu && !document.getElementById(SWITCHER_ID)) {
        ensureSwitcherMounted();
      }
    });

    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  registerManagerMenu();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapDom, { once: true });
  } else {
    bootstrapDom();
  }
})();
`;

const distDir = path.join(ROOT_DIR, 'dist');
fs.mkdirSync(distDir, { recursive: true });
const outFile = path.join(distDir, 'mcdev-theme.user.js');
fs.writeFileSync(outFile, output, 'utf8');

const sizeKb = (Buffer.byteLength(output, 'utf8') / 1024).toFixed(1);
console.log(`Synced builtin-packs.js (${builtinPacks.length} packs) and built ${outFile} (${sizeKb} KB, version ${manifest.version})`);
