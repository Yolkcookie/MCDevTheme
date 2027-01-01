/* 文档首帧前同步应用缓存主题与自定义主题包，彻底消除刷新时的原版样式闪烁。 */
(function applyEarlyTheme() {
  'use strict';

  const core = globalThis.MCDEV_OREUI;
  if (!core) return;

  function readCachedPacks() {
    try {
      const raw = localStorage.getItem(core.PACKS_CACHE_KEY);
      if (raw) core.setInstalledPacks(JSON.parse(raw));
    } catch (_) {}
  }

  function readCachedSettings() {
    try {
      const raw = localStorage.getItem(core.LOCAL_CACHE_KEY);
      if (raw) return core.normalizeSettings(JSON.parse(raw));
    } catch (_) {}
    return core.normalizeSettings(core.DEFAULT_SETTINGS);
  }

  function writeCachedSettings(settings) {
    try {
      localStorage.setItem(core.LOCAL_CACHE_KEY, JSON.stringify(settings));
    } catch (_) {}
  }

  function writeCachedPacks(packs) {
    try {
      localStorage.setItem(core.PACKS_CACHE_KEY, JSON.stringify(packs));
    } catch (_) {}
  }

  readCachedPacks();
  const initial = readCachedSettings();
  core.applyThemeToRoot(document.documentElement, initial);

  if (typeof chrome !== 'undefined' && chrome.storage) {
    if (chrome.storage.local) {
      chrome.storage.local.get([core.PACKS_STORAGE_KEY], (res) => {
        if (chrome.runtime && chrome.runtime.lastError) return;
        const packs = core.setInstalledPacks(res && res[core.PACKS_STORAGE_KEY]);
        writeCachedPacks(packs);
        if (document.documentElement.dataset.mcdevUserTouched === '1') {
          core.syncPackStyles(document);
          return;
        }
        const latest = readCachedSettings();
        core.applyThemeToRoot(document.documentElement, latest);
      });
    }
    if (chrome.storage.sync) {
      chrome.storage.sync.get([core.STORAGE_KEY], (result) => {
        if (chrome.runtime && chrome.runtime.lastError) return;
        if (document.documentElement.dataset.mcdevUserTouched === '1') return;
        const latest = core.normalizeSettings(result && result[core.STORAGE_KEY]);
        writeCachedSettings(latest);
        core.applyThemeToRoot(document.documentElement, latest);
      });
    }
  }
})();
