/* 이미지다이어트 — 브라우저 로컬 이미지 변환·압축 로직 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var t = function (key, params) { return window.t ? window.t(key, params) : key; };

  var dom = {
    dropzone: $('dropzone'),
    fileInput: $('fileInput'),
    notice: $('notice'),
    formatTabs: Array.prototype.slice.call(document.querySelectorAll('.format-tab')),
    qualityRange: $('qualityRange'),
    qualityVal: $('qualityVal'),
    qualityHint: $('qualityHint'),
    widthInput: $('widthInput'),
    heightInput: $('heightInput'),
    lockRatio: $('lockRatio'),
    resetSize: $('resetSize'),
    fileList: $('fileList'),
    summaryBar: $('summaryBar'),
    summaryText: $('summaryText'),
    downloadAll: $('downloadAll')
  };

  var EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
  var MIME_LABEL = { 'image/jpeg': 'JPG', 'image/png': 'PNG', 'image/webp': 'WebP' };

  var state = {
    format: 'image/jpeg',
    quality: 0.8,
    lockRatio: true,
    resizeBy: 'width',
    files: [],
    idSeq: 0,
    runId: 0,
    busy: false,
    convertTimer: null,
    noticeTimer: null
  };

  /* ── 유틸 ── */
  function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) {
      var kb = bytes / 1024;
      return (kb < 100 ? kb.toFixed(1) : Math.round(kb)) + ' KB';
    }
    return (bytes / 1048576).toFixed(bytes < 10485760 ? 2 : 1) + ' MB';
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showNotice(message) {
    dom.notice.textContent = message;
    dom.notice.hidden = false;
    clearTimeout(state.noticeTimer);
    state.noticeTimer = setTimeout(function () { dom.notice.hidden = true; }, 6000);
  }

  function hideNotice() {
    dom.notice.hidden = true;
  }

  /* ── 카드 렌더 ── */
  function resultHtml(f) {
    if (f.status === 'loading') {
      return '<div class="file-result pending"><span class="spinner"></span>' + t('이미지 읽는 중…') + '</div>';
    }
    if (f.status === 'converting') {
      return '<div class="file-result pending"><span class="spinner"></span>' + t('변환 중…') + '</div>';
    }
    if (f.status === 'error') {
      return '<div class="file-result error">' + escapeHtml(f.error || t('변환할 수 없습니다.')) + '</div>';
    }
    if (f.status === 'done' && f.outBlob) {
      var diff = f.outSize - f.origSize;
      var pct = f.origSize ? Math.round(Math.abs(1 - f.outSize / f.origSize) * 100) : 0;
      var badge;
      if (diff < 0) badge = '<span class="save-badge">' + t('▼ {n}% 절감', { n: pct }) + '</span>';
      else if (diff > 0) badge = '<span class="save-badge up">' + t('▲ {n}% 증가', { n: pct }) + '</span>';
      else badge = '<span class="save-badge">' + t('동일') + '</span>';
      return '<div class="file-result">' +
        '<span class="arrow">→</span>' +
        '<span class="out-size">' + f.outW + ' × ' + f.outH + ' · ' + formatBytes(f.outSize) + '</span>' +
        badge + '</div>';
    }
    return '<div class="file-result pending">' + t('변환 대기 중…') + '</div>';
  }

  function cardHtml(f) {
    var thumb = f.thumbUrl
      ? '<img src="' + f.thumbUrl + '" alt="' + escapeHtml(t('미리보기')) + '">'
      : '';
    var origLine = (f.origW ? f.origW + ' × ' + f.origH + ' · ' : '') + formatBytes(f.origSize);
    var disabled = f.status === 'done' && f.outBlob ? '' : ' disabled';
    return '<div class="file-card" data-id="' + f.id + '">' +
      '<div class="thumb">' + thumb + '</div>' +
      '<div class="file-info">' +
        '<div class="file-name" title="' + escapeHtml(f.name) + '">' + escapeHtml(f.name) + '</div>' +
        '<div class="file-orig">' + origLine + '</div>' +
        resultHtml(f) +
      '</div>' +
      '<div class="file-actions">' +
        '<button type="button" class="btn secondary small" data-action="download" data-id="' + f.id + '"' + disabled + '>' + escapeHtml(t('⬇ 저장')) + '</button>' +
        '<button type="button" class="icon-btn" data-action="remove" data-id="' + f.id + '" aria-label="' + escapeHtml(t('목록에서 제거')) + '" title="' + escapeHtml(t('목록에서 제거')) + '">✕</button>' +
      '</div>' +
    '</div>';
  }

  function renderList() {
    dom.fileList.innerHTML = state.files.map(cardHtml).join('');
    updateSummary();
  }

  function updateCard(f) {
    var el = dom.fileList.querySelector('.file-card[data-id="' + f.id + '"]');
    if (!el) return;
    el.outerHTML = cardHtml(f);
  }

  function firstLoadedFile() {
    for (var i = 0; i < state.files.length; i++) {
      if (state.files[i].origW && state.files[i].origH) return state.files[i];
    }
    return null;
  }

  function updatePlaceholders() {
    var f = firstLoadedFile();
    dom.widthInput.placeholder = f ? t('원본 {w}', { w: f.origW }) : t('원본 그대로');
    dom.heightInput.placeholder = f ? t('원본 {w}', { w: f.origH }) : t('원본 그대로');
  }

  function updateSummary() {
    if (!state.files.length) {
      dom.summaryBar.hidden = true;
      dom.downloadAll.disabled = true;
      return;
    }
    dom.summaryBar.hidden = false;
    var done = state.files.filter(function (f) { return f.status === 'done' && f.outBlob; });
    var origDone = done.reduce(function (s, f) { return s + f.origSize; }, 0);
    var outDone = done.reduce(function (s, f) { return s + f.outSize; }, 0);
    dom.downloadAll.disabled = done.length === 0;
    dom.downloadAll.textContent = t('⬇ 모두 저장 ({n})', { n: done.length });

    if (done.length < state.files.length || state.busy) {
      dom.summaryText.innerHTML = t('총 {t}장 · 변환 중… ({d}/{t} 완료)<small>잠시만 기다려 주세요.</small>', { t: state.files.length, d: done.length });
      dom.downloadAll.disabled = true;
      return;
    }
    var diff = outDone - origDone;
    var pct = origDone ? Math.round(Math.abs(1 - outDone / origDone) * 100) : 0;
    var saveText;
    if (diff < 0) saveText = t('<span class="save">{n}% 절감</span>', { n: pct });
    else if (diff > 0) saveText = t('<span class="up">{n}% 증가</span>', { n: pct });
    else saveText = t('용량 동일');
    dom.summaryText.innerHTML = t('총 {n}장 · {orig} → {out} · {save}<small>{fmt} · 품질 {q}</small>', {
      n: state.files.length,
      orig: formatBytes(origDone),
      out: formatBytes(outDone),
      save: saveText,
      fmt: MIME_LABEL[state.format],
      q: state.format === 'image/png' ? t('무손실') : Math.round(state.quality * 100) + '%'
    });
  }

  /* ── 파일 추가 ── */
  function handleFiles(fileList) {
    if (!fileList || !fileList.length) return;
    var accepted = [];
    var rejected = [];
    Array.prototype.forEach.call(fileList, function (file) {
      if ((file.type && file.type.indexOf('image/') === 0) || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(file.name)) {
        accepted.push(file);
      } else {
        rejected.push(file.name);
      }
    });
    if (rejected.length) {
      showNotice(t('이미지 파일이 아니어서 건너뛰었습니다: {list}{more}', {
        list: rejected.slice(0, 3).join(', '),
        more: rejected.length > 3 ? ' ' + t('외 {n}개', { n: rejected.length - 3 }) : ''
      }));
    } else {
      hideNotice();
    }
    if (!accepted.length) return;

    var newFiles = accepted.map(function (file) {
      return {
        id: ++state.idSeq,
        file: file,
        name: file.name,
        size: file.size,
        origSize: file.size,
        origW: 0,
        origH: 0,
        img: null,
        thumbUrl: '',
        outBlob: null,
        outSize: 0,
        outW: 0,
        outH: 0,
        outFormat: '',
        status: 'loading',
        error: null
      };
    });
    state.files = state.files.concat(newFiles);
    renderList();

    newFiles.forEach(function (f) {
      var url = URL.createObjectURL(f.file);
      var img = new Image();
      img.onload = function () {
        f.img = img;
        f.thumbUrl = url;
        f.origW = img.naturalWidth || img.width;
        f.origH = img.naturalHeight || img.height;
        f.status = 'pending';
        updateCard(f);
        updatePlaceholders();
        updateSummary();
        scheduleConvert();
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        f.status = 'error';
        f.error = t('이미지를 읽을 수 없습니다. 손상되었거나 지원하지 않는 형식일 수 있습니다.');
        updateCard(f);
        updateSummary();
      };
      img.src = url;
    });
  }

  /* ── 크기 계산 ── */
  function parsePositiveInt(input) {
    var v = parseInt(input.value, 10);
    return isFinite(v) && v > 0 ? v : null;
  }

  function targetDims(f) {
    var wInput = parsePositiveInt(dom.widthInput);
    var hInput = parsePositiveInt(dom.heightInput);
    var ar = f.origW / f.origH;
    if (state.lockRatio) {
      if (state.resizeBy === 'height' && hInput) return { w: hInput * ar, h: hInput };
      if (wInput) return { w: wInput, h: wInput / ar };
      if (hInput) return { w: hInput * ar, h: hInput };
      return { w: f.origW, h: f.origH };
    }
    return { w: wInput || f.origW, h: hInput || f.origH };
  }

  /* ── 변환 ── */
  function convertOne(f) {
    return new Promise(function (resolve, reject) {
      var dims = targetDims(f);
      var w = Math.max(1, Math.round(dims.w));
      var h = Math.max(1, Math.round(dims.h));
      // 캔버스 최대 크기 보호
      var MAX_DIM = 16384;
      if (w > MAX_DIM || h > MAX_DIM) {
        reject(new Error(t('결과 이미지가 너무 큽니다. 크기를 줄여 주세요.')));
        return;
      }
      var canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      var ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
      if (state.format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
      }
      try {
        ctx.drawImage(f.img, 0, 0, w, h);
      } catch (err) {
        reject(new Error(t('이 이미지는 변환할 수 없습니다.')));
        return;
      }
      var fmt = state.format;
      var quality = state.format === 'image/png' ? undefined : state.quality;
      canvas.toBlob(function (blob) {
        if (!blob) {
          reject(new Error(t('이미지 변환에 실패했습니다.')));
          return;
        }
        if (fmt === 'image/webp' && blob.type !== 'image/webp') {
          reject(new Error(t('이 브라우저는 WebP 저장을 지원하지 않습니다. JPG나 PNG를 선택해 주세요.')));
          return;
        }
        resolve({ blob: blob, w: w, h: h, format: fmt });
      }, fmt, quality);
    });
  }

  function scheduleConvert() {
    clearTimeout(state.convertTimer);
    state.busy = true;
    var btns = dom.fileList.querySelectorAll('button[data-action="download"]');
    for (var i = 0; i < btns.length; i++) btns[i].disabled = true;
    if (state.files.length) updateSummary();
    state.convertTimer = setTimeout(convertAll, 140);
  }

  function convertAll() {
    var myRun = ++state.runId;
    var list = state.files.slice();

    function finish() {
      if (myRun !== state.runId) return;
      state.busy = false;
      updateSummary();
    }

    var chain = Promise.resolve();
    list.forEach(function (f) {
      chain = chain.then(function () {
        if (myRun !== state.runId) return;
        if (state.files.indexOf(f) === -1) return;
        if (!f.img) return;
        f.status = 'converting';
        f.error = null;
        updateCard(f);
        updateSummary();
        return convertOne(f).then(function (res) {
          if (myRun !== state.runId) return;
          f.outBlob = res.blob;
          f.outSize = res.blob.size;
          f.outW = res.w;
          f.outH = res.h;
          f.outFormat = res.format;
          f.status = 'done';
          updateCard(f);
          updateSummary();
        }).catch(function (err) {
          if (myRun !== state.runId) return;
          f.status = 'error';
          f.error = err && err.message ? err.message : t('이미지 변환에 실패했습니다.');
          updateCard(f);
          updateSummary();
        });
      });
    });
    chain.then(finish);
  }

  /* ── 저장 ── */
  function extensionFor(f) {
    var mime = f.outFormat || state.format;
    return EXT[mime] || 'jpg';
  }

  function downloadOne(f) {
    if (!f || !f.outBlob || f.status !== 'done') return;
    var base = f.name.replace(/\.[^.]+$/, '');
    if (!base) base = 'image';
    var filename = base + '.' + extensionFor(f);
    var url = URL.createObjectURL(f.outBlob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function downloadAll() {
    var done = state.files.filter(function (f) { return f.status === 'done' && f.outBlob; });
    done.forEach(function (f, i) {
      setTimeout(function () { downloadOne(f); }, i * 450);
    });
  }

  function removeFile(f) {
    var idx = state.files.indexOf(f);
    if (idx === -1) return;
    state.files.splice(idx, 1);
    if (f.thumbUrl) URL.revokeObjectURL(f.thumbUrl);
    var el = dom.fileList.querySelector('.file-card[data-id="' + f.id + '"]');
    if (el) el.remove();
    updatePlaceholders();
    updateSummary();
    scheduleConvert();
  }

  /* ── 설정 UI ── */
  function syncQualityUI() {
    var isPng = state.format === 'image/png';
    dom.qualityRange.disabled = isPng;
    dom.qualityVal.textContent = isPng ? '—' : Math.round(state.quality * 100);
    if (isPng) {
      dom.qualityHint.textContent = t('PNG는 무손실 형식이라 품질 설정이 적용되지 않습니다. 용량을 줄이려면 크기를 조절하거나 JPG·WebP를 선택하세요.');
      dom.qualityHint.classList.add('warn');
    } else {
      dom.qualityHint.textContent = t('80%는 화질과 용량의 균형이 좋은 기본값입니다. 낮출수록 용량이 줄어듭니다.');
      dom.qualityHint.classList.remove('warn');
    }
  }

  function syncRatioInputs(from) {
    if (!state.lockRatio) return;
    var f = firstLoadedFile();
    var wVal = parsePositiveInt(dom.widthInput);
    var hVal = parsePositiveInt(dom.heightInput);
    if (from === 'width') {
      if (wVal && f) dom.heightInput.value = Math.max(1, Math.round(wVal * f.origH / f.origW));
      else if (!wVal) dom.heightInput.value = '';
    } else if (from === 'height') {
      if (hVal && f) dom.widthInput.value = Math.max(1, Math.round(hVal * f.origW / f.origH));
      else if (!hVal) dom.widthInput.value = '';
    } else {
      // 비율 유지를 다시 켰을 때: 마지막으로 입력한 쪽을 기준으로 반대쪽 동기화
      if (state.resizeBy === 'height' && hVal) syncRatioInputs('height');
      else if (wVal) syncRatioInputs('width');
    }
  }

  dom.formatTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      state.format = tab.getAttribute('data-format');
      dom.formatTabs.forEach(function (t) {
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      syncQualityUI();
      scheduleConvert();
    });
  });

  dom.qualityRange.addEventListener('input', function () {
    state.quality = Math.max(0.1, Math.min(1, parseInt(dom.qualityRange.value, 10) / 100));
    syncQualityUI();
    scheduleConvert();
  });

  dom.widthInput.addEventListener('input', function () {
    state.resizeBy = 'width';
    syncRatioInputs('width');
    scheduleConvert();
  });

  dom.heightInput.addEventListener('input', function () {
    state.resizeBy = 'height';
    syncRatioInputs('height');
    scheduleConvert();
  });

  dom.lockRatio.addEventListener('change', function () {
    state.lockRatio = dom.lockRatio.checked;
    if (state.lockRatio) syncRatioInputs('sync');
    scheduleConvert();
  });

  dom.resetSize.addEventListener('click', function () {
    dom.widthInput.value = '';
    dom.heightInput.value = '';
    state.resizeBy = 'width';
    scheduleConvert();
  });

  /* ── 파일 선택·드래그앤드롭 ── */
  dom.dropzone.addEventListener('click', function () {
    dom.fileInput.click();
  });
  dom.dropzone.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      dom.fileInput.click();
    }
  });
  dom.fileInput.addEventListener('change', function () {
    handleFiles(dom.fileInput.files);
    dom.fileInput.value = '';
  });

  ['dragenter', 'dragover'].forEach(function (ev) {
    dom.dropzone.addEventListener(ev, function (e) {
      e.preventDefault();
      e.stopPropagation();
      dom.dropzone.classList.add('dragover');
    });
  });
  ['dragleave', 'dragend'].forEach(function (ev) {
    dom.dropzone.addEventListener(ev, function (e) {
      e.preventDefault();
      dom.dropzone.classList.remove('dragover');
    });
  });
  dom.dropzone.addEventListener('drop', function (e) {
    e.preventDefault();
    e.stopPropagation();
    dom.dropzone.classList.remove('dragover');
    if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files);
  });
  // 페이지 밖에 파일을 떨어뜨려도 브라우저가 파일을 열지 않도록 방지
  window.addEventListener('dragover', function (e) { e.preventDefault(); });
  window.addEventListener('drop', function (e) { e.preventDefault(); });

  /* ── 목록 내 버튼(이벤트 위임) ── */
  dom.fileList.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('button[data-action]') : null;
    if (!btn) return;
    var id = parseInt(btn.getAttribute('data-id'), 10);
    var f = null;
    for (var i = 0; i < state.files.length; i++) {
      if (state.files[i].id === id) { f = state.files[i]; break; }
    }
    if (!f) return;
    if (btn.getAttribute('data-action') === 'remove') removeFile(f);
    else if (btn.getAttribute('data-action') === 'download') downloadOne(f);
  });

  dom.downloadAll.addEventListener('click', downloadAll);

  /* ── 언어 전환 ── */
  document.addEventListener('rttp:langchange', function () {
    syncQualityUI();
    updatePlaceholders();
    renderList();
  });

  /* ── 초기화 ── */
  syncQualityUI();
  updatePlaceholders();
  renderList();
})();
