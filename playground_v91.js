/* playground_v91.js — unified Playground panel at the top of #tab-sandbox (v9.1).
 * Vanilla JS. Every optional global is guarded so the trained + HF groups
 * still work on pages without AIHub / OmniTools / modelManager. Never throws.
 */
(function () {
  'use strict';

  var TRAINED_KEY = 'anthocyan_ml_models';
  var LOCAL_STATE_KEY = 'anthocyan_local_models_state';

  function safeGet(id) {
    try { return document.getElementById(id); } catch (e) { return null; }
  }

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) { return fallback; }
  }

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function optgroup(label) {
    var g = document.createElement('optgroup');
    g.label = label;
    return g;
  }

  function option(value, text, disabled) {
    var o = document.createElement('option');
    o.value = value;
    o.textContent = text;
    if (disabled) o.disabled = true;
    return o;
  }

  /* ---- model sources (all guarded) ---- */

  function cloudEndpoints() {
    try {
      if (window.AIHub && typeof window.AIHub.listEndpoints === 'function') {
        var eps = window.AIHub.listEndpoints() || [];
        return eps.filter(function (e) { return e && e.kind === 'cloud'; });
      }
    } catch (e) { /* ignore */ }
    return [];
  }

  function localModels() {
    var out = [];
    try {
      var catalog = window.LOCAL_MODELS || {};
      var state = readJSON(LOCAL_STATE_KEY, null);
      if (!state && window.modelManager && window.modelManager.state) state = window.modelManager.state;
      state = state || {};
      Object.keys(catalog).forEach(function (key) {
        var st = state[key];
        var dl = st && st.status === 'downloaded';
        out.push({ key: key, name: (catalog[key] && catalog[key].name) || key, downloaded: !!dl });
      });
    } catch (e) { /* ignore */ }
    return out;
  }

  function trainedModels() {
    var arr = readJSON(TRAINED_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function hfEntries() {
    try {
      if (window.HFModels && typeof window.HFModels.listDownloaded === 'function') {
        return window.HFModels.listDownloaded() || [];
      }
    } catch (e) { /* ignore */ }
    return [];
  }

  function toolEntries() {
    try {
      var t = window.OmniTools;
      if (Array.isArray(t)) return t.filter(function (x) { return x && x.name; });
      if (t && typeof t === 'object') {
        return Object.keys(t).map(function (k) { return t[k]; })
          .filter(function (x) { return x && x.name; });
      }
    } catch (e) { /* ignore */ }
    return [];
  }

  /* ---- trained-model generation (real Markov synthesis) ---- */

  function normChain(model) {
    var c = model && (model.markovChain || model.markov || model.chain);
    if (c && typeof c === 'object' && !Array.isArray(c)) return c;
    return null;
  }

  function normDataset(model) {
    var d = model && (model.regressionDataset || model.regression || model.dataset);
    return Array.isArray(d) ? d : [];
  }

  function linearFit(data) {
    var pts = data.map(function (p) {
      return { x: Number(p.x), y: Number(p.y) };
    }).filter(function (p) { return isFinite(p.x) && isFinite(p.y); });
    if (pts.length < 2) return null;
    var n = pts.length, sx = 0, sy = 0, sxy = 0, sxx = 0;
    pts.forEach(function (p) { sx += p.x; sy += p.y; sxy += p.x * p.y; sxx += p.x * p.x; });
    var den = n * sxx - sx * sx;
    if (!isFinite(den) || den === 0) return null;
    var m = (n * sxy - sx * sy) / den;
    var c = (sy - m * sx) / n;
    if (!isFinite(m) || !isFinite(c)) return null;
    return { m: m, c: c, n: n };
  }

  function markovText(chain, prompt) {
    var keys = Object.keys(chain);
    if (!keys.length) return null;
    var words = String(prompt || '').toLowerCase().split(/[^a-z0-9']+/).filter(Boolean);
    var start = null;
    if (words.length) {
      var cands = keys.filter(function (k) {
        var kl = k.toLowerCase();
        return words.some(function (w) { return kl.indexOf(w) !== -1; });
      });
      if (cands.length) start = cands[Math.floor(Math.random() * cands.length)];
    }
    if (!start) {
      if (words.length >= 2) {
        var pair = (words[words.length - 2] + ' ' + words[words.length - 1]);
        var hit = keys.filter(function (k) { return k.toLowerCase() === pair; });
        if (hit.length) start = hit[0];
      }
      if (!start) start = keys[Math.floor(Math.random() * keys.length)];
    }
    var result = start.split(' ');
    for (var i = 0; i < 40; i++) {
      var cur = result[result.length - 2] + ' ' + result[result.length - 1];
      var choices = chain[cur];
      if (!Array.isArray(choices) || !choices.length) {
        /* fall back: any key ending with the last word */
        var last = result[result.length - 1].toLowerCase();
        var alt = keys.filter(function (k) { return k.toLowerCase().indexOf(last) !== -1; });
        if (!alt.length) break;
        var pick = alt[Math.floor(Math.random() * alt.length)];
        var pw = pick.split(' ');
        result.push(pw[pw.length - 1]);
        continue;
      }
      result.push(choices[Math.floor(Math.random() * choices.length)]);
    }
    var text = result.join(' ');
    text = text.replace(/(^\s*|[.!?]\s+)([a-z])/g, function (m, p1, p2) { return p1 + p2.toUpperCase(); });
    if (!/[.!?]$/.test(text)) text += '.';
    return text;
  }

  function trainedReply(model, userText) {
    var name = (model && model.name) || 'Trained model';
    var chain = normChain(model);
    if (chain && Object.keys(chain).length) {
      var t = markovText(chain, userText);
      if (t) return '[' + name + '] ' + t;
    }
    var data = normDataset(model);
    var nums = String(userText || '').match(/-?\d+(\.\d+)?/g) || [];
    if (data.length >= 2 && nums.length) {
      var fit = linearFit(data);
      if (fit) {
        var x = Number(nums[nums.length - 1]);
        var y = fit.m * x + fit.c;
        return '[' + name + '] y = ' + fit.m.toFixed(4) + '·x + ' + fit.c.toFixed(4) +
          ' (fit on ' + fit.n + ' points). For x = ' + x + ', y ≈ ' + y.toFixed(4) + '.';
      }
    }
    if (data.length >= 2) {
      return '[' + name + '] This model has a numeric trend (' + data.length +
        ' points) but no text chain. Send a number and I will predict y = mx + c from its dataset.';
    }
    return '[' + name + '] This saved model has no text chain to synthesize from. ' +
      'Train text in the sandbox below, then save a new model state.';
  }

  /* ---- panel ---- */

  function addMsg(log, who, text, isError) {
    var d = document.createElement('div');
    d.style.cssText = 'border:1px solid ' + (isError ? '#fca5a5' : '#e2e8f0') +
      ';border-radius:8px;padding:8px 10px;font-size:12px;line-height:1.5;background:' +
      (isError ? '#fef2f2' : 'rgba(255,255,255,.7)') + ';white-space:pre-wrap;word-break:break-word;';
    var head = document.createElement('div');
    head.style.cssText = 'font-weight:700;font-size:11px;margin-bottom:4px;color:' +
      (isError ? '#b91c1c' : '#475569') + ';';
    head.textContent = who;
    d.appendChild(head);
    var body = document.createElement('div');
    body.textContent = text;
    d.appendChild(body);
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function selectedTools(chipBox) {
    var out = [];
    try {
      chipBox.querySelectorAll('button[data-tool].on').forEach(function (b) {
        out.push(b.getAttribute('data-tool'));
      });
    } catch (e) { /* ignore */ }
    return out;
  }

  function fillModels(sel) {
    sel.innerHTML = '';
    var clouds = cloudEndpoints();
    if (clouds.length) {
      var g = optgroup('Cloud');
      clouds.forEach(function (e) {
        g.appendChild(option('cloud:' + e.id, e.label || e.id));
      });
      sel.appendChild(g);
    }
    var locals = localModels();
    if (locals.length) {
      var gl = optgroup('On-device WebLLM');
      locals.forEach(function (m) {
        gl.appendChild(option('local:' + m.key,
          m.downloaded ? m.name : m.name + ' (not downloaded)', !m.downloaded));
      });
      sel.appendChild(gl);
    }
    var trained = trainedModels();
    if (trained.length) {
      var gt = optgroup('Your trained models');
      trained.forEach(function (m) {
        gt.appendChild(option('trained:' + m.id, (m.name || 'Untitled') + ' (' + (m.vocabSize || 0) + ' words)'));
      });
      sel.appendChild(gt);
    }
    var hfs = hfEntries();
    if (hfs.length) {
      var gh = optgroup('Hugging Face');
      hfs.forEach(function (e) {
        if (e.runnable) gh.appendChild(option('hf:' + e.id, e.id + ' (' + e.runnable + ')'));
        else gh.appendChild(option('hf:' + e.id, e.id + ' — not runnable: ' + (e.reason || 'weights only'), true));
      });
      sel.appendChild(gh);
    }
    if (!sel.options.length) {
      sel.appendChild(option('', 'No models available yet — train or download one below'));
    }
  }

  function fillTools(chipBox) {
    chipBox.innerHTML = '';
    var tools = toolEntries();
    if (!tools.length) {
      var span = document.createElement('span');
      span.style.cssText = 'font-size:11px;color:#64748b;';
      span.textContent = 'No tools on this page.';
      chipBox.appendChild(span);
      return;
    }
    tools.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-tool', t.name);
      b.title = t.description || t.name;
      b.textContent = t.name;
      b.style.cssText = 'border:1px solid #cbd5e1;border-radius:999px;padding:2px 10px;font-size:11px;cursor:pointer;background:#fff;';
      b.addEventListener('click', function () {
        var on = b.classList.toggle('on');
        b.style.background = on ? '#e0e7ff' : '#fff';
        b.style.borderColor = on ? '#6366f1' : '#cbd5e1';
      });
      chipBox.appendChild(b);
    });
  }

  async function handleSend(log, sel, input, chipBox) {
    var text = String(input.value || '').trim();
    if (!text) return;
    input.value = '';
    addMsg(log, 'You', text, false);
    var val = sel.value || '';
    var tools = selectedTools(chipBox);
    var sysNote = tools.length ? 'Available tools: ' + tools.join(', ') + '. ' : '';

    /* tool:name direct execution */
    var tm = text.match(/^tool:([A-Za-z0-9_\-]+)\s*([\s\S]*)$/);
    if (tm) {
      var tname = tm[1], targs = tm[2] || '';
      var entry = toolEntries().filter(function (t) { return t.name === tname; })[0];
      if (!entry) { addMsg(log, 'Tool', 'No tool named "' + tname + '" on this page.', true); return; }
      var args = {};
      if (targs.trim()) {
        try { args = JSON.parse(targs); }
        catch (e) { args = { input: targs }; }
      }
      try {
        var tres = await entry.run(args);
        addMsg(log, 'tool:' + tname, sysNote + String(tres === undefined ? '(done)' : (typeof tres === 'string' ? tres : JSON.stringify(tres))), false);
      } catch (e) {
        addMsg(log, 'tool:' + tname, 'Tool failed: ' + String((e && e.message) || e), true);
      }
      return;
    }

    var kind = val.split(':')[0];
    var ref = val.slice(kind.length + 1);
    var messages = [
      { role: 'system', content: sysNote + 'You are a concise study assistant.' },
      { role: 'user', content: text }
    ];
    if (kind === 'trained') {
      var model = trainedModels().filter(function (m) { return String(m.id) === ref; })[0];
      if (!model) { addMsg(log, 'Playground', 'That trained model is no longer saved. Press Refresh.', true); return; }
      try { addMsg(log, model.name || 'Trained model', trainedReply(model, text), false); }
      catch (e) { addMsg(log, 'Playground', 'Generation failed: ' + String((e && e.message) || e), true); }
      return;
    }
    if (kind === 'local') {
      try {
        if (!window.modelManager || typeof window.modelManager.generateText !== 'function') {
          throw new Error('On-device engine is not available on this page.');
        }
        var card = addMsg(log, ref, '…', false);
        var body = card.lastChild;
        var out = await window.modelManager.generateText(ref, messages, function (piece) {
          body.textContent = (body.textContent === '…' ? '' : body.textContent) + String(piece || '');
        });
        body.textContent = String(out || '(empty response)');
      } catch (e) {
        addMsg(log, 'Playground', 'On-device generation failed: ' + String((e && e.message) || e), true);
      }
      return;
    }
    if (kind === 'hf') {
      try {
        if (!window.HFModels) throw new Error('HFModels is not loaded on this page.');
        var hent = hfEntries().filter(function (e) { return e.id === ref; })[0];
        if (!hent) throw new Error('That Hugging Face model is no longer downloaded.');
        var htext = await window.HFModels.generate(hent, messages);
        addMsg(log, ref, String(htext), false);
      } catch (e) {
        addMsg(log, 'Playground', 'Hugging Face generation failed: ' + String((e && e.message) || e), true);
      }
      return;
    }
    if (kind === 'cloud') {
      try {
        if (window.AIHub && typeof window.AIHub.complete === 'function') {
          var eps = cloudEndpoints().filter(function (e) { return String(e.id) === ref; });
          void eps;
          var ctext = await window.AIHub.complete('chat', { user: text, system: sysNote + 'You are a concise study assistant.' });
          addMsg(log, 'Cloud', String(ctext), false);
        } else {
          addMsg(log, 'Playground',
            'Cloud chat is not callable from this panel. Open the Chat tab with a cloud key set in Settings to use ' + (ref || 'this endpoint') + '.', true);
        }
      } catch (e) {
        var msg = String((e && e.message) || e);
        if (msg === 'NO_AI' || /route|key|credential/i.test(msg)) {
          addMsg(log, 'Playground',
            'No cloud route is set up for chat. Open the Chat tab and add a key in Settings first. (' + msg + ')', true);
        } else {
          addMsg(log, 'Playground', 'Cloud generation failed: ' + msg, true);
        }
      }
      return;
    }
    addMsg(log, 'Playground', 'Pick a model above first (train one, download one, or set up cloud in Settings).', true);
  }

  function mount() {
    try {
      var tab = safeGet('tab-sandbox');
      if (!tab || safeGet('playground-panel')) return;
      var panel = document.createElement('div');
      panel.id = 'playground-panel';
      panel.style.cssText = 'grid-column:1/-1;border:1px solid #e2e8f0;border-radius:12px;padding:12px;margin-bottom:12px;background:rgba(255,255,255,.65);';

      var head = document.createElement('div');
      head.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:8px;';
      var h = document.createElement('h3');
      h.style.cssText = 'font-weight:800;font-size:14px;margin:0;flex:1;';
      h.textContent = 'Playground — try every model in one place';
      head.appendChild(h);
      var refresh = document.createElement('button');
      refresh.type = 'button';
      refresh.textContent = 'Refresh';
      refresh.style.cssText = 'border:1px solid #cbd5e1;border-radius:8px;padding:4px 12px;font-size:12px;font-weight:700;cursor:pointer;background:#fff;';
      head.appendChild(refresh);
      panel.appendChild(head);

      var sel = document.createElement('select');
      sel.id = 'pg-model';
      sel.style.cssText = 'width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:6px 10px;font-size:12px;margin-bottom:8px;background:#fff;';
      panel.appendChild(sel);

      var chips = document.createElement('div');
      chips.id = 'pg-tools';
      chips.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;';
      panel.appendChild(chips);

      var log = document.createElement('div');
      log.id = 'pg-log';
      log.style.cssText = 'display:flex;flex-direction:column;gap:8px;max-height:320px;overflow:auto;margin-bottom:8px;';
      panel.appendChild(log);

      var row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:8px;';
      var input = document.createElement('input');
      input.id = 'pg-input';
      input.placeholder = 'Ask anything… (prefix with tool:name to run a tool directly)';
      input.style.cssText = 'flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;font-size:12px;';
      var send = document.createElement('button');
      send.id = 'pg-send';
      send.textContent = 'Send';
      send.style.cssText = 'border-radius:8px;padding:8px 18px;font-size:12px;font-weight:800;cursor:pointer;background:#4f46e5;color:#fff;border:1px solid #4f46e5;';
      row.appendChild(input);
      row.appendChild(send);
      panel.appendChild(row);

      fillModels(sel);
      fillTools(chips);
      refresh.addEventListener('click', function () {
        try {
          fillModels(sel);
          fillTools(chips);
          addMsg(log, 'Playground', 'Model list refreshed.', false);
        } catch (e) { /* ignore */ }
      });
      send.addEventListener('click', function () { handleSend(log, sel, input, chips); });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          handleSend(log, sel, input, chips);
        }
      });
      try {
        window.addEventListener('hf-models-changed', function () {
          try { fillModels(sel); } catch (e2) { /* ignore */ }
        });
      } catch (e2) { /* ignore */ }
      /* Re-read model sources whenever the sandbox tab is shown, so a model
         trained and saved in the console below appears without a reload. */
      try {
        if (typeof MutationObserver !== 'undefined') {
          var mo = new MutationObserver(function () {
            try {
              if (!tab.classList.contains('hidden')) { fillModels(sel); fillTools(chips); }
            } catch (e3) { /* ignore */ }
          });
          mo.observe(tab, { attributes: true, attributeFilter: ['class'] });
        }
      } catch (e3) { /* ignore */ }

      tab.insertBefore(panel, tab.firstChild);
    } catch (e) { /* panel is optional; never break the page */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
