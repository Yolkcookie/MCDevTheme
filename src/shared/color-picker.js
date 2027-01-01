/* 自研跨平台专业调色板组件（HSV 2D画布 + 色相条 + 明度条 + R/G/B/V 实时联动），彻底替代原生 input[type=color]，避免弹窗失焦关闭与手机端弹出固定色块。 */
(function initMcDevColorPicker(globalScope) {
  'use strict';

  let lastDragEndAt = 0;

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function hexToRgb(hex) {
    const raw = typeof hex === 'string' ? hex.trim().replace(/^#/, '') : '';
    const full = raw.length === 3
      ? raw[0] + raw[0] + raw[1] + raw[1] + raw[2] + raw[2]
      : (/^[0-9a-fA-F]{6}$/.test(raw) ? raw : '4a90e2');
    return {
      r: parseInt(full.slice(0, 2), 16),
      g: parseInt(full.slice(2, 4), 16),
      b: parseInt(full.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
    return '#' + toHex(r) + toHex(g) + toHex(b);
  }

  function rgbToHsv(r, g, b) {
    const rn = clamp(r, 0, 255) / 255;
    const gn = clamp(g, 0, 255) / 255;
    const bn = clamp(b, 0, 255) / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === rn) h = 60 * (((gn - bn) / d) % 6);
      else if (max === gn) h = 60 * ((bn - rn) / d + 2);
      else h = 60 * ((rn - gn) / d + 4);
    }
    if (h < 0) h += 360;
    const s = max === 0 ? 0 : (d / max) * 100;
    const v = max * 100;
    return { h, s, v };
  }

  function hsvToRgb(h, s, v) {
    const hn = ((h % 360) + 360) % 360;
    const sn = clamp(s, 0, 100) / 100;
    const vn = clamp(v, 0, 100) / 100;
    const c = vn * sn;
    const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    const m = vn - c;
    let r1 = 0;
    let g1 = 0;
    let b1 = 0;
    if (hn < 60) [r1, g1, b1] = [c, x, 0];
    else if (hn < 120) [r1, g1, b1] = [x, c, 0];
    else if (hn < 180) [r1, g1, b1] = [0, c, x];
    else if (hn < 240) [r1, g1, b1] = [0, x, c];
    else if (hn < 300) [r1, g1, b1] = [x, 0, c];
    else [r1, g1, b1] = [c, 0, x];
    return {
      r: Math.round((r1 + m) * 255),
      g: Math.round((g1 + m) * 255),
      b: Math.round((b1 + m) * 255)
    };
  }

  /* 拖拽结束 180ms 内阻止外层面板被误判为“点击空白处”而关闭 */
  function isRecentlyDragging() {
    return Date.now() - lastDragEndAt < 180;
  }

  function bindDragTrack(el, onRatio) {
    let dragging = false;

    const handlePoint = (clientX, clientY) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = clamp((clientX - rect.left) / rect.width, 0, 1);
      const ry = clamp((clientY - rect.top) / rect.height, 0, 1);
      onRatio(rx, ry);
    };

    el.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      event.stopPropagation();
      dragging = true;
      lastDragEndAt = Date.now();
      if (typeof el.setPointerCapture === 'function') {
        try { el.setPointerCapture(event.pointerId); } catch (_) {}
      }
      handlePoint(event.clientX, event.clientY);
    });

    el.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      event.preventDefault();
      event.stopPropagation();
      lastDragEndAt = Date.now();
      handlePoint(event.clientX, event.clientY);
    });

    const stopDrag = (event) => {
      if (!dragging) return;
      event.stopPropagation();
      dragging = false;
      lastDragEndAt = Date.now();
      if (typeof el.releasePointerCapture === 'function') {
        try { el.releasePointerCapture(event.pointerId); } catch (_) {}
      }
    };

    el.addEventListener('pointerup', stopDrag);
    el.addEventListener('pointercancel', stopDrag);
  }

  function createColorPicker(options) {
    const onChange = options && typeof options.onChange === 'function' ? options.onChange : () => {};
    const initRgb = hexToRgb(options && options.initialHex);
    let hsv = rgbToHsv(initRgb.r, initRgb.g, initRgb.b);

    const root = document.createElement('div');
    root.className = 'mcdev-cp';
    root.addEventListener('click', (event) => event.stopPropagation());
    root.addEventListener('pointerdown', (event) => event.stopPropagation());

    /* 第 1 列：2D 饱和度/明度画布 */
    const svPanel = document.createElement('div');
    svPanel.className = 'mcdev-cp-sv';
    const svWhite = document.createElement('div');
    svWhite.className = 'mcdev-cp-sv-white';
    const svBlack = document.createElement('div');
    svBlack.className = 'mcdev-cp-sv-black';
    const svCursor = document.createElement('div');
    svCursor.className = 'mcdev-cp-sv-cursor';
    svPanel.appendChild(svWhite);
    svPanel.appendChild(svBlack);
    svPanel.appendChild(svCursor);

    /* 第 2 列：竖向全光谱色相条（与参考图一致：顶红→紫→蓝→青→绿→黄→底红） */
    const hueBar = document.createElement('div');
    hueBar.className = 'mcdev-cp-hue';
    const hueThumb = document.createElement('div');
    hueThumb.className = 'mcdev-cp-bar-thumb';
    hueBar.appendChild(hueThumb);

    /* 第 3 列：竖向明度条（当前色相与饱和度下 100% 亮色到底部纯黑） */
    const valBar = document.createElement('div');
    valBar.className = 'mcdev-cp-val';
    const valThumb = document.createElement('div');
    valThumb.className = 'mcdev-cp-bar-thumb';
    valBar.appendChild(valThumb);

    /* 第 4 列：实时预览色块 + R / G / B / V(0-100) 四格数值输入 */
    const side = document.createElement('div');
    side.className = 'mcdev-cp-side';

    const previewBox = document.createElement('div');
    previewBox.className = 'mcdev-cp-preview';
    const previewInner = document.createElement('div');
    previewInner.className = 'mcdev-cp-preview-fill';
    previewBox.appendChild(previewInner);
    side.appendChild(previewBox);

    function createNumCell(tag, min, max, onInputVal) {
      const wrap = document.createElement('label');
      wrap.className = 'mcdev-cp-field';
      const input = document.createElement('input');
      input.type = 'number';
      input.inputMode = 'numeric';
      input.min = String(min);
      input.max = String(max);
      input.step = '1';
      input.className = 'mcdev-cp-num';
      input.setAttribute('aria-label', tag);
      const badge = document.createElement('span');
      badge.className = 'mcdev-cp-tag';
      badge.textContent = tag;

      input.addEventListener('click', (event) => event.stopPropagation());
      input.addEventListener('input', (event) => {
        event.stopPropagation();
        const parsed = parseInt(input.value, 10);
        if (Number.isNaN(parsed)) return;
        onInputVal(clamp(parsed, min, max));
      });
      input.addEventListener('blur', () => syncVisuals(false));

      wrap.appendChild(input);
      wrap.appendChild(badge);
      return { wrap, input };
    }

    const rField = createNumCell('R', 0, 255, (val) => {
      const cur = hsvToRgb(hsv.h, hsv.s, hsv.v);
      hsv = rgbToHsv(val, cur.g, cur.b);
      syncVisuals(true, rField.input);
    });
    const gField = createNumCell('G', 0, 255, (val) => {
      const cur = hsvToRgb(hsv.h, hsv.s, hsv.v);
      hsv = rgbToHsv(cur.r, val, cur.b);
      syncVisuals(true, gField.input);
    });
    const bField = createNumCell('B', 0, 255, (val) => {
      const cur = hsvToRgb(hsv.h, hsv.s, hsv.v);
      hsv = rgbToHsv(cur.r, cur.g, val);
      syncVisuals(true, bField.input);
    });
    const vField = createNumCell('V', 0, 100, (val) => {
      hsv.v = val;
      syncVisuals(true, vField.input);
    });

    side.appendChild(rField.wrap);
    side.appendChild(gField.wrap);
    side.appendChild(bField.wrap);
    side.appendChild(vField.wrap);

    root.appendChild(svPanel);
    root.appendChild(hueBar);
    root.appendChild(valBar);
    root.appendChild(side);

    function syncVisuals(emit, skipInputEl) {
      const rgb = hsvToRgb(hsv.h, hsv.s, hsv.v);
      const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
      const fullHueHex = (() => {
        const c = hsvToRgb(hsv.h, 100, 100);
        return rgbToHex(c.r, c.g, c.b);
      })();
      const topValHex = (() => {
        const c = hsvToRgb(hsv.h, hsv.s, 100);
        return rgbToHex(c.r, c.g, c.b);
      })();

      svPanel.style.backgroundColor = fullHueHex;
      svCursor.style.left = `clamp(6px, ${clamp(hsv.s, 0, 100)}%, calc(100% - 6px))`;
      svCursor.style.top = `clamp(6px, ${clamp(100 - hsv.v, 0, 100)}%, calc(100% - 6px))`;

      /* 参考图彩虹条：顶部 360°（红），底部 0°（红） */
      const hueRatio = hsv.h === 0 ? 1 : clamp(1 - hsv.h / 360, 0, 1);
      hueThumb.style.top = `clamp(2px, ${hueRatio * 100}%, calc(100% - 2px))`;

      valBar.style.background = `linear-gradient(to bottom, ${topValHex} 0%, #000000 100%)`;
      valThumb.style.top = `clamp(2px, ${clamp(100 - hsv.v, 0, 100)}%, calc(100% - 2px))`;

      previewInner.style.backgroundColor = hex;
      if (skipInputEl !== rField.input) rField.input.value = String(rgb.r);
      if (skipInputEl !== gField.input) gField.input.value = String(rgb.g);
      if (skipInputEl !== bField.input) bField.input.value = String(rgb.b);
      if (skipInputEl !== vField.input) vField.input.value = String(Math.round(hsv.v));

      if (emit) onChange(hex);
    }

    bindDragTrack(svPanel, (rx, ry) => {
      hsv.s = rx * 100;
      hsv.v = (1 - ry) * 100;
      syncVisuals(true);
    });

    bindDragTrack(hueBar, (_rx, ry) => {
      hsv.h = ry >= 0.998 ? 0 : (1 - ry) * 360;
      syncVisuals(true);
    });

    bindDragTrack(valBar, (_rx, ry) => {
      hsv.v = (1 - ry) * 100;
      syncVisuals(true);
    });

    syncVisuals(false);

    return {
      el: root,
      setHex(nextHex) {
        const rgb = hexToRgb(nextHex);
        const cur = hsvToRgb(hsv.h, hsv.s, hsv.v);
        if (rgb.r === cur.r && rgb.g === cur.g && rgb.b === cur.b) return;
        hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
        syncVisuals(false);
      }
    };
  }

  globalScope.MCDEV_COLOR_PICKER = {
    createColorPicker,
    isRecentlyDragging
  };
})(globalThis);
