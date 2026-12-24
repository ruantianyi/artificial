/* hf_models.js — Hugging Face model browser + downloader + runner (v9.1).
 * No dependencies. Safe to load on 8.0/8.1 and up: touches nothing on load
 * except defining window.HFModels and (optionally) mounting a small panel
 * inside #tab-sandbox when that tab exists.
 */
(function () {
  'use strict';

  var API = 'https://huggingface.co/api/models';
  var FILE_BASE = 'https://huggingface.co';
  var CACHE_NAME = 'anthocyan-hf-models-v1';
  var REG_KEY = 'anthocyan_hf_models';
  var TOKEN_KEY = 'anthocyan_hf_token';
  var SEARCH_LIMIT = 30;
  var NO_BROWSER_RUN =
    'PyTorch/Safetensors weights only — needs a server/GPU runtime, cannot run in a browser.';

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) { return fallback; }
  }

  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) { /* storage full/blocked: registry stays in memory only */ }
  }

  function authHeaders() {
    var h = {};
    try {
      var tok = localStorage.getItem(TOKEN_KEY);
      if (tok && tok.trim()) h.Authorization = 'Bearer ' + tok.trim();
    } catch (e) { /* ignore */ }
    return h;
  }

  async function httpError(res, what) {
    var body = '';
    try { body = await res.text(); } catch (e) { body = ''; }
    throw new Error(what + ' failed (HTTP ' + res.status + '). ' + String(body || '').slice(0, 200));
  }

  /* ---- catalog ---- */

  async function search(query) {
    var q = String(query || '').trim();
    if (!q) return [];
    var url = API + '?search=' + encodeURIComponent(q) + '&limit=' + SEARCH_LIMIT;
    var res = await fetch(url, { headers: authHeaders() });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        throw new Error('Hugging Face search was refused (HTTP ' + res.status + '). A free token in localStorage "anthocyan_hf_token" may be needed.');
      }
      await httpError(res, 'Model search');
    }
    var data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map(function (m) {
      return {
        id: m.id || m.modelId || '',
        downloads: m.downloads || 0,
        likes: m.likes || 0,
        pipeline_tag: m.pipeline_tag || null
      };
    }).filter(function (m) { return !!m.id; });
  }

  function encodePath(p) {
    return String(p).split('/').map(function (seg) { return encodeURIComponent(seg); }).join('/');
  }

  async function listFiles(id) {
    var modelId = String(id || '').trim();
    if (!modelId) throw new Error('listFiles needs a model id.');
    var res = await fetch(API + '/' + encodePath(modelId), { headers: authHeaders() });
    if (!res.ok) await httpError(res, 'File list for ' + modelId);
    var data = await res.json();
    var sibs = (data && data.siblings) || [];
    return sibs.map(function (s) { return s && s.rfilename; }).filter(Boolean);
  }

  function classify(files) {
    var list = Array.isArray(files) ? files : [];
    var lower = list.map(function (f) { return String(f).toLowerCase(); });
    var hasOnnx = lower.some(function (f) { return f.endsWith('.onnx'); });
    if (hasOnnx) return { runnable: 'onnx', reason: null };
    var hasMlc = lower.some(function (f) {
      return f.indexOf('mlc') !== -1 || f.indexOf('ndarray-cache.json') !== -1;
    });
    if (hasMlc) return { runnable: 'mlc', reason: null };
    return { runnable: null, reason: NO_BROWSER_RUN };
  }

  /* Small runnable subset so a Download does not pull multi-GB junk blindly. */
  function neededFiles(files, kind) {
    var list = Array.isArray(files) ? files.slice() : [];
    if (kind === 'onnx') {
      var keep = list.filter(function (f) {
        var n = String(f).toLowerCase();
        if (n.endsWith('.onnx')) return true;
        var base = n.split('/').pop();
        return base === 'config.json' || base === 'generation_config.json' ||
          base.indexOf('tokenizer') === 0 || base.indexOf('vocab') === 0 ||
          base === 'special_tokens_map.json';
      });
      return keep.length ? keep : list;
    }
    if (kind === 'mlc') {
      var mlc = list.filter(function (f) {
        var n = String(f).toLowerCase();
        return n.indexOf('mlc') !== -1 || n.indexOf('ndarray-cache.json') !== -1 ||
          n.split('/').pop() === 'mlc-chat-config.json';
      });
      return mlc.length ? mlc : list;
    }
    return list;
  }

  /* ---- download ---- */

  function fileUrl(id, file) {
    return FILE_BASE + '/' + encodePath(id) + '/resolve/main/' + encodePath(file);
  }

  function registry() {
    var r = readJSON(REG_KEY, []);
    return Array.isArray(r) ? r : [];
  }

  function saveRegistry(r) { writeJSON(REG_KEY, r); }

  function listDownloaded() { return registry(); }

  async function downloadOne(cache, id, file, onFile) {
    var url = fileUrl(id, file);
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
    if (!res.ok) await httpError(res, 'Download of ' + file);
    var total = Number(res.headers && res.headers.get ? res.headers.get('Content-Length') : 0) || 0;
    if (!res.body || typeof res.body.getReader !== 'function') {
      var blob0 = await res.blob();
      await cache.put(url, new Response(blob0));
      if (onFile) onFile(file, blob0.size, blob0.size);
      return { file: file, bytes: blob0.size, abort: function () {} };
    }
    var reader = res.body.getReader();
    var chunks = [];
    var received = 0;
    function doAbort() { try { reader.cancel(); } catch (e) { /* ignore */ } }
    try {
      for (;;) {
        var step = await reader.read();
        if (step.done) break;
        chunks.push(step.value);
        received += step.value.byteLength || step.value.length || 0;
        if (onFile) onFile(file, received, total);
      }
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error('Download of ' + file + ' was aborted.');
      throw e;
    }
    var blob = new Blob(chunks);
    await cache.put(url, new Response(blob));
    return { file: file, bytes: blob.size, abort: doAbort };
  }

  async function download(id, onProgress) {
    var modelId = String(id || '').trim();
    if (!modelId) throw new Error('download needs a model id.');
    if (!('caches' in window)) {
      throw new Error('Cache Storage is unavailable in this browser, so models cannot be stored.');
    }
    var files = await listFiles(modelId);
    var cls = classify(files);
    var needed = neededFiles(files, cls.runnable);
    if (!needed.length) throw new Error('No downloadable files found for ' + modelId + '.');
    var cache = await caches.open(CACHE_NAME);
    var done = 0;
    var bytes = 0;
    var failed = null;
    function report(file, received, total) {
      if (typeof onProgress === 'function') {
        try {
          onProgress({
            file: file, received: received, total: total,
            filesDone: done, filesTotal: needed.length,
            status: 'downloading'
          });
        } catch (e) { /* progress must never break the download */ }
      }
    }
    for (var i = 0; i < needed.length; i++) {
      try {
        var r = await downloadOne(cache, modelId, needed[i], report);
        bytes += r.bytes || 0;
        done++;
        report(needed[i], r.bytes || 0, r.bytes || 0);
      } catch (e) {
        failed = e;
        break;
      }
    }
    if (failed) {
      var st = { status: 'error', message: String((failed && failed.message) || failed) };
      if (typeof onProgress === 'function') {
        try { onProgress({ file: null, filesDone: done, filesTotal: needed.length, status: 'error', message: st.message }); } catch (e2) {}
      }
      throw new Error('Download stopped after ' + done + '/' + needed.length + ' files: ' + st.message);
    }
    var reg = registry().filter(function (e) { return e.id !== modelId; });
    var entry = {
      id: modelId, files: needed, runnable: cls.runnable,
      reason: cls.reason || null,
      downloadedAt: new Date().toISOString(), bytes: bytes
    };
    reg.unshift(entry);
    saveRegistry(reg);
    if (typeof onProgress === 'function') {
      try { onProgress({ file: null, filesDone: done, filesTotal: needed.length, status: 'done' }); } catch (e3) {}
    }
    return entry;
  }

  async function deleteModel(id) {
    var modelId = String(id || '').trim();
    var reg = registry();
    var entry = null;
    reg = reg.filter(function (e) {
      if (e.id === modelId) { entry = e; return false; }
      return true;
    });
    saveRegistry(reg);
    try {
      if ('caches' in window) {
        var cache = await caches.open(CACHE_NAME);
        var files = (entry && entry.files) || [];
        for (var i = 0; i < files.length; i++) {
          try { await cache.delete(fileUrl(modelId, files[i])); } catch (e) { /* keep going */ }
        }
      }
    } catch (e) { /* cache eviction is best-effort */ }
    return true;
  }

  /* ---- run ---- */

  function lastUserText(messages) {
    var ms = Array.isArray(messages) ? messages : [];
    for (var i = ms.length - 1; i >= 0; i--) {
      if (ms[i] && ms[i].role === 'user' && ms[i].content) return String(ms[i].content);
    }
    return '';
  }

  async function generate(entry, messages) {
    if (!entry || !entry.id) throw new Error('Unknown model entry.');
    if (!entry.runnable) {
      throw new Error(entry.reason || NO_BROWSER_RUN);
    }
    if (entry.runnable === 'mlc') {
      throw new Error('MLC model "' + entry.id + '" cannot run here: no WebLLM/MLC engine is available for it in this page. Add it to the on-device model list first.');
    }
    /* onnx via Transformers.js, loaded lazily so pages without HF models pay nothing. */
    var mod;
    try {
      mod = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3/dist/transformers.min.js');
    } catch (e) {
      throw new Error('Could not load the Transformers.js runtime from the CDN: ' + String((e && e.message) || e));
    }
    if (!mod || typeof mod.pipeline !== 'function') {
      throw new Error('The Transformers.js runtime loaded but exposes no text-generation pipeline; the cached blobs cannot be fed to it, so generation is unavailable.');
    }
    var prompt = lastUserText(messages) || 'Hello.';
    var gen;
    try {
      gen = await mod.pipeline('text-generation', entry.id);
    } catch (e) {
      throw new Error('Transformers.js could not start "' + entry.id + '" from the cached blobs or the Hub: ' + String((e && e.message) || e));
    }
    try {
      var out = await gen(prompt, { max_new_tokens: 128 });
    } catch (e) {
      throw new Error('Text generation failed for "' + entry.id + '": ' + String((e && e.message) || e));
    }
    if (Array.isArray(out) && out.length && out[0].generated_text) return String(out[0].generated_text);
    if (out && out.generated_text) return String(out.generated_text);
    return String(out);
  }

  /* ---- small HF panel inside the sandbox tab (guarded) ---- */

  function el(tag, cls, text) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (text !== undefined && text !== null) d.textContent = text;
    return d;
  }

  function mountPanel() {
    try {
      var tab = document.getElementById('tab-sandbox');
      if (!tab || document.getElementById('hf-panel')) return;
      var box = el('div', 'hf-panel');
      box.id = 'hf-panel';
      box.style.cssText = 'grid-column:1/-1;border:1px solid #e2e8f0;border-radius:12px;padding:12px;margin-bottom:12px;background:rgba(255,255,255,.6);';
      var title = el('h4', '', 'Hugging Face models');
      title.style.cssText = 'font-weight:700;font-size:13px;margin:0 0 8px;';
      box.appendChild(title);
      var row = el('div');
      row.style.cssText = 'display:flex;gap:8px;margin-bottom:8px;';
      var input = el('input');
      input.id = 'hf-search';
      input.placeholder = 'Search Hugging Face (e.g. tiny onnx)';
      input.style.cssText = 'flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:6px 10px;font-size:12px;';
      var btn = el('button', '', 'Search');
      btn.style.cssText = 'border:1px solid #cbd5e1;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;';
      row.appendChild(input);
      row.appendChild(btn);
      box.appendChild(row);
      var results = el('div');
      results.id = 'hf-results';
      results.style.cssText = 'display:flex;flex-direction:column;gap:6px;max-height:220px;overflow:auto;font-size:12px;';
      box.appendChild(results);
      var sub = el('h4', '', 'Downloaded');
      sub.style.cssText = 'font-weight:700;font-size:12px;margin:10px 0 6px;';
      box.appendChild(sub);
      var dl = el('div');
      dl.id = 'hf-downloaded';
      dl.style.cssText = 'display:flex;flex-direction:column;gap:6px;font-size:12px;';
      box.appendChild(dl);

      function renderDownloaded() {
        dl.innerHTML = '';
        var items = listDownloaded();
        if (!items.length) {
          dl.appendChild(el('div', '', 'Nothing downloaded yet.'));
          return;
        }
        items.forEach(function (entry) {
          var line = el('div');
          line.style.cssText = 'display:flex;align-items:center;gap:8px;border:1px solid #e2e8f0;border-radius:8px;padding:6px 8px;';
          var label = el('span', '', entry.id + (entry.runnable ? ' (' + entry.runnable + ')' : ' (not runnable)'));
          label.style.cssText = 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
          line.appendChild(label);
          var del = el('button', '', 'Delete');
          del.style.cssText = 'border:1px solid #cbd5e1;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer;';
          del.addEventListener('click', function () {
            deleteModel(entry.id).then(renderDownloaded, function (e) {
              label.textContent = 'Delete failed: ' + String((e && e.message) || e);
            });
          });
          line.appendChild(del);
          dl.appendChild(line);
        });
      }

      btn.addEventListener('click', function () {
        results.innerHTML = '';
        results.appendChild(el('div', '', 'Searching…'));
        search(input.value).then(function (hits) {
          results.innerHTML = '';
          if (!hits.length) { results.appendChild(el('div', '', 'No models found.')); return; }
          hits.forEach(function (hit) {
            var line = el('div');
            line.style.cssText = 'display:flex;align-items:center;gap:8px;border:1px solid #e2e8f0;border-radius:8px;padding:6px 8px;';
            var label = el('span', '', hit.id + ' — ' + (hit.downloads || 0) + ' downloads' + (hit.pipeline_tag ? ' · ' + hit.pipeline_tag : ''));
            label.style.cssText = 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
            line.appendChild(label);
            var bar = el('progress');
            bar.style.cssText = 'width:90px;display:none;';
            bar.max = 100; bar.value = 0;
            line.appendChild(bar);
            var dlBtn = el('button', '', 'Download');
            dlBtn.style.cssText = 'border:1px solid #cbd5e1;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer;white-space:nowrap;';
            dlBtn.addEventListener('click', function () {
              dlBtn.disabled = true;
              bar.style.display = '';
              download(hit.id, function (p) {
                if (p && p.filesTotal) {
                  var frac = p.filesDone / Math.max(1, p.filesTotal);
                  bar.value = Math.round(frac * 100);
                }
                if (p && p.status === 'done') {
                  dlBtn.textContent = 'Saved';
                  renderDownloaded();
                  if (window.dispatchEvent) {
                    try { window.dispatchEvent(new CustomEvent('hf-models-changed')); } catch (e2) {}
                  }
                }
                if (p && p.status === 'error') {
                  dlBtn.disabled = false;
                  dlBtn.textContent = 'Retry';
                  label.textContent = hit.id + ' — ' + (p.message || 'download failed');
                }
              }).catch(function (e) {
                dlBtn.disabled = false;
                dlBtn.textContent = 'Retry';
                label.textContent = hit.id + ' — ' + String((e && e.message) || e);
              });
            });
            line.appendChild(dlBtn);
            results.appendChild(line);
          });
        }, function (e) {
          results.innerHTML = '';
          results.appendChild(el('div', '', 'Search failed: ' + String((e && e.message) || e)));
        });
      });

      tab.insertBefore(box, tab.firstChild);
      renderDownloaded();
    } catch (e) { /* panel is optional; never break the page */ }
  }

  window.HFModels = {
    search: search,
    listFiles: listFiles,
    classify: classify,
    download: download,
    listDownloaded: listDownloaded,
    deleteModel: deleteModel,
    generate: generate
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountPanel);
  } else {
    mountPanel();
  }
})();
