/* 运行时主题同步与顶栏快捷主题切换器（支持自定义配色与主题包导入/卸载/恢复）。 */
(function initMcDevContent() {
  'use strict';

  const core = globalThis.MCDEV_OREUI;
  const pickerLib = globalThis.MCDEV_COLOR_PICKER;
  const privacyLib = globalThis.MCDEV_PRIVACY;
  if (!core) return;

  const PRIVACY_ITEMS = [
    { key: 'hideIncome', label: '隐藏收益数据', title: '纯色块遮盖首页收益、下载及收益/数据分析指标' },
    { key: 'hideComponent', label: '隐藏组件信息', title: '纯色块遮盖组件名称、组件 ID 与模组码等标识' },
    { key: 'hideSensitive', label: '隐藏敏感资料', title: '纯色块遮盖开发者头像、个人姓名、总收益、银行卡号等敏感资料' }
  ];

  const SWITCHER_ID = 'mcdev-oreui-switcher';
  let currentSettings = core.normalizeSettings(core.DEFAULT_SETTINGS);
  let hasLocalMutation = false;
  let pendingSyncWrites = 0;
  let syncFlushTimer = null;
  let noticeTimer = null;
  let pendingUninstallId = null;
  let expandedDescId = null;
  let isCustomPickerOpen = false;
  let pickerInstance = null;

  function saveCache(settings) {
    try {
      localStorage.setItem(core.LOCAL_CACHE_KEY, JSON.stringify(settings));
    } catch (_) {}
  }

  function savePacksCache(packs) {
    try {
      localStorage.setItem(core.PACKS_CACHE_KEY, JSON.stringify(packs));
    } catch (_) {}
  }

  function flushSyncStorage() {
    syncFlushTimer = null;
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.sync) return;
    const payload = currentSettings;
    pendingSyncWrites += 1;
    chrome.storage.sync.set({ [core.STORAGE_KEY]: payload }, () => {
      pendingSyncWrites = Math.max(0, pendingSyncWrites - 1);
    });
  }

  function persistPacks(packs) {
    const clean = core.setInstalledPacks(packs);
    savePacksCache(clean);
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [core.PACKS_STORAGE_KEY]: clean });
    }
  }

  function persistSettings(patch, syncDelayMs) {
    const merged = Object.assign({}, currentSettings, patch);
    if (patch && patch.customColors) {
      merged.customColors = Object.assign({}, currentSettings.customColors, patch.customColors);
    }
    if (patch && patch.privacy) {
      merged.privacy = Object.assign({}, currentSettings.privacy, patch.privacy);
    }
    const next = core.normalizeSettings(merged);
    currentSettings = next;
    hasLocalMutation = true;
    document.documentElement.dataset.mcdevUserTouched = '1';
    saveCache(next);
    applyAndRefreshUI();
    if (syncFlushTimer) clearTimeout(syncFlushTimer);
    if (syncDelayMs === 0) {
      flushSyncStorage();
    } else {
      syncFlushTimer = setTimeout(flushSyncStorage, syncDelayMs || 140);
    }
  }

  function showPanelNotice(root, message, isError) {
    const notice = root && root.querySelector('.mcdev-sw-notice');
    if (!notice) return;
    notice.textContent = message;
    notice.className = 'mcdev-sw-notice is-visible' + (isError ? ' is-error' : '');
    if (noticeTimer) clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => {
      notice.classList.remove('is-visible');
    }, 3200);
  }

  function handleImportPackFile(root, file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const pack = core.validateAndNormalizePack(parsed);
        const existing = core.getInstalledPacks().filter((p) => p.id !== pack.id);
        existing.push(pack);
        persistPacks(existing);

        const nextUninstalled = (currentSettings.uninstalledBuiltinIds || []).filter((id) => id !== pack.id);
        persistSettings({ enabled: true, theme: pack.id, uninstalledBuiltinIds: nextUninstalled }, 50);
        showPanelNotice(root, `已安装并切换：${pack.name}`, false);
      } catch (err) {
        showPanelNotice(root, '导入失败：' + (err && err.message ? err.message : 'JSON 格式无效'), true);
      }
    };
    reader.onerror = () => {
      showPanelNotice(root, '读取主题文件失败', true);
    };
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
    textEl.textContent = `确认卸载「${meta.name}」吗？`;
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

    const nextPacks = core.getInstalledPacks().filter((p) => p.id !== themeId);
    persistPacks(nextPacks);

    const nextUninstalled = new Set(currentSettings.uninstalledBuiltinIds || []);
    if (core.REMOVABLE_BUILTIN_IDS.includes(themeId)) {
      nextUninstalled.add(themeId);
    }

    const patch = { uninstalledBuiltinIds: [...nextUninstalled] };
    if (expandedDescId === themeId) expandedDescId = null;
    if (currentSettings.theme === themeId) {
      patch.theme = core.DEFAULT_SETTINGS.theme;
      patch.enabled = true;
    }
    persistSettings(patch, 0);
    showPanelNotice(root, `已卸载主题：${meta.name}`, false);
  }

  function handleRestoreBuiltins(root) {
    persistSettings({ uninstalledBuiltinIds: [] }, 50);
    showPanelNotice(root, '已恢复全部预装皮肤', false);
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

  // 与扩展 Popup 同款的程序动态生成迷你界面缩略图
  function buildMiniPreview(preview, accentHex, isTrigger) {
    const wrap = document.createElement('span');
    wrap.className = 'mcdev-sw-mini' + (isTrigger ? ' is-trigger' : '');
    wrap.setAttribute('aria-hidden', 'true');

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
    wrap.appendChild(head);
    wrap.appendChild(side);
    wrap.appendChild(main);
    return wrap;
  }

  function updateTriggerPreview(root, settings) {
    const host = root.querySelector('.mcdev-sw-trigger-icon');
    if (!host) return;
    const meta = getActiveThemeMeta(settings);
    if (!meta) return;
    const accentColor = core.getThemeAccent(settings, meta.id);
    host.textContent = '';
    host.appendChild(buildMiniPreview(meta.preview, accentColor, true));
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
      del.title = `卸载「${meta.name}」`;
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
            persistSettings({ customColors: { [tid]: hex } }, 180);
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
    if (resetBtn) {
      resetBtn.classList.toggle('is-default', currentHex === defaultHex);
    }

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
    if (triggerLabel) {
      triggerLabel.textContent = getTriggerLabel(currentSettings);
    }

    const enableCheckbox = root.querySelector('.mcdev-sw-enable-input');
    if (enableCheckbox) {
      enableCheckbox.checked = currentSettings.enabled;
    }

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
      const hasUninstalled = (currentSettings.uninstalledBuiltinIds || []).length > 0;
      restoreBtn.classList.toggle('is-visible', hasUninstalled);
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
      dot.title = activeCount > 0 ? `隐私防护已开启（${activeCount}/3）` : '';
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

    const iconHost = document.createElement('span');
    iconHost.className = 'mcdev-sw-trigger-icon';
    iconHost.style.display = 'inline-flex';
    iconHost.style.alignItems = 'center';
    const label = document.createElement('span');
    label.className = 'mcdev-sw-label';
    const privacyDot = document.createElement('span');
    privacyDot.className = 'mcdev-sw-privacy-dot';
    privacyDot.setAttribute('aria-hidden', 'true');
    const caret = document.createElement('span');
    caret.className = 'mcdev-sw-caret';
    caret.textContent = '▾';

    trigger.appendChild(iconHost);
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
        persistSettings({ privacy: { [item.key]: cb.checked } }, 40);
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
        if (!map[nextId]?.customizable) {
          root.classList.remove('is-open');
        }
        return;
      }

      const colorDot = event.target.closest('.mcdev-sw-color-dot');
      if (colorDot && colorDot.dataset.accentHex) {
        const tid = currentSettings.theme;
        const { map } = core.getActiveThemeRegistry(currentSettings);
        if (map[tid]?.customizable) {
          persistSettings({ customColors: { [tid]: colorDot.dataset.accentHex } });
        }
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
        if (map[tid]?.customizable) {
          persistSettings({ customColors: { [tid]: core.DEFAULT_CUSTOM_COLORS[tid] } });
        }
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
        }, 40);
        return;
      }

      if (event.target.closest('.mcdev-sw-import')) {
        fileInput.click();
        return;
      }

      if (event.target.closest('.mcdev-sw-restore')) {
        handleRestoreBuiltins(root);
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
    if (!switcher) {
      switcher = createSwitcherElement();
    }
    if (switcher.parentElement !== rightMenu) {
      rightMenu.insertBefore(switcher, rightMenu.firstChild);
    }
    renderSwitcherContent(switcher);
  }

  function applyAndRefreshUI() {
    core.applyThemeToRoot(document.documentElement, currentSettings);
    if (privacyLib && typeof privacyLib.sync === 'function') {
      privacyLib.sync(currentSettings);
    }
    const switcher = document.getElementById(SWITCHER_ID);
    if (switcher) {
      renderSwitcherContent(switcher);
    } else {
      ensureSwitcherMounted();
    }
  }

  function loadSettings() {
    try {
      const cachedPacks = localStorage.getItem(core.PACKS_CACHE_KEY);
      if (cachedPacks) core.setInstalledPacks(JSON.parse(cachedPacks));
    } catch (_) {}

    try {
      const cached = localStorage.getItem(core.LOCAL_CACHE_KEY);
      if (cached) {
        currentSettings = core.normalizeSettings(JSON.parse(cached));
      }
    } catch (_) {}

    if (typeof chrome !== 'undefined' && chrome.storage) {
      const loadSync = () => {
        if (!chrome.storage.sync) {
          applyAndRefreshUI();
          return;
        }
        chrome.storage.sync.get([core.STORAGE_KEY], (result) => {
          if (chrome.runtime && chrome.runtime.lastError) return;
          if (hasLocalMutation) return;
          currentSettings = core.normalizeSettings(result && result[core.STORAGE_KEY]);
          saveCache(currentSettings);
          applyAndRefreshUI();
        });
      };

      if (chrome.storage.local) {
        chrome.storage.local.get([core.PACKS_STORAGE_KEY], (res) => {
          if (!(chrome.runtime && chrome.runtime.lastError)) {
            const packs = core.setInstalledPacks(res && res[core.PACKS_STORAGE_KEY]);
            savePacksCache(packs);
          }
          loadSync();
        });
      } else {
        loadSync();
      }
    } else {
      applyAndRefreshUI();
    }
  }

  /* 监听 Popup 或其他标签页对配置与自定义主题包的修改 */
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'local' && changes[core.PACKS_STORAGE_KEY]) {
        const packs = core.setInstalledPacks(changes[core.PACKS_STORAGE_KEY].newValue);
        savePacksCache(packs);
        currentSettings = core.normalizeSettings(currentSettings);
        applyAndRefreshUI();
        return;
      }
      if (areaName === 'sync' && changes[core.STORAGE_KEY]) {
        if (syncFlushTimer || pendingSyncWrites > 0) return;
        currentSettings = core.normalizeSettings(changes[core.STORAGE_KEY].newValue);
        saveCache(currentSettings);
        applyAndRefreshUI();
      }
    });
  }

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
        if (pendingUninstallId) {
          closeUninstallConfirm(switcher);
        } else {
          switcher.classList.remove('is-open');
        }
      }
    }
  });

  const observer = new MutationObserver(() => {
    const rightMenu = document.querySelector('.navbar .right-menu');
    if (rightMenu && !document.getElementById(SWITCHER_ID)) {
      ensureSwitcherMounted();
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }

  loadSettings();
  ensureSwitcherMounted();
})();
