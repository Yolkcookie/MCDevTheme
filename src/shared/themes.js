/* 全局共享的主题注册表、Theme Pack SDK v1 校验/编译引擎与配置管理。 */
(function initMcDevThemes(globalScope) {
  'use strict';

  const STORAGE_KEY = 'mcdev_oreui_settings_v2';
  const LOCAL_CACHE_KEY = 'mcdev_oreui_theme_cache_v2';
  const PACKS_STORAGE_KEY = 'mcdev_theme_packs_v1';
  const PACKS_CACHE_KEY = 'mcdev_theme_packs_cache_v1';
  const PACK_STYLE_ID = 'mcdev-dynamic-packs-style';
  const MAX_PACK_BYTES = 512 * 1024;

  const CORE_THEME_IDS = ['original', 'oreui', 'snow', 'cool-dark'];
  const BUILTIN_PACK_IDS = [
    'warm-wood',
    'industrial-slate',
    'yolk-cookie',
    'amber-cinema',
    'spring-festival'
  ];
  const REMOVABLE_BUILTIN_IDS = ['oreui', 'snow', 'cool-dark', ...BUILTIN_PACK_IDS];

  const DEFAULT_CUSTOM_COLORS = {
    snow: '#4a90e2',
    'cool-dark': '#0078d4'
  };

  const PRESET_COLORS = {
    snow: ['#4a90e2', '#1f7a3f', '#7c5dfa', '#e05d87', '#d97706', '#475569'],
    'cool-dark': ['#0078d4', '#2ea043', '#8b5cf6', '#e11d48', '#f59e0b', '#06b6d4']
  };

  const CUSTOM_COLOR_VAR_KEYS = [
    '--mcdev-primary',
    '--mcdev-primary-hover',
    '--mcdev-primary-active',
    '--mcdev-primary-tint',
    '--mcdev-primary-soft',
    '--mcdev-text-on-primary',
    '--mcdev-link',
    '--mcdev-link-hover',
    '--mcdev-success-text',
    '--mcdev-info',
    '--mcdev-info-text',
    '--mcdev-nav-indicator',
    '--mcdev-nav-item-active-bg',
    '--mcdev-nav-item-active-border',
    '--mcdev-nav-item-active-text',
    '--mcdev-tab-active-text',
    '--mcdev-tab-active-indicator',
    '--mcdev-table-row-hover-bg',
    '--mcdev-focus-ring',
    '--mcdev-input-focus-border',
    '--mcdev-input-focus-shadow',
    '--mcdev-select-focus-shadow',
    '--mcdev-accent-shadow',
    '--mcdev-btn-primary-shadow',
    '--mcdev-btn-primary-hover-shadow',
    '--mc-core-green-5',
    '--mc-core-green-6',
    '--mc-core-green-3',
    '--mc-core-green-2',
    '--mc-default-focus'
  ];

  const CORE_THEMES = {
    original: {
      id: 'original',
      name: '原皮',
      shortName: '原皮',
      version: '1.0.0',
      description: '保持网易我的世界开发者内容管理平台原生界面不变，仅保留顶栏快捷主题切换入口。',
      scheme: 'light',
      family: 'original',
      isNative: true,
      customizable: false,
      removable: false,
      isBuiltinPack: false,
      preview: {
        header: '#ffffff',
        sidebar: '#2c3037',
        canvas: '#f0f2f5',
        surface: '#ffffff',
        card: '#ffffff',
        border: '#dcdfe6',
        accent: '#67c23a',
        text: '#303133'
      }
    },
    snow: {
      id: 'snow',
      name: '简约浅白',
      shortName: '简约浅白',
      version: '1.0.0',
      description: '清爽通透的大圆角悬浮白卡与冷雾画布，默认清透淡蓝强调色，支持通过专业调色板自由换色。',
      scheme: 'light',
      family: 'minimal',
      customizable: true,
      removable: true,
      isBuiltinPack: false,
      defaultAccent: DEFAULT_CUSTOM_COLORS.snow,
      preview: {
        header: '#ffffff',
        sidebar: '#ffffff',
        canvas: '#eef2f7',
        surface: '#ffffff',
        card: '#ffffff',
        border: '#d3dce8',
        accent: DEFAULT_CUSTOM_COLORS.snow,
        text: '#16202e'
      }
    },
    'cool-dark': {
      id: 'cool-dark',
      name: '极客暗黑',
      shortName: '极客暗黑',
      version: '1.0.0',
      description: '参考 VS Code Dark Modern 的中性炭黑护眼层级（零偏蓝），默认科技蓝，支持专业调色板自由换色。',
      scheme: 'dark',
      family: 'minimal',
      customizable: true,
      removable: true,
      isBuiltinPack: false,
      defaultAccent: DEFAULT_CUSTOM_COLORS['cool-dark'],
      preview: {
        header: '#252526',
        sidebar: '#252526',
        canvas: '#1f1f1f',
        surface: '#252526',
        card: '#252526',
        border: '#3c3c3c',
        accent: DEFAULT_CUSTOM_COLORS['cool-dark'],
        text: '#e6e6e6'
      }
    },
    oreui: {
      id: 'oreui',
      name: '方块世界',
      shortName: '方块世界',
      version: '1.0.0',
      description: '默认官方风格，严格还原 Minecraft Bedrock OreUI 浅石顶栏、凹凸斜切侧栏、立体底影按键与深岩输入框。',
      scheme: 'dark',
      family: 'oreui',
      customizable: false,
      removable: true,
      isBuiltinPack: false,
      preview: {
        header: '#e6e8eb',
        sidebar: '#313233',
        canvas: '#313233',
        surface: '#48494a',
        card: '#48494a',
        border: '#1e1e1f',
        accent: '#3c8527',
        text: '#ffffff'
      }
    }
  };

  /* 兼容旧版本缓存中的主题键名，平滑迁移到当前主题列表。 */
  const LEGACY_THEME_MAP = {
    'oreui-dark': 'oreui',
    'oreui-light': 'snow',
    'minimal-snow': 'snow',
    'minimal-paper': 'warm-wood',
    'minimal-dark': 'cool-dark',
    'forest-bloom': 'oreui'
  };

  const DEFAULT_PRIVACY = {
    hideIncome: false,
    hideComponent: false,
    hideSensitive: false
  };

  const DEFAULT_SETTINGS = {
    enabled: true,
    theme: 'oreui',
    showTopSwitcher: true,
    pixelHeadingFont: true,
    customColors: {
      snow: DEFAULT_CUSTOM_COLORS.snow,
      'cool-dark': DEFAULT_CUSTOM_COLORS['cool-dark']
    },
    uninstalledBuiltinIds: [],
    privacy: Object.assign({}, DEFAULT_PRIVACY)
  };

  /* 运行时用户自定义已安装主题包列表 */
  let userInstalledPacks = [];

  function normalizeHexColor(value, fallback) {
    if (typeof value !== 'string') return fallback;
    const raw = value.trim().toLowerCase();
    if (/^#[0-9a-f]{6}$/.test(raw)) return raw;
    if (/^#[0-9a-f]{3}$/.test(raw)) {
      return '#' + raw[1] + raw[1] + raw[2] + raw[2] + raw[3] + raw[3];
    }
    return fallback;
  }

  function hexToRgb(hex) {
    const clean = normalizeHexColor(hex, '#4a90e2');
    return {
      r: parseInt(clean.slice(1, 3), 16),
      g: parseInt(clean.slice(3, 5), 16),
      b: parseInt(clean.slice(5, 7), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return '#' + toHex(r) + toHex(g) + toHex(b);
  }

  /* 基于背景色计算纯色隐私遮盖色：默认 HSL 明度精确提亮 5%；极白背景（L > 95%）无法再提亮时微降 5% 保持可见纯色块。 */
  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
      else if (max === gn) h = ((bn - rn) / d + 2) / 6;
      else h = ((rn - gn) / d + 4) / 6;
    }
    return { h, s, l };
  }

  function hslToRgb(h, s, l) {
    if (s === 0) {
      const v = Math.round(l * 255);
      return { r: v, g: v, b: v };
    }
    const hue2rgb = (p, q, t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p + (q - p) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return {
      r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      g: Math.round(hue2rgb(p, q, h) * 255),
      b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
    };
  }

  function computePrivacyMaskFromRgb(r, g, b) {
    const hsl = rgbToHsl(r, g, b);
    const nextL = hsl.l > 0.95 ? Math.max(0, hsl.l - 0.05) : Math.min(1, hsl.l + 0.05);
    const rgb = hslToRgb(hsl.h, hsl.s, nextL);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  }

  function computePrivacyMaskHex(bgHex) {
    const { r, g, b } = hexToRgb(bgHex);
    return computePrivacyMaskFromRgb(r, g, b);
  }

  function mixHex(hex1, hex2, weight2) {
    const c1 = hexToRgb(hex1);
    const c2 = hexToRgb(hex2);
    const w = Math.max(0, Math.min(1, weight2));
    return rgbToHex(
      c1.r * (1 - w) + c2.r * w,
      c1.g * (1 - w) + c2.g * w,
      c1.b * (1 - w) + c2.b * w
    );
  }

  function relativeLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const toLin = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  }

  function ensureReadableOnLight(hex, maxLum) {
    let cur = hex;
    for (let i = 0; i < 8 && relativeLuminance(cur) > maxLum; i++) {
      cur = mixHex(cur, '#0b1220', 0.16);
    }
    return cur;
  }

  function ensureReadableOnDark(hex, minLum) {
    let cur = hex;
    for (let i = 0; i < 8 && relativeLuminance(cur) < minLum; i++) {
      cur = mixHex(cur, '#ffffff', 0.2);
    }
    return cur;
  }

  function sanitizeCssValue(val) {
    if (typeof val !== 'string') return null;
    const trimmed = val.trim();
    if (!trimmed || trimmed.length > 4000) return null;
    if (/@import|javascript:|expression\s*\(|behavior\s*:/i.test(trimmed)) return null;
    if (/url\s*\(\s*['"]?\s*(?:https?:|\/\/)/i.test(trimmed)) return null;
    if (/[;{}]/.test(trimmed) && !trimmed.startsWith('url(') && !trimmed.startsWith('data:')) return null;
    return trimmed;
  }

  function sanitizeExtraCss(css) {
    if (typeof css !== 'string') return '';
    const trimmed = css.trim();
    if (!trimmed) return '';
    if (/@import|javascript:|expression\s*\(|behavior\s*:/i.test(trimmed)) {
      throw new Error('extraCss 包含被禁止的不安全语法（如 @import / javascript: / expression）');
    }
    if (/url\s*\(\s*['"]?\s*(?:https?:|\/\/)/i.test(trimmed)) {
      throw new Error('extraCss 禁止加载外部远程 URL，请将贴图以 data:image/ 内联到 assets 中');
    }
    return trimmed;
  }

  function escapeCssUrl(dataUri) {
    return dataUri.replace(/[\r\n]+/g, '').replace(/"/g, '%22');
  }

  /* 校验并规范化外部/内置主题包 JSON（Theme Pack SDK v1） */
  function validateAndNormalizePack(raw, options) {
    const allowBuiltinId = !!(options && options.allowBuiltinId);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error('主题包必须是有效的 JSON 对象');
    }
    const serializedLen = JSON.stringify(raw).length;
    if (serializedLen > MAX_PACK_BYTES) {
      throw new Error('主题包体积超过 512 KB 上限');
    }
    if (raw.schemaVersion !== 1) {
      throw new Error('仅支持 schemaVersion 为 1 的主题包');
    }

    const id = typeof raw.id === 'string' ? raw.id.trim().toLowerCase() : '';
    if (!/^[a-z0-9][a-z0-9-]{1,31}$/.test(id)) {
      throw new Error('主题 id 格式无效（需为 2~32 位小写字母、数字或连字符）');
    }
    if (CORE_THEME_IDS.includes(id)) {
      throw new Error(`主题 id "${id}" 为系统核心保留字，不可覆盖`);
    }
    if (!allowBuiltinId && BUILTIN_PACK_IDS.includes(id)) {
      /* 允许用户重新导入同 ID 的官方包或魔改版 */
    }

    const name = typeof raw.name === 'string' ? raw.name.trim() : '';
    if (!name || name.length > 16) {
      throw new Error('主题名称 name 必须为 1~16 个字符');
    }
    const shortName = (typeof raw.shortName === 'string' && raw.shortName.trim())
      ? raw.shortName.trim().slice(0, 10)
      : name.slice(0, 10);

    const scheme = raw.scheme === 'dark' ? 'dark' : (raw.scheme === 'light' ? 'light' : '');
    if (!scheme) {
      throw new Error('scheme 必须为 "light" 或 "dark"');
    }

    const validFamilies = ['minimal', 'oreui', 'wood', 'custom'];
    const family = validFamilies.includes(raw.family) ? raw.family : 'minimal';

    const pal = (raw.palette && typeof raw.palette === 'object') ? raw.palette : {};
    const defaultCanvas = scheme === 'dark' ? '#1f1f1f' : '#eef2f7';
    const defaultSurface = scheme === 'dark' ? '#252526' : '#ffffff';
    const defaultHeader = scheme === 'dark' ? '#181818' : '#ffffff';
    const defaultSidebar = scheme === 'dark' ? '#181818' : '#ffffff';
    const defaultPrimary = scheme === 'dark' ? '#0078d4' : '#4a90e2';
    const defaultText = scheme === 'dark' ? '#e6e6e6' : '#141c27';

    const normalizedPalette = {
      primary: normalizeHexColor(pal.primary, defaultPrimary),
      primaryHover: pal.primaryHover ? normalizeHexColor(pal.primaryHover, '') : '',
      primaryActive: pal.primaryActive ? normalizeHexColor(pal.primaryActive, '') : '',
      canvas: normalizeHexColor(pal.canvas, defaultCanvas),
      surface: normalizeHexColor(pal.surface, defaultSurface),
      header: normalizeHexColor(pal.header, defaultHeader),
      sidebar: normalizeHexColor(pal.sidebar, defaultSidebar),
      text: normalizeHexColor(pal.text, defaultText),
      headerText: pal.headerText ? normalizeHexColor(pal.headerText, '') : '',
      border: pal.border ? normalizeHexColor(pal.border, '') : '',
      radius: typeof pal.radius === 'string' && /^\d{1,2}px$/.test(pal.radius.trim()) ? pal.radius.trim() : ''
    };

    const prev = (raw.preview && typeof raw.preview === 'object') ? raw.preview : {};
    const preview = {
      header: normalizeHexColor(prev.header, normalizedPalette.header),
      sidebar: normalizeHexColor(prev.sidebar, normalizedPalette.sidebar),
      canvas: normalizeHexColor(prev.canvas, normalizedPalette.canvas),
      card: normalizeHexColor(prev.card, normalizedPalette.surface),
      border: normalizeHexColor(prev.border, normalizedPalette.border || (scheme === 'dark' ? '#3c3c3c' : '#d4deeb')),
      accent: normalizeHexColor(prev.accent, normalizedPalette.primary),
      text: normalizeHexColor(prev.text, normalizedPalette.text)
    };

    const assets = {};
    if (raw.assets && typeof raw.assets === 'object') {
      for (const [k, v] of Object.entries(raw.assets)) {
        if (!/^[a-zA-Z0-9_-]{1,32}$/.test(k)) continue;
        if (typeof v === 'string' && /^data:image\/(svg\+xml|png|jpeg|webp);/i.test(v.trim())) {
          assets[k] = v.trim();
        }
      }
    }

    const tokens = {};
    if (raw.tokens && typeof raw.tokens === 'object') {
      for (const [k, v] of Object.entries(raw.tokens)) {
        if (!/^--(mcdev|mc)-[a-zA-Z0-9_-]+$/.test(k)) continue;
        const safeVal = sanitizeCssValue(v);
        if (safeVal) tokens[k] = safeVal;
      }
    }

    const extraCss = sanitizeExtraCss(raw.extraCss || '');

    return {
      schemaVersion: 1,
      id,
      name,
      shortName,
      version: typeof raw.version === 'string' ? raw.version.trim().slice(0, 20) : '1.0.0',
      author: typeof raw.author === 'string' ? raw.author.trim().slice(0, 40) : '',
      description: typeof raw.description === 'string' ? raw.description.trim().slice(0, 140) : '',
      scheme,
      family,
      preview,
      palette: normalizedPalette,
      assets,
      tokens,
      extraCss,
      customizable: false,
      removable: true,
      isBuiltinPack: BUILTIN_PACK_IDS.includes(id),
      useStaticRulesOnly: id === 'warm-wood' && !extraCss && Object.keys(assets).length === 0
    };
  }

  /* 根据 palette + scheme 自动推导完整的 50+ 语义 Token，让极简 8 色主题包开箱即用 */
  function derivePackTokens(pack) {
    const p = pack.palette;
    const isLight = pack.scheme === 'light';
    const primary = p.primary;
    const { r, g, b } = hexToRgb(primary);
    const primaryLum = relativeLuminance(primary);
    const onPrimary = primaryLum > 0.56 ? '#141c27' : '#ffffff';
    const headerLum = relativeLuminance(p.header);
    const headerText = p.headerText || (headerLum > 0.45 ? '#141c27' : '#f5f7fa');
    const headerTextMuted = headerLum > 0.45 ? mixHex(headerText, p.header, 0.38) : mixHex(headerText, p.header, 0.28);

    const primaryHover = p.primaryHover || (isLight ? mixHex(primary, '#000000', 0.14) : mixHex(primary, '#ffffff', 0.12));
    const primaryActive = p.primaryActive || mixHex(primary, '#000000', 0.22);

    const radiusLg = p.radius || (isLight ? '12px' : '6px');
    const radiusNum = parseInt(radiusLg, 10) || 10;
    const radiusMd = Math.max(4, radiusNum - 3) + 'px';
    const radiusSm = Math.max(2, radiusNum - 6) + 'px';

    if (isLight) {
      const borderSubtle = p.border || mixHex(p.canvas, '#334155', 0.16);
      const borderStrong = mixHex(borderSubtle, '#1e293b', 0.24);
      const borderHairline = mixHex(p.surface, borderSubtle, 0.55);
      const surfaceAlt = mixHex(p.surface, p.canvas, 0.48);
      const surfaceHover = mixHex(p.surface, primary, 0.08);
      const surfaceSunken = mixHex(p.surface, p.canvas, 0.65);
      const softBg = mixHex(primary, '#ffffff', 0.87);
      const navBorder = mixHex(primary, '#ffffff', 0.62);
      const textSafe = ensureReadableOnLight(primary, 0.24);
      const linkSafe = ensureReadableOnLight(primary, 0.28);
      const textSecondary = mixHex(p.text, p.surface, 0.26);
      const textMuted = mixHex(p.text, p.surface, 0.44);

      return {
        '--mcdev-bg-canvas': p.canvas,
        '--mcdev-bg-canvas-image': 'none',
        '--mcdev-bg-sidebar': p.sidebar,
        '--mcdev-bg-sidebar-image': 'none',
        '--mcdev-bg-header': p.header,
        '--mcdev-bg-header-image': 'none',
        '--mcdev-bg-surface': p.surface,
        '--mcdev-bg-surface-image': 'none',
        '--mcdev-bg-surface-alt': surfaceAlt,
        '--mcdev-bg-surface-hover': surfaceHover,
        '--mcdev-bg-surface-sunken': surfaceSunken,
        '--mcdev-bg-surface-deep': mixHex(p.canvas, '#000000', 0.08),
        '--mcdev-privacy-mask': computePrivacyMaskHex(p.surface),
        '--mcdev-privacy-mask-sunken': computePrivacyMaskHex(surfaceSunken),
        '--mcdev-privacy-mask-header': computePrivacyMaskHex(p.header),
        '--mcdev-bg-overlay': 'rgba(15, 23, 42, 0.36)',
        '--mcdev-loading-bg': 'rgba(255, 255, 255, 0.8)',
        '--mcdev-header-text': headerText,
        '--mcdev-header-text-muted': headerTextMuted,
        '--mcdev-header-shadow': '0 1px 0 ' + borderSubtle,
        '--mcdev-text-primary': p.text,
        '--mcdev-text-secondary': textSecondary,
        '--mcdev-text-muted': textMuted,
        '--mcdev-text-disabled': mixHex(p.text, p.surface, 0.56),
        '--mcdev-text-on-primary': onPrimary,
        '--mcdev-text-on-secondary': p.text,
        '--mcdev-border-strong': borderStrong,
        '--mcdev-border-subtle': borderSubtle,
        '--mcdev-border-hairline': borderHairline,
        '--mcdev-border-width': '1px',
        '--mcdev-card-border-width': '1px',
        '--mcdev-focus-ring': `rgba(${r}, ${g}, ${b}, 0.26)`,
        '--mcdev-sort-caret': textMuted,
        '--mcdev-primary': primary,
        '--mcdev-primary-hover': primaryHover,
        '--mcdev-primary-active': primaryActive,
        '--mcdev-primary-shadow': 'transparent',
        '--mcdev-primary-tint': primary,
        '--mcdev-primary-soft': softBg,
        '--mcdev-link': linkSafe,
        '--mcdev-link-hover': mixHex(linkSafe, '#000000', 0.2),
        '--mcdev-accent-shadow': `rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-secondary-bg': surfaceAlt,
        '--mcdev-secondary-hover': mixHex(surfaceAlt, primary, 0.1),
        '--mcdev-secondary-active': mixHex(surfaceAlt, primary, 0.18),
        '--mcdev-secondary-shadow': 'transparent',
        '--mcdev-secondary-border': borderSubtle,
        '--mcdev-disabled-bg': mixHex(p.canvas, '#ffffff', 0.35),
        '--mcdev-disabled-border': borderSubtle,
        '--mcdev-disabled-text': textMuted,
        '--mcdev-disabled-shadow': 'none',
        '--mcdev-danger': '#dc2626',
        '--mcdev-danger-hover': '#b91c1c',
        '--mcdev-danger-active': '#991b1b',
        '--mcdev-danger-shadow': 'transparent',
        '--mcdev-danger-text': '#c81e1e',
        '--mcdev-warning': '#d97706',
        '--mcdev-warning-text': '#b45309',
        '--mcdev-info': primary,
        '--mcdev-info-text': linkSafe,
        '--mcdev-success-text': linkSafe,
        '--mcdev-input-bg': p.surface,
        '--mcdev-input-hover-bg': surfaceAlt,
        '--mcdev-input-border': borderSubtle,
        '--mcdev-input-hover-border': borderStrong,
        '--mcdev-input-focus-border': primary,
        '--mcdev-input-shadow': '0 1px 2px rgba(15, 23, 42, 0.04)',
        '--mcdev-input-hover-shadow': '0 1px 3px rgba(15, 23, 42, 0.06)',
        '--mcdev-input-focus-shadow': `0 0 0 3px rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-placeholder': textMuted,
        '--mcdev-select-bg': p.surface,
        '--mcdev-select-hover-bg': surfaceAlt,
        '--mcdev-select-focus-bg': p.surface,
        '--mcdev-select-text': p.text,
        '--mcdev-select-placeholder': textMuted,
        '--mcdev-select-caret': textSecondary,
        '--mcdev-select-border': borderSubtle,
        '--mcdev-select-shadow': '0 1px 2px rgba(15, 23, 42, 0.04)',
        '--mcdev-select-hover-shadow': '0 2px 6px rgba(15, 23, 42, 0.07)',
        '--mcdev-select-focus-shadow': `0 0 0 3px rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-select-pad-bottom': '0px',
        '--mcdev-nav-item-bg': 'transparent',
        '--mcdev-nav-item-hover': surfaceHover,
        '--mcdev-nav-item-active-bg': softBg,
        '--mcdev-nav-item-active-border': navBorder,
        '--mcdev-nav-item-active-text': textSafe,
        '--mcdev-nav-indicator': primary,
        '--mcdev-switch-off-bg': borderStrong,
        '--mcdev-tab-bg': surfaceAlt,
        '--mcdev-tab-hover-bg': surfaceHover,
        '--mcdev-tab-active-bg': p.surface,
        '--mcdev-tab-active-text': textSafe,
        '--mcdev-tab-active-indicator': primary,
        '--mcdev-table-header-bg': surfaceAlt,
        '--mcdev-table-header-image': 'none',
        '--mcdev-table-row-bg': p.surface,
        '--mcdev-table-row-alt-bg': mixHex(p.surface, p.canvas, 0.25),
        '--mcdev-table-row-hover-bg': mixHex(primary, '#ffffff', 0.92),
        '--mcdev-table-border': borderHairline,
        '--mcdev-radius-sm': radiusSm,
        '--mcdev-radius-md': radiusMd,
        '--mcdev-radius-lg': radiusLg,
        '--mcdev-specular-top': 'transparent',
        '--mcdev-specular-bottom': 'transparent',
        '--mcdev-card-shadow': '0 4px 14px rgba(15, 23, 42, 0.05)',
        '--mcdev-dialog-shadow': '0 18px 44px rgba(15, 23, 42, 0.16)',
        '--mcdev-btn-bottom-pad': '0px',
        '--mcdev-btn-press-pad': '0px',
        '--mcdev-btn-primary-shadow': `0 2px 6px rgba(${r}, ${g}, ${b}, 0.24)`,
        '--mcdev-btn-primary-hover-shadow': `0 4px 12px rgba(${r}, ${g}, ${b}, 0.3)`,
        '--mcdev-btn-primary-active-shadow': 'inset 0 1px 2px rgba(0, 0, 0, 0.2)',
        '--mcdev-btn-secondary-shadow': 'none',
        '--mcdev-btn-secondary-hover-shadow': 'none',
        '--mcdev-btn-secondary-active-shadow': 'none',
        '--mcdev-btn-danger-shadow': 'none',
        '--mcdev-btn-danger-hover-shadow': 'none',
        '--mcdev-btn-danger-active-shadow': 'none',
        '--mcdev-btn-neutral-shadow': 'none',
        '--mcdev-btn-neutral-hover-shadow': 'none',
        '--mcdev-scroll-track': p.canvas,
        '--mcdev-scroll-thumb': borderStrong,
        '--mcdev-scroll-thumb-hover': mixHex(borderStrong, '#000000', 0.2),
        '--mc-core-off-black': p.surface,
        '--mc-core-rich-black': p.text,
        '--mc-core-grey-6': p.surface,
        '--mc-core-grey-5': p.canvas,
        '--mc-core-grey-4': borderSubtle,
        '--mc-core-grey-3': textMuted,
        '--mc-core-grey-2': textSecondary,
        '--mc-core-grey-1': p.text,
        '--mc-default-focus': primary,
        '--mcdev-font-sans': '"Inter", "Noto Sans SC", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif',
        '--mcdev-font-heading': '"Inter", "Noto Sans SC", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif'
      };
    }

    /* 暗色主题包自动推导 */
    const borderSubtle = p.border || mixHex(p.surface, '#ffffff', 0.12);
    const borderStrong = mixHex(p.surface, '#ffffff', 0.22);
    const surfaceAlt = mixHex(p.surface, '#ffffff', 0.05);
    const surfaceHover = mixHex(p.surface, '#ffffff', 0.09);
    const surfaceSunken = mixHex(p.surface, '#000000', 0.18);
    const brightLink = ensureReadableOnDark(primary, 0.34);
    const textSecondary = mixHex(p.text, p.surface, 0.22);
    const textMuted = mixHex(p.text, p.surface, 0.42);

    return {
      '--mcdev-bg-canvas': p.canvas,
      '--mcdev-bg-canvas-image': 'none',
      '--mcdev-bg-sidebar': p.sidebar,
      '--mcdev-bg-sidebar-image': 'none',
      '--mcdev-bg-header': p.header,
      '--mcdev-bg-header-image': 'none',
      '--mcdev-bg-surface': p.surface,
      '--mcdev-bg-surface-image': 'none',
      '--mcdev-bg-surface-alt': surfaceAlt,
      '--mcdev-bg-surface-hover': surfaceHover,
      '--mcdev-bg-surface-sunken': surfaceSunken,
      '--mcdev-bg-surface-deep': mixHex(p.canvas, '#000000', 0.3),
      '--mcdev-privacy-mask': computePrivacyMaskHex(p.surface),
      '--mcdev-privacy-mask-sunken': computePrivacyMaskHex(surfaceSunken),
      '--mcdev-privacy-mask-header': computePrivacyMaskHex(p.header),
      '--mcdev-bg-overlay': 'rgba(0, 0, 0, 0.65)',
      '--mcdev-loading-bg': 'rgba(20, 20, 24, 0.72)',
      '--mcdev-header-text': headerText,
      '--mcdev-header-text-muted': headerTextMuted,
      '--mcdev-header-shadow': 'none',
      '--mcdev-text-primary': p.text,
      '--mcdev-text-secondary': textSecondary,
      '--mcdev-text-muted': textMuted,
      '--mcdev-text-disabled': textMuted,
      '--mcdev-text-on-primary': onPrimary,
      '--mcdev-text-on-secondary': p.text,
      '--mcdev-border-strong': borderStrong,
      '--mcdev-border-subtle': borderSubtle,
      '--mcdev-border-hairline': 'rgba(255, 255, 255, 0.08)',
      '--mcdev-border-width': '1px',
      '--mcdev-card-border-width': '1px',
      '--mcdev-focus-ring': primary,
      '--mcdev-sort-caret': textMuted,
      '--mcdev-primary': primary,
      '--mcdev-primary-hover': primaryHover,
      '--mcdev-primary-active': primaryActive,
      '--mcdev-primary-shadow': 'transparent',
      '--mcdev-primary-tint': brightLink,
      '--mcdev-primary-soft': `rgba(${r}, ${g}, ${b}, 0.22)`,
      '--mcdev-link': brightLink,
      '--mcdev-link-hover': mixHex(brightLink, '#ffffff', 0.22),
      '--mcdev-accent-shadow': `rgba(${r}, ${g}, ${b}, 0.22)`,
      '--mcdev-secondary-bg': surfaceAlt,
      '--mcdev-secondary-hover': surfaceHover,
      '--mcdev-secondary-active': surfaceSunken,
      '--mcdev-secondary-shadow': 'transparent',
      '--mcdev-secondary-border': borderStrong,
      '--mcdev-disabled-bg': surfaceSunken,
      '--mcdev-disabled-border': borderSubtle,
      '--mcdev-disabled-text': textMuted,
      '--mcdev-disabled-shadow': 'none',
      '--mcdev-danger': '#c72e2e',
      '--mcdev-danger-hover': '#dc3a3a',
      '--mcdev-danger-active': '#a32222',
      '--mcdev-danger-shadow': 'transparent',
      '--mcdev-danger-text': '#f48771',
      '--mcdev-warning': '#cca700',
      '--mcdev-warning-text': '#e2c08d',
      '--mcdev-info': primary,
      '--mcdev-info-text': brightLink,
      '--mcdev-success-text': brightLink,
      '--mcdev-input-bg': surfaceAlt,
      '--mcdev-input-hover-bg': surfaceHover,
      '--mcdev-input-border': borderSubtle,
      '--mcdev-input-hover-border': borderStrong,
      '--mcdev-input-focus-border': primary,
      '--mcdev-input-shadow': 'none',
      '--mcdev-input-hover-shadow': 'none',
      '--mcdev-input-focus-shadow': `0 0 0 1px ${primary}`,
      '--mcdev-placeholder': textMuted,
      '--mcdev-select-bg': surfaceAlt,
      '--mcdev-select-hover-bg': surfaceHover,
      '--mcdev-select-focus-bg': surfaceSunken,
      '--mcdev-select-text': p.text,
      '--mcdev-select-placeholder': textMuted,
      '--mcdev-select-caret': textSecondary,
      '--mcdev-select-border': borderStrong,
      '--mcdev-select-shadow': 'none',
      '--mcdev-select-hover-shadow': 'none',
      '--mcdev-select-focus-shadow': `0 0 0 1px ${primary}`,
      '--mcdev-select-pad-bottom': '0px',
      '--mcdev-nav-item-bg': 'transparent',
      '--mcdev-nav-item-hover': surfaceHover,
      '--mcdev-nav-item-active-bg': surfaceHover,
      '--mcdev-nav-item-active-border': primary,
      '--mcdev-nav-item-active-text': '#ffffff',
      '--mcdev-nav-indicator': primary,
      '--mcdev-switch-off-bg': borderStrong,
      '--mcdev-tab-bg': surfaceAlt,
      '--mcdev-tab-hover-bg': surfaceHover,
      '--mcdev-tab-active-bg': p.canvas,
      '--mcdev-tab-active-text': '#ffffff',
      '--mcdev-tab-active-indicator': primary,
      '--mcdev-table-header-bg': surfaceAlt,
      '--mcdev-table-header-image': 'none',
      '--mcdev-table-row-bg': p.surface,
      '--mcdev-table-row-alt-bg': mixHex(p.surface, '#ffffff', 0.025),
      '--mcdev-table-row-hover-bg': surfaceHover,
      '--mcdev-table-border': borderSubtle,
      '--mcdev-radius-sm': radiusSm,
      '--mcdev-radius-md': radiusMd,
      '--mcdev-radius-lg': radiusLg,
      '--mcdev-specular-top': 'transparent',
      '--mcdev-specular-bottom': 'transparent',
      '--mcdev-card-shadow': 'none',
      '--mcdev-dialog-shadow': '0 12px 36px rgba(0, 0, 0, 0.56)',
      '--mcdev-btn-bottom-pad': '0px',
      '--mcdev-btn-press-pad': '0px',
      '--mcdev-btn-primary-shadow': 'none',
      '--mcdev-btn-primary-hover-shadow': 'none',
      '--mcdev-btn-primary-active-shadow': 'inset 0 1px 2px rgba(0, 0, 0, 0.35)',
      '--mcdev-btn-secondary-shadow': 'none',
      '--mcdev-btn-secondary-hover-shadow': 'none',
      '--mcdev-btn-secondary-active-shadow': 'none',
      '--mcdev-btn-danger-shadow': 'none',
      '--mcdev-btn-danger-hover-shadow': 'none',
      '--mcdev-btn-danger-active-shadow': 'none',
      '--mcdev-btn-neutral-shadow': 'none',
      '--mcdev-btn-neutral-hover-shadow': 'none',
      '--mcdev-scroll-track': surfaceSunken,
      '--mcdev-scroll-thumb': borderStrong,
      '--mcdev-scroll-thumb-hover': mixHex(borderStrong, '#ffffff', 0.16),
      '--mc-core-off-black': p.canvas,
      '--mc-core-rich-black': p.sidebar,
      '--mc-core-grey-6': p.surface,
      '--mc-core-grey-5': surfaceAlt,
      '--mc-core-grey-4': borderSubtle,
      '--mc-core-grey-3': textSecondary,
      '--mc-core-grey-2': p.text,
      '--mc-core-grey-1': p.text,
      '--mc-core-green-5': primary,
      '--mc-core-green-6': primaryActive,
      '--mc-core-green-3': brightLink,
      '--mc-core-green-2': brightLink,
      '--mc-default-focus': primary,
      '--mcdev-font-sans': '"Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif',
      '--mcdev-font-heading': '"Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif'
    };
  }

  /* 将单个主题包编译为带作用域的安全 CSS 文本 */
  function compilePackToCss(pack) {
    if (pack.useStaticRulesOnly) return '';
    const sel = `html[data-mcdev-enabled="true"][data-mcdev-theme="${pack.id}"]`;
    const mergedTokens = Object.assign({}, derivePackTokens(pack), pack.tokens);

    const lines = [];
    lines.push(`${sel} {`);
    lines.push(`  color-scheme: ${pack.scheme};`);
    for (const [k, uri] of Object.entries(pack.assets || {})) {
      lines.push(`  --mcdev-asset-${k}: url("${escapeCssUrl(uri)}");`);
    }
    for (const [k, v] of Object.entries(mergedTokens)) {
      lines.push(`  ${k}: ${v};`);
    }
    lines.push('}');

    /* 为没有手写侧栏规则的极简类自定义包补全漂亮默认侧栏与选中态 */
    if (pack.family === 'minimal') {
      lines.push(`${sel} .sidebar-container .MC_Tabs_tablist_tab, ${sel} .sidebar-container .source-child { width: calc(100% - 24px) !important; margin: 3px 12px !important; padding: 0 12px !important; height: 38px !important; min-height: 38px !important; border-radius: var(--mcdev-radius-md) !important; }`);
      lines.push(`${sel} .sidebar-container .MC_Tabs_tablist_tab:hover, ${sel} .sidebar-container .source-child:hover { background-color: var(--mcdev-nav-item-hover) !important; color: var(--mcdev-text-primary) !important; }`);
      lines.push(`${sel} .sidebar-container .child-item.active .MC_Tabs_tablist_tab, ${sel} .sidebar-container .MC_Tabs_tablist_tab[aria-selected="true"], ${sel} .sidebar-container .MC_Tabs_tablist_tab.active { background-color: var(--mcdev-nav-item-active-bg) !important; color: var(--mcdev-nav-item-active-text) !important; border-color: var(--mcdev-nav-item-active-border, var(--mcdev-primary)) !important; font-weight: 700 !important; }`);
      lines.push(`${sel} .tabs .tab-box .MC_linkListC_tile, ${sel} .tabs .tab-box .tab-item:not(.nav):not(.transparent) { border-radius: var(--mcdev-radius-md) !important; }`);
      lines.push(`${sel} .tabs .tab-box .MC_linkListC_tile.active, ${sel} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) { background-color: var(--mcdev-primary) !important; color: var(--mcdev-text-on-primary) !important; border-color: transparent !important; }`);
      lines.push(`${sel} .tabs .tab-box .MC_linkListC_tile.active *, ${sel} .tabs .tab-box .tab-item.active:not(.nav):not(.transparent) * { color: var(--mcdev-text-on-primary) !important; }`);
      lines.push(`${sel} .theme-card.is-selected { background-color: var(--mcdev-primary-soft) !important; border-color: var(--mcdev-primary) !important; }`);
      lines.push(`${sel} .mcdev-sw-option.is-active { background-color: var(--mcdev-primary-soft) !important; border-color: var(--mcdev-primary) !important; color: var(--mcdev-nav-item-active-text) !important; }`);
    }

    if (pack.extraCss) {
      lines.push(pack.extraCss.replace(/\{\{\s*theme\s*\}\}/g, sel));
    }

    return lines.join('\n');
  }

  function getBuiltinPacksMap() {
    const rawList = Array.isArray(globalScope.MCDEV_BUILTIN_PACKS) ? globalScope.MCDEV_BUILTIN_PACKS : [];
    const map = {};
    for (const raw of rawList) {
      try {
        const pack = validateAndNormalizePack(raw, { allowBuiltinId: true });
        map[pack.id] = pack;
      } catch (_) {}
    }
    return map;
  }

  function getInstalledPacks() {
    return userInstalledPacks.slice();
  }

  function setInstalledPacks(rawList) {
    const next = [];
    const seen = new Set();
    for (const item of Array.isArray(rawList) ? rawList : []) {
      try {
        const pack = validateAndNormalizePack(item, { allowBuiltinId: true });
        if (!seen.has(pack.id)) {
          seen.add(pack.id);
          next.push(pack);
        }
      } catch (_) {}
    }
    userInstalledPacks = next;
    return userInstalledPacks;
  }

  /* 获取当前所有可用主题（核心主题 + 未卸载的预装主题包 + 用户导入主题包） */
  function getActiveThemeRegistry(settings) {
    const rawUninstalled = settings && Array.isArray(settings.uninstalledBuiltinIds)
      ? settings.uninstalledBuiltinIds
      : [];
    const uninstalled = new Set(rawUninstalled);
    const builtinMap = getBuiltinPacksMap();
    const map = {};
    const order = [];

    for (const id of CORE_THEME_IDS) {
      if (id !== 'original' && uninstalled.has(id)) continue;
      map[id] = CORE_THEMES[id];
      order.push(id);
    }

    const userMap = {};
    for (const pack of userInstalledPacks) {
      userMap[pack.id] = pack;
    }

    /* 预装官方可软卸载皮肤包（居家木纹、极简工业、奶油曲奇、橙色警告、贺新春）：若用户导入了同 ID 魔改版则优先使用用户版 */
    for (const id of BUILTIN_PACK_IDS) {
      if (uninstalled.has(id)) continue;
      const pack = userMap[id] || builtinMap[id];
      if (pack) {
        map[id] = pack;
        order.push(id);
      }
    }

    /* 用户自制扩展包 */
    for (const pack of userInstalledPacks) {
      if (BUILTIN_PACK_IDS.includes(pack.id) || CORE_THEME_IDS.includes(pack.id)) continue;
      map[pack.id] = pack;
      order.push(pack.id);
    }

    return { map, order };
  }

  function syncPackStyles(doc) {
    const targetDoc = doc || document;
    if (!targetDoc) return;
    const builtinMap = getBuiltinPacksMap();
    const allPacks = new Map();
    for (const [id, pack] of Object.entries(builtinMap)) allPacks.set(id, pack);
    for (const pack of userInstalledPacks) allPacks.set(pack.id, pack);

    const cssChunks = [];
    for (const pack of allPacks.values()) {
      const compiled = compilePackToCss(pack);
      if (compiled) cssChunks.push(`/* === ThemePack: ${pack.id} === */\n${compiled}`);
    }

    let styleEl = targetDoc.getElementById(PACK_STYLE_ID);
    if (!styleEl) {
      styleEl = targetDoc.createElement('style');
      styleEl.id = PACK_STYLE_ID;
      const parent = targetDoc.head || targetDoc.documentElement;
      if (parent) parent.appendChild(styleEl);
    }
    styleEl.textContent = cssChunks.join('\n\n');
  }

  function buildCustomAccentVars(hex, scheme) {
    const primary = normalizeHexColor(hex, scheme === 'dark' ? DEFAULT_CUSTOM_COLORS['cool-dark'] : DEFAULT_CUSTOM_COLORS.snow);
    const { r, g, b } = hexToRgb(primary);
    const lum = relativeLuminance(primary);
    const onPrimary = lum > 0.56 ? '#141c27' : '#ffffff';

    if (scheme === 'light') {
      const hover = mixHex(primary, '#000000', 0.14);
      const active = mixHex(primary, '#000000', 0.24);
      const softBg = mixHex(primary, '#ffffff', 0.87);
      const navBorder = mixHex(primary, '#ffffff', 0.62);
      const rowHover = mixHex(primary, '#ffffff', 0.93);
      const textSafe = ensureReadableOnLight(primary, 0.24);
      const linkSafe = ensureReadableOnLight(primary, 0.28);
      const linkHover = mixHex(linkSafe, '#000000', 0.2);
      return {
        '--mcdev-primary': primary,
        '--mcdev-primary-hover': hover,
        '--mcdev-primary-active': active,
        '--mcdev-primary-tint': primary,
        '--mcdev-primary-soft': softBg,
        '--mcdev-text-on-primary': onPrimary,
        '--mcdev-link': linkSafe,
        '--mcdev-link-hover': linkHover,
        '--mcdev-success-text': linkSafe,
        '--mcdev-info': primary,
        '--mcdev-info-text': linkSafe,
        '--mcdev-nav-indicator': primary,
        '--mcdev-nav-item-active-bg': softBg,
        '--mcdev-nav-item-active-border': navBorder,
        '--mcdev-nav-item-active-text': textSafe,
        '--mcdev-tab-active-text': textSafe,
        '--mcdev-tab-active-indicator': primary,
        '--mcdev-table-row-hover-bg': rowHover,
        '--mcdev-focus-ring': `rgba(${r}, ${g}, ${b}, 0.26)`,
        '--mcdev-input-focus-border': primary,
        '--mcdev-input-focus-shadow': `0 0 0 3px rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-select-focus-shadow': `0 0 0 3px rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-accent-shadow': `rgba(${r}, ${g}, ${b}, 0.16)`,
        '--mcdev-btn-primary-shadow': `0 2px 6px rgba(${r}, ${g}, ${b}, 0.26)`,
        '--mcdev-btn-primary-hover-shadow': `0 4px 12px rgba(${r}, ${g}, ${b}, 0.32)`,
        '--mc-core-green-5': primary,
        '--mc-core-green-6': hover,
        '--mc-core-green-3': linkSafe,
        '--mc-core-green-2': linkHover,
        '--mc-default-focus': primary
      };
    }

    const hover = lum < 0.35 ? mixHex(primary, '#ffffff', 0.12) : mixHex(primary, '#000000', 0.1);
    const active = mixHex(primary, '#000000', 0.18);
    const brightLink = ensureReadableOnDark(primary, 0.34);
    const brightHover = mixHex(brightLink, '#ffffff', 0.22);
    return {
      '--mcdev-primary': primary,
      '--mcdev-primary-hover': hover,
      '--mcdev-primary-active': active,
      '--mcdev-primary-tint': brightLink,
      '--mcdev-primary-soft': `rgba(${r}, ${g}, ${b}, 0.22)`,
      '--mcdev-text-on-primary': onPrimary,
      '--mcdev-link': brightLink,
      '--mcdev-link-hover': brightHover,
      '--mcdev-success-text': brightLink,
      '--mcdev-info': primary,
      '--mcdev-info-text': brightLink,
      '--mcdev-nav-indicator': primary,
      '--mcdev-tab-active-indicator': primary,
      '--mcdev-focus-ring': primary,
      '--mcdev-input-focus-border': primary,
      '--mcdev-input-focus-shadow': `0 0 0 1px ${primary}`,
      '--mcdev-select-focus-shadow': `0 0 0 1px ${primary}`,
      '--mcdev-accent-shadow': `rgba(${r}, ${g}, ${b}, 0.22)`,
      '--mc-core-green-5': primary,
      '--mc-core-green-6': active,
      '--mc-core-green-3': brightLink,
      '--mc-core-green-2': brightLink,
      '--mc-default-focus': primary
    };
  }

  function clearCustomAccentVars(rootEl) {
    if (!rootEl) return;
    for (const key of CUSTOM_COLOR_VAR_KEYS) {
      rootEl.style.removeProperty(key);
    }
  }

  function getThemeAccent(settings, themeId) {
    const safe = normalizeSettings(settings);
    if (themeId === 'snow') return safe.customColors.snow;
    if (themeId === 'cool-dark') return safe.customColors['cool-dark'];
    const { map } = getActiveThemeRegistry(safe);
    return (map[themeId] && map[themeId].preview && map[themeId].preview.accent) || '#3c8527';
  }

  function normalizeSettings(raw) {
    const src = raw || {};
    const merged = Object.assign({}, DEFAULT_SETTINGS, src);
    merged.enabled = merged.enabled !== false;
    merged.showTopSwitcher = merged.showTopSwitcher !== false;
    merged.pixelHeadingFont = merged.pixelHeadingFont !== false;

    const rawColors = (src.customColors && typeof src.customColors === 'object') ? src.customColors : {};
    const customColors = {
      snow: normalizeHexColor(rawColors.snow, DEFAULT_CUSTOM_COLORS.snow),
      'cool-dark': normalizeHexColor(rawColors['cool-dark'], DEFAULT_CUSTOM_COLORS['cool-dark'])
    };

    const rawUninstalled = Array.isArray(src.uninstalledBuiltinIds) ? src.uninstalledBuiltinIds : [];
    const uninstalledBuiltinIds = [...new Set(rawUninstalled.filter((id) => REMOVABLE_BUILTIN_IDS.includes(id)))];

    const rawPrivacy = (src.privacy && typeof src.privacy === 'object') ? src.privacy : {};
    const privacy = {
      hideIncome: rawPrivacy.hideIncome === true,
      hideComponent: rawPrivacy.hideComponent === true,
      hideSensitive: rawPrivacy.hideSensitive === true
    };

    let chosen = src.theme || src.fixedTheme || DEFAULT_SETTINGS.theme;
    if (LEGACY_THEME_MAP[chosen]) chosen = LEGACY_THEME_MAP[chosen];

    const tempSafe = {
      enabled: merged.enabled,
      theme: DEFAULT_SETTINGS.theme,
      showTopSwitcher: merged.showTopSwitcher,
      pixelHeadingFont: merged.pixelHeadingFont,
      customColors,
      uninstalledBuiltinIds,
      privacy
    };
    const { map, order } = getActiveThemeRegistry(tempSafe);
    if (map[chosen]) {
      tempSafe.theme = chosen;
    } else if (map[DEFAULT_SETTINGS.theme]) {
      tempSafe.theme = DEFAULT_SETTINGS.theme;
    } else {
      tempSafe.theme = order.find((id) => id !== 'original') || 'original';
    }
    return tempSafe;
  }

  function injectWoodAssetVars(rootEl) {
    if (!rootEl || typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.getURL) return;
    if (rootEl.dataset.mcdevWoodAssetsReady === '1') return;
    rootEl.style.setProperty(
      '--mcdev-wood-cartoon-tex',
      `url("${chrome.runtime.getURL('src/assets/wood-cartoon-h.svg')}")`
    );
    rootEl.dataset.mcdevWoodAssetsReady = '1';
  }

  function applyPrivacyAttributesToRoot(rootEl, safe) {
    if (!rootEl || !safe || !safe.privacy) return;
    rootEl.setAttribute('data-mcdev-privacy-income', safe.privacy.hideIncome ? 'true' : 'false');
    rootEl.setAttribute('data-mcdev-privacy-component', safe.privacy.hideComponent ? 'true' : 'false');
    rootEl.setAttribute('data-mcdev-privacy-sensitive', safe.privacy.hideSensitive ? 'true' : 'false');
  }

  function applyThemeToRoot(rootEl, settings) {
    if (!rootEl) return null;
    injectWoodAssetVars(rootEl);
    syncPackStyles(rootEl.ownerDocument || document);
    const safe = normalizeSettings(settings);
    applyPrivacyAttributesToRoot(rootEl, safe);
    if (!safe.enabled || safe.theme === 'original') {
      clearCustomAccentVars(rootEl);
      rootEl.removeAttribute('data-mcdev-scheme');
      rootEl.removeAttribute('data-mcdev-family');
      rootEl.removeAttribute('data-mcdev-pixel-font');
      rootEl.setAttribute('data-mcdev-enabled', 'false');
      if (safe.theme === 'original') {
        rootEl.setAttribute('data-mcdev-theme', 'original');
      } else {
        rootEl.removeAttribute('data-mcdev-theme');
      }
      return null;
    }

    const { map } = getActiveThemeRegistry(safe);
    const meta = map[safe.theme] || CORE_THEMES.oreui;
    rootEl.setAttribute('data-mcdev-enabled', 'true');
    rootEl.setAttribute('data-mcdev-theme', meta.id);
    rootEl.setAttribute('data-mcdev-scheme', meta.scheme);
    rootEl.setAttribute('data-mcdev-family', meta.family);
    rootEl.setAttribute(
      'data-mcdev-pixel-font',
      safe.pixelHeadingFont && meta.family === 'oreui' ? 'true' : 'false'
    );

    if (meta.customizable) {
      const vars = buildCustomAccentVars(safe.customColors[meta.id], meta.scheme);
      for (const [k, v] of Object.entries(vars)) {
        rootEl.style.setProperty(k, v);
      }
    } else {
      clearCustomAccentVars(rootEl);
    }

    return meta;
  }

  globalScope.MCDEV_OREUI = {
    STORAGE_KEY,
    LOCAL_CACHE_KEY,
    PACKS_STORAGE_KEY,
    PACKS_CACHE_KEY,
    CORE_THEME_IDS,
    BUILTIN_PACK_IDS,
    REMOVABLE_BUILTIN_IDS,
    DEFAULT_SETTINGS,
    DEFAULT_PRIVACY,
    DEFAULT_CUSTOM_COLORS,
    PRESET_COLORS,
    normalizeHexColor,
    computePrivacyMaskFromRgb,
    computePrivacyMaskHex,
    validateAndNormalizePack,
    getInstalledPacks,
    setInstalledPacks,
    getActiveThemeRegistry,
    syncPackStyles,
    normalizeSettings,
    getThemeAccent,
    applyThemeToRoot
  };
})(globalThis);
