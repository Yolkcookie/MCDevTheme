/* 运行时隐私防护引擎：动态识别全站收益、组件与敏感资料节点，实时采样所在背景色并提亮 5% 生成不可逆纯色块。 */
(function initMcDevPrivacy(globalScope) {
  'use strict';

  const MASK_CLASSES = [
    'mcdev-pmask-block',
    'mcdev-pmask-cell',
    'mcdev-pmask-inline',
    'mcdev-pmask-col-value',
    'mcdev-pmask-input',
    'mcdev-pmask-media',
    'mcdev-pmask-kv',
    'mcdev-pmask-suffix'
  ];

  const INCOME_TABLE_LABELS = new Set([
    '当前月收益',
    '累计可结算收益',
    '消耗钻石',
    '激励金额',
    '罚款金额',
    '畅玩计划收益',
    '网络服预估用量成本',
    '税费',
    '调整后结算金额',
    '当月结算收益',
    '当月单次视频播放价值',
    '单次曝光收益',
    '当月广告收益',
    '收益',
    '绿宝石',
    '钻石流水',
    '可分成流水',
    '开发者分成',
    '消费金额',
    '分成金额',
    '分成比例',
    '商品价格',
    '预估金额(钻石)',
    '实际扣款(钻石)',
    '出价',
    '成交价格',
    '最低价格',
    '最高价格',
    '价格',
    '原价',
    '活动期间模组折扣价',
    '活动期间合辑折扣价',
    '销售总量',
    '新增购买',
    '付费人数',
    '日活',
    '日均活跃',
    '日均新增购买',
    '月活跃人数',
    '日均付费玩家',
    '月浏览次数',
    '月广告下载量',
    '展示次数',
    '展示数',
    '愿望单增量',
    '愿望单移除',
    '愿望单转化',
    '愿望单赠送',
    '当天退款数',
    '该原因退款数量',
    '账号粉丝数',
    '组件涨粉'
  ]);

  const COMPONENT_TABLE_LABELS = new Set([
    '资源名称',
    '资源ID',
    '组件名称',
    '组件ID',
    '模组名称',
    '模组名',
    '模组ID',
    '游戏名称',
    '游戏ID',
    '商品名称',
    '商品ID',
    '合辑名称',
    '合集名称',
    '相关模组',
    '推广作品名称',
    '作品名称',
    '可参与模组',
    '可参加活动的资源',
    '审核中资源',
    '已参与活动',
    '消费物品',
    '申请内容',
    '任务名称',
    '任务ID',
    '推广任务',
    '推广ID',
    '订单ID',
    '订单编号'
  ]);

  const COMPONENT_FORM_LABELS = new Set([
    '资源名称',
    '资源ID',
    '组件名称',
    '组件ID',
    '模组名称',
    '模组名',
    '模组ID',
    '名称/ID',
    '游戏名称',
    '游戏ID',
    '商品名称',
    '商品ID',
    '模组码',
    '靓号模组码',
    '合集名称',
    '加入合集',
    '推广内容',
    '推广ID',
    '作品名称',
    '消费物品',
    '订单ID',
    '订单编号'
  ]);

  const INCOME_FORM_LABELS = new Set([
    '消费金额',
    '商品价格',
    '原定价',
    '官方平台原定价',
    '原价',
    '分成金额',
    '收益',
    '实际收益',
    '现金收益'
  ]);

  const SENSITIVE_ROW_LABELS = new Set([
    '我的昵称',
    '开发者ID',
    'UP主ID',
    '真实姓名',
    '手机号码',
    '手机号',
    'QQ号码',
    '玩家账户',
    '绑定消息同步邮箱',
    '公司名称',
    '供应商名称',
    '关联银行卡',
    '收款银行卡号',
    '关联银行卡号',
    '银行卡号',
    '开户银行',
    '收款银行名称',
    '收款银行',
    '开户支行',
    'swiftcode',
    '开户名称',
    '支行所在省',
    '所在市',
    '我的收益',
    '我的up主收益',
    '未提取收益',
    '我的竞拍保证金',
    '我的邀请码',
    '主页地址',
    '开发者信息',
    '适用企业增值税率',
    '官方认证等级',
    '等级',
    '积分',
    '在售组件总数',
    '每月最大上传数量'
  ]);

  const SENSITIVE_INCOME_ROW_LABELS = new Set([
    '我的收益',
    '我的up主收益',
    '未提取收益',
    '我的竞拍保证金'
  ]);

  const SENSITIVE_FORM_LABELS = new Set([
    '开户人真实姓名',
    '真实姓名',
    '姓名',
    '手机号',
    '手机号码',
    'QQ号码',
    '身份证号',
    '身份证',
    '账号运营人身份证',
    '银行卡号',
    '关联银行卡号',
    '收款银行卡号',
    '银行卡照片',
    '开户银行',
    '收款银行',
    '收款银行名称',
    '开户支行',
    '支行所在省',
    '支行省份',
    '支行城市',
    '所在市',
    '开户名称',
    '供应商名称',
    '公司名称',
    '营业执照',
    '企业认证申请公函',
    '邮箱',
    '绑定邮箱',
    '电子邮箱',
    '玩家ID',
    '我的头像',
    '头像',
    '开发者头像'
  ]);

  const SENSITIVE_TABLE_LABELS = new Set([
    '开发者账号ID',
    '网易通行证账号',
    '申请开发者名称'
  ]);

  const INCOME_KV_PREFIXES = [
    '总收益：',
    '总收益:',
    '本月消耗钻石总数：',
    '本月分成流水：',
    '提交税费：',
    '本月税后流水：',
    '适用增值税率：'
  ];

  const SENSITIVE_KV_PREFIXES = [
    '总收益：',
    '总收益:',
    '本月分成流水：',
    '本月税后流水：',
    '供应商名称：',
    '收款银行：',
    '银行卡号：',
    '真实姓名：'
  ];

  const COMPONENT_KV_PREFIXES = ['您将删除：'];

  let currentPrivacy = { hideIncome: false, hideComponent: false, hideSensitive: false };
  let domObserver = null;
  let rootObserver = null;
  let rafId = 0;
  let forceRecolor = false;
  const markedElements = new Set();
  const bgColorCache = new Map();

  function cleanLabelText(raw) {
    if (!raw) return '';
    return String(raw)
      .replace(/[\s\u00a0]+/g, ' ')
      .trim()
      .replace(/[:：*]+$/g, '')
      .replace(/^\*+/g, '')
      .trim();
  }

  function isInsideExtensionUI(el) {
    return !!(el && el.closest && el.closest('#mcdev-oreui-switcher'));
  }

  function isPublicRankingTable(tableEl) {
    return !!(tableEl && tableEl.closest && tableEl.closest('.works-list, .listView'));
  }

  function parseCssRgba(str) {
    if (!str || typeof str !== 'string') return null;
    const m = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    return {
      r: Number(m[1]),
      g: Number(m[2]),
      b: Number(m[3]),
      a: m[4] === undefined ? 1 : Number(m[4])
    };
  }

  function computeMaskHexFromRgbFallback(r, g, b) {
    const core = globalScope.MCDEV_OREUI;
    if (core && typeof core.computePrivacyMaskFromRgb === 'function') {
      return core.computePrivacyMaskFromRgb(r, g, b);
    }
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
    const nextL = l > 0.95 ? Math.max(0, l - 0.05) : Math.min(1, l + 0.05);
    const hue2rgb = (p, q, t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p + (q - p) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
      return p;
    };
    let rr;
    let gg;
    let bb;
    if (s === 0) {
      rr = gg = bb = Math.round(nextL * 255);
    } else {
      const q = nextL < 0.5 ? nextL * (1 + s) : nextL + s - nextL * s;
      const p = 2 * nextL - q;
      rr = Math.round(hue2rgb(p, q, h + 1 / 3) * 255);
      gg = Math.round(hue2rgb(p, q, h) * 255);
      bb = Math.round(hue2rgb(p, q, h - 1 / 3) * 255);
    }
    const toHex = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
    return '#' + toHex(rr) + toHex(gg) + toHex(bb);
  }

  function resolveEffectiveBgColor(el) {
    let cur = el;
    let depth = 0;
    while (cur && cur.nodeType === 1 && depth < 14) {
      const raw = getComputedStyle(cur).backgroundColor;
      const parsed = parseCssRgba(raw);
      if (parsed && parsed.a > 0.15) {
        return raw;
      }
      cur = cur.parentElement;
      depth += 1;
    }
    const bodyBg = document.body ? getComputedStyle(document.body).backgroundColor : '';
    const parsedBody = parseCssRgba(bodyBg);
    if (parsedBody && parsedBody.a > 0.15) return bodyBg;
    return 'rgb(38, 36, 35)';
  }

  function getMaskHexForElement(el) {
    const rawBg = resolveEffectiveBgColor(el);
    if (bgColorCache.has(rawBg)) return bgColorCache.get(rawBg);
    const parsed = parseCssRgba(rawBg);
    const hex = parsed ? computeMaskHexFromRgbFallback(parsed.r, parsed.g, parsed.b) : '#33312f';
    bgColorCache.set(rawBg, hex);
    return hex;
  }

  function hasNonEmptyDirectText(el) {
    for (const node of el.childNodes) {
      if (node.nodeType === 3 && node.nodeValue && node.nodeValue.trim().length > 0) {
        return true;
      }
    }
    return false;
  }

  function isActionNode(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (tag === 'BUTTON') return true;
    const cls = el.classList;
    return cls.contains('modify')
      || cls.contains('qqmodify')
      || cls.contains('remainDay_text')
      || cls.contains('remainDay_text_green')
      || cls.contains('remainDay_text_grey')
      || cls.contains('MC_Theme_Vanilla')
      || cls.contains('el-button');
  }

  function isAnyPrivacyActive() {
    return !!(currentPrivacy.hideIncome || currentPrivacy.hideComponent || currentPrivacy.hideSensitive);
  }

  function clearElementMark(el) {
    if (!el || !el.classList) return;
    for (const cls of MASK_CLASSES) el.classList.remove(cls);
    el.style.removeProperty('--mcdev-mask-bg');
    el.removeAttribute('data-mcdev-mask-label');
    el.removeAttribute('data-mcdev-mask-suffix');
  }

  function clearAllMarks() {
    for (const el of markedElements) {
      clearElementMark(el);
    }
    markedElements.clear();
  }

  function applyMask(nextSet, el, maskClass, opts) {
    if (!el || el.nodeType !== 1 || isInsideExtensionUI(el)) return;
    nextSet.add(el);
    if (!el.classList.contains(maskClass)) {
      for (const cls of MASK_CLASSES) {
        if (cls !== maskClass) el.classList.remove(cls);
      }
      el.classList.add(maskClass);
    }
    if (opts && opts.label) {
      if (el.getAttribute('data-mcdev-mask-label') !== opts.label) {
        el.setAttribute('data-mcdev-mask-label', opts.label);
      }
    } else if (el.hasAttribute('data-mcdev-mask-label')) {
      el.removeAttribute('data-mcdev-mask-label');
    }
    if (opts && opts.suffix) {
      if (el.getAttribute('data-mcdev-mask-suffix') !== opts.suffix) {
        el.setAttribute('data-mcdev-mask-suffix', opts.suffix);
      }
    } else if (el.hasAttribute('data-mcdev-mask-suffix')) {
      el.removeAttribute('data-mcdev-mask-suffix');
    }
    if (forceRecolor || !el.style.getPropertyValue('--mcdev-mask-bg')) {
      const sampleTarget = (opts && opts.bgAnchor) || el;
      el.style.setProperty('--mcdev-mask-bg', getMaskHexForElement(sampleTarget));
    }
  }

  /* 仅更新静态 CSS 已覆盖元素的实时背景提亮色（保证所有主题 + 原皮 100% 精准提亮 10%） */
  function recolorStaticTargets(nextSet) {
    const selectors = [];
    if (currentPrivacy.hideIncome) {
      selectors.push(
        '.Edit .echarts',
        '.Edit [_echarts_instance_]',
        '.Edit .pieEchart',
        '.box-deposit .depositAmount .money',
        '.top-wrapper .top-item > span:not(.top-item-label)'
      );
    }
    if (currentPrivacy.hideComponent) {
      selectors.push(
        '.nameWrapper .common-text-limit-1',
        '.nameWrapper .bottom',
        '.Edit .compare .itemDataTrace .compare-content .common-text-limit-1',
        '.picked .item-list .item .compare-content .common-text-limit-1'
      );
    }
    if (currentPrivacy.hideSensitive) {
      selectors.push(
        '.navbar .right-menu .menu-item img.img-border',
        '.navbar .right-menu .menu-item .img-border + div > div',
        '.el-dropdown-menu.user-dropdown .dropdown-item img.img-border',
        '.el-dropdown-menu.user-dropdown .title-text > p:first-child',
        '.body .userContent img.developerHeadImg',
        '.el-dialog img.developerHeadImg',
        '.body .userContent .authInfo',
        '.body .userContent .private-email-item > span:first-child',
        '.contribute-container .el-table .table-text.my-text',
        '.contribute-container .el-table .table-text.my-rank',
        '.contribute-container .contribute .contribute-pic img.contribute-img',
        '.contribute-container .contribute .contribute-details',
        '.level_tab_btn > div > p.text',
        '.body .level .level-icon',
        '.body .level .level-disc',
        '.body .level .level-exp',
        '.body .level .el-progress',
        '.body .level .level-notice',
        '.top-wrapper .top-total .top-item > span:not(.top-item-label)',
        '.bottom-wrapper .bottom-item > span:not(.bottom-item-label)',
        '.members .el-table img'
      );
    }
    if (currentPrivacy.hideSensitive || currentPrivacy.hideIncome) {
      selectors.push('.body .userContent .el-col.money');
    }
    if (!selectors.length) return;
    const nodes = document.querySelectorAll(selectors.join(','));
    for (const el of nodes) {
      if (isInsideExtensionUI(el)) continue;
      if (el.matches('.body .userContent .el-col.money') && el.querySelector('.backDeposit')) continue;
      nextSet.add(el);
      if (forceRecolor || !el.style.getPropertyValue('--mcdev-mask-bg')) {
        let bgAnchor = el;
        if (el.tagName === 'IMG' || el.classList.contains('level-icon')) {
          bgAnchor = el.parentElement || el;
        }
        el.style.setProperty('--mcdev-mask-bg', getMaskHexForElement(bgAnchor));
      }
    }
  }

  /* 按表头语义精准扫描全站 ElementUI 表格（自动适配任意列序、动态列与固定列） */
  function scanTables(nextSet) {
    const tables = document.querySelectorAll('.el-table');
    for (const table of tables) {
      if (isInsideExtensionUI(table)) continue;
      const isPublicRank = isPublicRankingTable(table);
      const headerRow = table.querySelector('.el-table__header-wrapper thead tr');
      if (!headerRow) continue;
      const ths = Array.from(headerRow.children).filter((c) => c.tagName === 'TH');
      if (!ths.length) continue;

      const headerLabels = ths.map((th) => cleanLabelText(th.textContent));
      const hasDevAccountCol = headerLabels.some((l) => l === '开发者账号ID' || l === '网易通行证账号');
      const maskedColIndices = new Map();

      headerLabels.forEach((label, idx) => {
        if (!label || label === '操作') return;
        if (currentPrivacy.hideIncome && INCOME_TABLE_LABELS.has(label)) {
          maskedColIndices.set(idx, 'income');
        }
        if (currentPrivacy.hideComponent && !isPublicRank && COMPONENT_TABLE_LABELS.has(label)) {
          maskedColIndices.set(idx, 'component');
        }
        if (currentPrivacy.hideSensitive) {
          if (
            SENSITIVE_TABLE_LABELS.has(label)
            || label.startsWith('成员（')
            || label.startsWith('成员(')
            || (hasDevAccountCol && label === '昵称')
          ) {
            maskedColIndices.set(idx, 'sensitive');
          }
        }
      });

      if (!maskedColIndices.size) continue;

      const bodyRows = table.querySelectorAll(
        '.el-table__body-wrapper tbody tr.el-table__row, .el-table__fixed .el-table__fixed-body-wrapper tbody tr.el-table__row, .el-table__fixed-right .el-table__fixed-body-wrapper tbody tr.el-table__row'
      );
      for (const row of bodyRows) {
        const tds = Array.from(row.children).filter((c) => c.tagName === 'TD');
        for (const [colIdx, kind] of maskedColIndices.entries()) {
          const td = tds[colIdx];
          if (!td) continue;
          const cell = td.querySelector('.cell') || td;
          if (!cell || !cell.textContent || !cell.textContent.trim()) continue;
          if (kind === 'component' && cell.querySelector('.nameWrapper')) {
            continue;
          }
          if (cell.querySelector('button, .MC_Button_Primary, .el-button')) continue;
          applyMask(nextSet, cell, 'mcdev-pmask-cell', { bgAnchor: row });
        }
      }
    }
  }

  /* 按表单字段 label 语义扫描编辑页、详情页、筛选栏与弹窗表单 */
  function scanFormItems(nextSet) {
    if (!currentPrivacy.hideIncome && !currentPrivacy.hideComponent && !currentPrivacy.hideSensitive) return;
    const formItems = document.querySelectorAll('.el-form-item');
    for (const item of formItems) {
      if (isInsideExtensionUI(item)) continue;
      const labelEl = item.querySelector(':scope > .el-form-item__label');
      const contentEl = item.querySelector(':scope > .el-form-item__content');
      if (!labelEl || !contentEl) continue;

      const label = cleanLabelText(labelEl.textContent);
      if (!label) continue;

      const matchIncome = currentPrivacy.hideIncome && INCOME_FORM_LABELS.has(label);
      const matchComponent = currentPrivacy.hideComponent && COMPONENT_FORM_LABELS.has(label);
      const matchSensitive = currentPrivacy.hideSensitive && SENSITIVE_FORM_LABELS.has(label);
      if (!matchIncome && !matchComponent && !matchSensitive) continue;

      const inputs = contentEl.querySelectorAll('.el-input, .el-textarea');
      if (inputs.length) {
        for (const box of inputs) {
          const field = box.querySelector('input, textarea');
          if (!field) continue;
          if (String(field.value || '').trim().length > 0) {
            applyMask(nextSet, box, 'mcdev-pmask-input', { bgAnchor: field });
          }
        }
        continue;
      }

      const mediaBoxes = contentEl.querySelectorAll('.avatar-uploader, .Up, .box-up');
      if (mediaBoxes.length && matchSensitive) {
        for (const mbox of mediaBoxes) {
          if (mbox.querySelector('img')) {
            applyMask(nextSet, mbox, 'mcdev-pmask-media', { bgAnchor: mbox });
          }
        }
        continue;
      }

      if (contentEl.querySelector('button, .el-button, .MC_Button_Primary, .el-radio-group, .el-checkbox-group')) {
        continue;
      }

      const rawText = (contentEl.textContent || '').trim();
      if (!rawText) continue;

      const singleChild = contentEl.children.length === 1 ? contentEl.children[0] : null;
      if (singleChild && (singleChild.tagName === 'P' || singleChild.tagName === 'SPAN' || singleChild.tagName === 'DIV')) {
        applyMask(nextSet, singleChild, 'mcdev-pmask-inline', { bgAnchor: contentEl });
      } else {
        applyMask(nextSet, contentEl, 'mcdev-pmask-col-value', { bgAnchor: contentEl });
      }
    }
  }

  /* 扫描账号管理页（.body .userContent）与顶栏 UserInfo 弹窗中的逐行个人资料 */
  function scanAccountRows(nextSet) {
    if (!currentPrivacy.hideSensitive && !currentPrivacy.hideIncome) return;
    const rows = document.querySelectorAll('.body .userContent .el-row, .el-dialog .el-row');
    for (const row of rows) {
      if (isInsideExtensionUI(row)) continue;
      if (row.closest('.el-form')) continue;
      const cols = Array.from(row.children).filter((c) => c.classList && c.classList.contains('el-col'));
      if (cols.length < 2) continue;

      const labelCol = cols[0];
      const valueCol = cols[1];
      const rawLabel = cleanLabelText(labelCol.textContent);
      if (!rawLabel) continue;

      const matchSensitive = currentPrivacy.hideSensitive && SENSITIVE_ROW_LABELS.has(rawLabel);
      const matchIncome = currentPrivacy.hideIncome && SENSITIVE_INCOME_ROW_LABELS.has(rawLabel);
      if (!matchSensitive && !matchIncome) continue;

      if (rawLabel === '绑定消息同步邮箱') {
        const emailSpans = valueCol.querySelectorAll('.private-email-item > span:first-child');
        for (const sp of emailSpans) {
          applyMask(nextSet, sp, 'mcdev-pmask-inline', { bgAnchor: valueCol });
        }
        continue;
      }

      if (rawLabel === '开发者信息') {
        const authBox = valueCol.querySelector('.authInfo');
        if (authBox) applyMask(nextSet, authBox, 'mcdev-pmask-block', { bgAnchor: authBox });
        continue;
      }

      if (rawLabel === '主页地址') {
        const urlSpan = valueCol.querySelector('.modify');
        if (urlSpan && urlSpan.textContent.trim()) {
          applyMask(nextSet, urlSpan, 'mcdev-pmask-inline', { bgAnchor: valueCol });
        }
        continue;
      }

      if (valueCol.querySelector('.el-input, .el-select')) {
        const inputs = valueCol.querySelectorAll('.el-input');
        for (const box of inputs) {
          const inp = box.querySelector('input');
          if (inp && String(inp.value || '').trim()) {
            applyMask(nextSet, box, 'mcdev-pmask-input', { bgAnchor: inp });
          }
        }
        continue;
      }

      if (hasNonEmptyDirectText(valueCol)) {
        applyMask(nextSet, valueCol, 'mcdev-pmask-col-value', { bgAnchor: valueCol });
        continue;
      }

      const firstValueChild = Array.from(valueCol.children).find(
        (child) => !isActionNode(child) && (child.textContent || '').trim().length > 0
      );
      if (firstValueChild) {
        applyMask(nextSet, firstValueChild, 'mcdev-pmask-inline', { bgAnchor: valueCol });
      }
    }
  }

  /* 扫描结算详情弹窗、单作品总收益、删除弹窗与单作品标题等特殊文本区 */
  function scanSpecialBlocks(nextSet) {
    // 1. 收益结算弹窗 .applyForm .msg-items p
    if (currentPrivacy.hideIncome || currentPrivacy.hideSensitive) {
      const msgParagraphs = document.querySelectorAll('.applyForm .msg-items p');
      for (const p of msgParagraphs) {
        if (isInsideExtensionUI(p)) continue;
        const text = (p.textContent || '').trim();
        const hitIncome = currentPrivacy.hideIncome && INCOME_KV_PREFIXES.find((pre) => text.startsWith(pre));
        const hitSensitive = currentPrivacy.hideSensitive && SENSITIVE_KV_PREFIXES.find((pre) => text.startsWith(pre));
        const matchedPrefix = hitSensitive || hitIncome;
        if (matchedPrefix) {
          applyMask(nextSet, p, 'mcdev-pmask-kv', { label: matchedPrefix, bgAnchor: p });
        }
      }
    }

    // 2. 单作品收益统计页右侧「总收益：钻石 xxx 绿宝石 xxx」
    if (currentPrivacy.hideIncome || currentPrivacy.hideSensitive) {
      const totalCols = document.querySelectorAll('.app-main .el-col[align="right"] > div');
      for (const div of totalCols) {
        if (isInsideExtensionUI(div)) continue;
        const text = (div.textContent || '').trim();
        if (text.startsWith('总收益：') || text.startsWith('总收益:')) {
          const prefix = text.startsWith('总收益：') ? '总收益：' : '总收益:';
          applyMask(nextSet, div, 'mcdev-pmask-kv', { label: prefix, bgAnchor: div });
        }
      }
    }

    // 3. 单作品收益统计页标题「{组件名} 收益统计」
    if (currentPrivacy.hideComponent) {
      const headings = document.querySelectorAll('.app-main .has-hr h2');
      for (const h2 of headings) {
        if (isInsideExtensionUI(h2)) continue;
        const text = (h2.textContent || '').trim();
        if (text.endsWith('收益统计') && text.length > 4) {
          applyMask(nextSet, h2, 'mcdev-pmask-suffix', { suffix: '收益统计', bgAnchor: h2 });
        }
      }
    }

    // 4. 删除组件确认弹窗「您将删除：{组件名}」
    if (currentPrivacy.hideComponent) {
      const delPs = document.querySelectorAll('.msg-server .msg-items p');
      for (const p of delPs) {
        if (isInsideExtensionUI(p)) continue;
        const text = (p.textContent || '').trim();
        const hit = COMPONENT_KV_PREFIXES.find((pre) => text.startsWith(pre));
        if (hit) {
          applyMask(nextSet, p, 'mcdev-pmask-kv', { label: hit, bgAnchor: p });
        }
      }
    }

    // 5. 收益详情弹窗（IncomesDetail）中的现金收益、实际收益与开发者分成在隐藏敏感资料时一并遮盖
    if (currentPrivacy.hideSensitive) {
      const topItems = document.querySelectorAll('.top-wrapper .top-item');
      for (const li of topItems) {
        if (isInsideExtensionUI(li)) continue;
        const labelEl = li.querySelector('.top-item-label');
        const valEl = Array.from(li.children).find((c) => c.tagName === 'SPAN' && !c.classList.contains('top-item-label'));
        if (!labelEl || !valEl) continue;
        const labelText = cleanLabelText(labelEl.textContent);
        if (labelText === '现金收益' || labelText === '实际收益' || labelText === '开发者分成') {
          applyMask(nextSet, valEl, 'mcdev-pmask-inline', { bgAnchor: li });
        }
      }
    }
  }

  function runScanNow() {
    rafId = 0;
    if (!isAnyPrivacyActive()) {
      clearAllMarks();
      forceRecolor = false;
      return;
    }

    const nextSet = new Set();
    recolorStaticTargets(nextSet);
    scanTables(nextSet);
    scanFormItems(nextSet);
    scanAccountRows(nextSet);
    scanSpecialBlocks(nextSet);

    for (const oldEl of markedElements) {
      if (!nextSet.has(oldEl) || !oldEl.isConnected) {
        clearElementMark(oldEl);
        markedElements.delete(oldEl);
      }
    }
    for (const el of nextSet) {
      markedElements.add(el);
    }
    forceRecolor = false;
  }

  function scheduleScan(recolor) {
    if (recolor) {
      forceRecolor = true;
      bgColorCache.clear();
    }
    if (rafId) return;
    let executedSync = false;
    const id = requestAnimationFrame(() => {
      executedSync = true;
      rafId = 0;
      runScanNow();
    });
    if (!executedSync) rafId = id;
  }

  function startObservers() {
    if (!domObserver && document.body) {
      domObserver = new MutationObserver((mutations) => {
        if (!isAnyPrivacyActive()) return;
        for (const m of mutations) {
          if (m.target && isInsideExtensionUI(m.target)) continue;
          scheduleScan(false);
          return;
        }
      });
      domObserver.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }

    if (!rootObserver && document.documentElement) {
      rootObserver = new MutationObserver(() => {
        if (!isAnyPrivacyActive()) return;
        scheduleScan(true);
      });
      rootObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: [
          'data-mcdev-enabled',
          'data-mcdev-theme',
          'data-mcdev-scheme',
          'data-mcdev-privacy-income',
          'data-mcdev-privacy-component',
          'data-mcdev-privacy-sensitive',
          'style'
        ]
      });
    }
  }

  function stopObservers() {
    if (domObserver) {
      domObserver.disconnect();
      domObserver = null;
    }
  }

  function onInputChange(event) {
    if (!isAnyPrivacyActive()) return;
    if (event.target && isInsideExtensionUI(event.target)) return;
    if (event.target && (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA')) {
      scheduleScan(false);
    }
  }

  function sync(settings) {
    const raw = (settings && settings.privacy) ? settings.privacy : {};
    currentPrivacy = {
      hideIncome: raw.hideIncome === true,
      hideComponent: raw.hideComponent === true,
      hideSensitive: raw.hideSensitive === true
    };
    bgColorCache.clear();

    if (isAnyPrivacyActive()) {
      startObservers();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      forceRecolor = true;
      runScanNow();
    } else {
      stopObservers();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      clearAllMarks();
    }
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('input', onInputChange, true);
    document.addEventListener('change', onInputChange, true);
    if (typeof window !== 'undefined') {
      window.addEventListener('hashchange', () => {
        if (isAnyPrivacyActive()) scheduleScan(true);
      });
    }
  }

  globalScope.MCDEV_PRIVACY = {
    sync,
    refresh() {
      if (isAnyPrivacyActive()) scheduleScan(true);
    },
    _computeMaskHexFromRgb: computeMaskHexFromRgbFallback
  };
})(globalThis);
