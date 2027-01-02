/* Edge / Chrome 扩展 Popup 交互逻辑：主题切换、极简白/黑自定义配色与主题包导入/卸载/恢复。 */
(function initPopup() {
  'use strict';

  const core = globalThis.MCDEV_OREUI;
  const pickerLib = globalThis.MCDEV_COLOR_PICKER;

  const toggleEnabled = document.getElementById('toggle-enabled');
  const toggleTopSwitcher = document.getElementById('toggle-top-switcher');
  const togglePrivacyIncome = document.getElementById('toggle-privacy-income');
  const togglePrivacyComponent = document.getElementById('toggle-privacy-component');
  const togglePrivacySensitive = document.getElementById('toggle-privacy-sensitive');
  const privacyToggleAllBtn = document.getElementById('privacy-toggle-all');
  const popupBody = document.getElementById('popup-body');
  const themeList = document.getElementById('theme-list');
  const accentSection = document.getElementById('accent-section');
  const accentRow = document.getElementById('accent-row');
  const accentPickerSlot = document.getElementById('accent-picker-slot');
  const accentReset = document.getElementById('accent-reset');
  const importPackBtn = document.getElementById('import-pack-btn');
  const importPackInput = document.getElementById('import-pack-input');
  const restoreBuiltinBtn = document.getElementById('restore-builtin-btn');
  const packNotice = document.getElementById('pack-notice');
  const confirmOverlay = document.getElementById('confirm-overlay');
  const confirmDesc = document.getElementById('confirm-desc');
  const confirmCancel = document.getElementById('confirm-cancel');
  const confirmOk = document.getElementById('confirm-ok');

  let state = core.normalizeSettings(core.DEFAULT_SETTINGS);
  let syncTimer = null;
  let noticeTimer = null;
  let pendingUninstallId = null;
  let expandedDescId = null;
  let isCustomPickerOpen = false;
  let pickerInstance = null;

  function showNotice(text, isError) {
    packNotice.textContent = text;
    packNotice.className = 'pack-notice is-visible' + (isError ? ' is-error' : '');
    if (noticeTimer) clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => {
      packNotice.classList.remove('is-visible');
    }, 3200);
  }

  function flushSync() {
    syncTimer = null;
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.set({ [core.STORAGE_KEY]: state });
    }
  }

  function savePacks(packs) {
    const clean = core.setInstalledPacks(packs);
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [core.PACKS_STORAGE_KEY]: clean });
    }
  }

  function saveState(patch, delayMs) {
    const merged = Object.assign({}, state, patch);
    if (patch && patch.customColors) {
      merged.customColors = Object.assign({}, state.customColors, patch.customColors);
    }
    if (patch && patch.privacy) {
      merged.privacy = Object.assign({}, state.privacy, patch.privacy);
    }
    state = core.normalizeSettings(merged);
    render();
    if (syncTimer) clearTimeout(syncTimer);
    if (delayMs) {
      syncTimer = setTimeout(flushSync, delayMs);
    } else {
      flushSync();
    }
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const pack = core.validateAndNormalizePack(parsed);
        const nextPacks = core.getInstalledPacks().filter((p) => p.id !== pack.id);
        nextPacks.push(pack);
        savePacks(nextPacks);

        const nextUninstalled = (state.uninstalledBuiltinIds || []).filter((id) => id !== pack.id);
        saveState({ enabled: true, theme: pack.id, uninstalledBuiltinIds: nextUninstalled });
        showNotice(`已导入并启用：${pack.name}`, false);
      } catch (err) {
        showNotice('导入失败：' + (err && err.message ? err.message : '主题包格式无效'), true);
      }
    };
    reader.onerror = () => showNotice('读取主题包文件失败', true);
    reader.readAsText(file, 'utf-8');
  }

  function openUninstallConfirm(themeId) {
    const { map } = core.getActiveThemeRegistry(state);
    const meta = map[themeId];
    if (!meta || !meta.removable) return;
    pendingUninstallId = themeId;
    const hint = core.REMOVABLE_BUILTIN_IDS.includes(themeId)
      ? '卸载后可随时点击右上角「恢复」找回。'
      : '卸载后如需再次使用，需重新导入主题文件。';
    confirmDesc.textContent = `确定要卸载「${meta.name}」吗？${hint}`;
    confirmOverlay.classList.add('is-open');
    confirmOverlay.setAttribute('aria-hidden', 'false');
  }

  function closeUninstallConfirm() {
    pendingUninstallId = null;
    confirmOverlay.classList.remove('is-open');
    confirmOverlay.setAttribute('aria-hidden', 'true');
  }

  function executeUninstall(themeId) {
    const { map } = core.getActiveThemeRegistry(state);
    const meta = map[themeId];
    if (!meta || !meta.removable) return;

    const nextPacks = core.getInstalledPacks().filter((p) => p.id !== themeId);
    savePacks(nextPacks);

    const nextUninstalled = new Set(state.uninstalledBuiltinIds || []);
    if (core.REMOVABLE_BUILTIN_IDS.includes(themeId)) {
      nextUninstalled.add(themeId);
    }

    const patch = { uninstalledBuiltinIds: [...nextUninstalled] };
    if (expandedDescId === themeId) expandedDescId = null;
    if (state.theme === themeId) {
      patch.theme = core.DEFAULT_SETTINGS.theme;
      patch.enabled = true;
    }
    saveState(patch);
    showNotice(`已卸载：${meta.name}`, false);
  }

  function buildMiniPreview(preview, accentHex) {
    const box = document.createElement('div');
    box.className = 'mini-preview';

    const head = document.createElement('div');
    head.className = 'mp-head';
    head.style.backgroundColor = preview.header;

    const side = document.createElement('div');
    side.className = 'mp-side';
    side.style.backgroundColor = preview.sidebar;

    const main = document.createElement('div');
    main.className = 'mp-main';
    main.style.backgroundColor = preview.canvas;

    const card = document.createElement('div');
    card.className = 'mp-card';
    card.style.backgroundColor = preview.card;

    const btn = document.createElement('div');
    btn.className = 'mp-btn';
    btn.style.backgroundColor = accentHex || preview.accent;

    card.appendChild(btn);
    main.appendChild(card);
    box.appendChild(head);
    box.appendChild(side);
    box.appendChild(main);
    return box;
  }

  function renderThemeList() {
    themeList.textContent = '';
    const { map, order } = core.getActiveThemeRegistry(state);

    for (const id of order) {
      const meta = map[id];
      const isSelected = (!state.enabled && id === 'original')
        || (state.enabled && state.theme === id);
      const isDescOpen = expandedDescId === id;

      const item = document.createElement('div');
      item.className = 'theme-item' + (isDescOpen ? ' is-desc-open' : '');

      const row = document.createElement('div');
      row.className = 'theme-row';

      const card = document.createElement('button');
      card.type = 'button';
      card.dataset.themeId = id;
      card.className = 'theme-card' + (isSelected ? ' is-selected' : '');
      card.appendChild(buildMiniPreview(meta.preview, core.getThemeAccent(state, id)));

      const name = document.createElement('span');
      name.className = 'theme-name';
      name.textContent = meta.name;
      card.appendChild(name);

      if (isSelected) {
        const check = document.createElement('span');
        check.className = 'theme-check';
        check.textContent = '✓';
        card.appendChild(check);
      }

      card.addEventListener('click', () => {
        saveState({ enabled: true, theme: id });
      });
      row.appendChild(card);

      if (meta.removable) {
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'theme-remove';
        del.dataset.removeThemeId = id;
        del.title = `卸载「${meta.name}」`;
        del.textContent = '×';
        del.addEventListener('click', (event) => {
          event.stopPropagation();
          openUninstallConfirm(id);
        });
        row.appendChild(del);
      }

      const descToggle = document.createElement('button');
      descToggle.type = 'button';
      descToggle.className = 'theme-desc-toggle' + (isDescOpen ? ' is-open' : '');
      descToggle.dataset.descThemeId = id;
      descToggle.title = isDescOpen ? '收起主题描述' : '查看主题描述';
      descToggle.setAttribute('aria-expanded', isDescOpen ? 'true' : 'false');
      descToggle.textContent = '▾';
      descToggle.addEventListener('click', (event) => {
        event.stopPropagation();
        const nextOpen = expandedDescId === id ? null : id;
        expandedDescId = nextOpen;
        renderThemeList();
        if (nextOpen) {
          const openEl = themeList.querySelector('.theme-item.is-desc-open');
          if (openEl && typeof openEl.scrollIntoView === 'function') {
            openEl.scrollIntoView({ block: 'nearest' });
          }
        }
      });
      row.appendChild(descToggle);

      item.appendChild(row);

      const descPanel = document.createElement('div');
      descPanel.className = 'theme-desc-panel';
      const descText = document.createElement('div');
      descText.className = 'theme-desc-text';
      descText.textContent = meta.description || '用户导入的自定义主题包。';
      descPanel.appendChild(descText);

      const metaParts = [];
      if (meta.version) metaParts.push('v' + meta.version);
      if (meta.author) metaParts.push(meta.author);
      if (metaParts.length > 0) {
        const metaEl = document.createElement('div');
        metaEl.className = 'theme-desc-meta';
        metaEl.textContent = metaParts.join(' · ');
        descPanel.appendChild(metaEl);
      }
      item.appendChild(descPanel);

      themeList.appendChild(item);
    }

    const hasUninstalled = (state.uninstalledBuiltinIds || []).length > 0;
    restoreBuiltinBtn.classList.toggle('is-hidden', !hasUninstalled);
  }

  function ensureCustomPicker(initialHex) {
    if (!pickerLib || !accentPickerSlot) return;
    if (!pickerInstance) {
      pickerInstance = pickerLib.createColorPicker({
        initialHex,
        onChange(hex) {
          const activeTheme = state.enabled ? state.theme : 'original';
          const { map } = core.getActiveThemeRegistry(state);
          if (map[activeTheme]?.customizable) {
            saveState({ customColors: { [activeTheme]: hex } }, 160);
          }
        }
      });
      accentPickerSlot.textContent = '';
      accentPickerSlot.appendChild(pickerInstance.el);
    } else {
      pickerInstance.setHex(initialHex);
    }
  }

  function renderAccentPicker() {
    const activeTheme = state.enabled ? state.theme : 'original';
    const { map } = core.getActiveThemeRegistry(state);
    const meta = map[activeTheme];
    const visible = !!(meta && meta.customizable);
    accentSection.classList.toggle('is-visible', visible);
    if (!visible) {
      isCustomPickerOpen = false;
      if (accentPickerSlot) accentPickerSlot.classList.remove('is-open');
      return;
    }

    const currentHex = state.customColors[activeTheme];
    const defaultHex = core.DEFAULT_CUSTOM_COLORS[activeTheme];

    accentReset.classList.toggle('is-default', currentHex === defaultHex);
    accentRow.textContent = '';

    const triggerBtn = document.createElement('button');
    triggerBtn.type = 'button';
    triggerBtn.id = 'custom-color-toggle';
    triggerBtn.className = 'accent-trigger' + (isCustomPickerOpen ? ' is-open' : '');
    triggerBtn.title = isCustomPickerOpen ? '收起调色板' : '打开自定义调色板';

    const left = document.createElement('span');
    left.className = 'accent-trigger-left';
    const swatch = document.createElement('span');
    swatch.className = 'accent-swatch';
    swatch.style.backgroundColor = currentHex;
    const hexLabel = document.createElement('span');
    hexLabel.className = 'accent-hex';
    hexLabel.textContent = currentHex.toUpperCase();
    left.appendChild(swatch);
    left.appendChild(hexLabel);

    const caret = document.createElement('span');
    caret.className = 'accent-trigger-caret';
    caret.textContent = isCustomPickerOpen ? '收起 ▴' : '调色板 ▾';

    triggerBtn.appendChild(left);
    triggerBtn.appendChild(caret);
    triggerBtn.addEventListener('click', () => {
      isCustomPickerOpen = !isCustomPickerOpen;
      renderAccentPicker();
    });
    accentRow.appendChild(triggerBtn);

    if (accentPickerSlot) {
      accentPickerSlot.classList.toggle('is-open', isCustomPickerOpen);
      if (isCustomPickerOpen) {
        ensureCustomPicker(currentHex);
      }
    }
  }

  function renderPrivacyControls() {
    const p = state.privacy || core.DEFAULT_PRIVACY;
    if (togglePrivacyIncome) togglePrivacyIncome.checked = !!p.hideIncome;
    if (togglePrivacyComponent) togglePrivacyComponent.checked = !!p.hideComponent;
    if (togglePrivacySensitive) togglePrivacySensitive.checked = !!p.hideSensitive;
    if (privacyToggleAllBtn) {
      const anyOn = !!(p.hideIncome || p.hideComponent || p.hideSensitive);
      privacyToggleAllBtn.textContent = anyOn ? '全部关闭' : '一键全开';
      privacyToggleAllBtn.classList.toggle('is-active', anyOn);
    }
  }

  function render() {
    core.applyThemeToRoot(document.documentElement, state);

    toggleEnabled.checked = state.enabled;
    toggleTopSwitcher.checked = state.showTopSwitcher;
    popupBody.classList.toggle('is-paused', !state.enabled);

    renderThemeList();
    renderAccentPicker();
    renderPrivacyControls();
  }

  importPackBtn.addEventListener('click', () => {
    importPackInput.click();
  });

  importPackInput.addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) handleImportFile(file);
    event.target.value = '';
  });

  restoreBuiltinBtn.addEventListener('click', () => {
    saveState({ uninstalledBuiltinIds: [] });
    showNotice('已恢复内置主题包', false);
  });

  confirmCancel.addEventListener('click', closeUninstallConfirm);
  confirmOverlay.addEventListener('click', (event) => {
    if (event.target === confirmOverlay) closeUninstallConfirm();
  });
  confirmOk.addEventListener('click', () => {
    const targetId = pendingUninstallId;
    closeUninstallConfirm();
    if (targetId) executeUninstall(targetId);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && pendingUninstallId) closeUninstallConfirm();
  });

  accentReset.addEventListener('click', () => {
    const activeTheme = state.theme;
    const { map } = core.getActiveThemeRegistry(state);
    if (map[activeTheme]?.customizable) {
      saveState({ customColors: { [activeTheme]: core.DEFAULT_CUSTOM_COLORS[activeTheme] } });
    }
  });

  toggleEnabled.addEventListener('change', () => {
    saveState({ enabled: toggleEnabled.checked });
  });

  toggleTopSwitcher.addEventListener('change', () => {
    saveState({ showTopSwitcher: toggleTopSwitcher.checked });
  });

  if (togglePrivacyIncome) {
    togglePrivacyIncome.addEventListener('change', () => {
      saveState({ privacy: { hideIncome: togglePrivacyIncome.checked } });
    });
  }

  if (togglePrivacyComponent) {
    togglePrivacyComponent.addEventListener('change', () => {
      saveState({ privacy: { hideComponent: togglePrivacyComponent.checked } });
    });
  }

  if (togglePrivacySensitive) {
    togglePrivacySensitive.addEventListener('change', () => {
      saveState({ privacy: { hideSensitive: togglePrivacySensitive.checked } });
    });
  }

  if (privacyToggleAllBtn) {
    privacyToggleAllBtn.addEventListener('click', () => {
      const p = state.privacy || core.DEFAULT_PRIVACY;
      const nextVal = !(p.hideIncome || p.hideComponent || p.hideSensitive);
      saveState({
        privacy: {
          hideIncome: nextVal,
          hideComponent: nextVal,
          hideSensitive: nextVal
        }
      });
    });
  }

  if (typeof chrome !== 'undefined' && chrome.storage) {
    const loadSync = () => {
      if (!chrome.storage.sync) {
        render();
        return;
      }
      chrome.storage.sync.get([core.STORAGE_KEY], (result) => {
        state = core.normalizeSettings(result && result[core.STORAGE_KEY]);
        render();
      });
    };

    if (chrome.storage.local) {
      chrome.storage.local.get([core.PACKS_STORAGE_KEY], (res) => {
        core.setInstalledPacks(res && res[core.PACKS_STORAGE_KEY]);
        loadSync();
      });
    } else {
      loadSync();
    }
  } else {
    render();
  }
})();
