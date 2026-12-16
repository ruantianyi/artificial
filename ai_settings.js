/* Anthocyan AI Hub settings UI (8.1 workspace): credentials, per-feature routes,
 * personal intelligence editor. Rendered into #ai-hub-settings on modal open. */
(function () {
  'use strict';

  function esc(s) {
    if (window.AIHub) return window.AIHub.esc(s);
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function toast(m) {
    if (typeof window.showToast === 'function') window.showToast(m);
  }

  function credOptions(selectedId) {
    const H = window.AIHub;
    const eps = H.listEndpoints();
    let h = '<option value="off"' + (selectedId === 'off' ? ' selected' : '') + '>Off — no AI for this</option>';
    eps.forEach(c => {
      h += '<option value="' + esc(c.id) + '"' + (selectedId === c.id ? ' selected' : '') + '>' +
        esc(c.label) + '</option>';
    });
    return h;
  }
  /* Autocomplete: filter the static catalog (+ live ids) as the user types. */
  function catalogMatches(provider, query, liveIds) {
    const q = (query || '').toLowerCase().trim();
    const seen = {};
    const out = [];
    (liveIds || []).forEach(id => {
      if (!seen[id]) { seen[id] = 1; out.push({ id: id, ctx: '?', v: 0, live: 1 }); }
    });
    const cat = window.MODEL_CATALOG || [];
    cat.forEach(c => {
      if (provider && provider !== 'custom' && c.p !== provider) return;
      if (seen[c.id]) return;
      if (q && c.id.toLowerCase().indexOf(q) === -1) return;
      seen[c.id] = 1;
      out.push(c);
    });
    if (!q) return out.slice(0, 30);
    out.sort((a, b) => {
      const ai = a.id.toLowerCase().indexOf(q), bi = b.id.toLowerCase().indexOf(q);
      return ai - bi || a.id.length - b.id.length;
    });
    return out.slice(0, 15);
  }
  function fillDatalist(dl, provider, query, liveIds) {
    if (!dl) return;
    dl.innerHTML = catalogMatches(provider, query, liveIds).map(c =>
      '<option value="' + esc(c.id) + '">' + esc(c.id) + (c.ctx && c.ctx !== '?' ? ' · ' + c.ctx + 'k ctx' : '') + (c.v ? ' · vision' : '') + (c.live ? ' · from key' : '') + '</option>'
    ).join('');
  }

  function renderCredentials(el) {
    const H = window.AIHub;
    const keys = H.cloudKeys();
    const locals = H.listCredentials().filter(c => c.kind === 'local');
    let h = '<h3 class="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">' +
      '<i class="fa-solid fa-key text-indigo-600 dark:text-indigo-400"></i>AI credentials</h3>' +
      '<p class="text-[10px] text-slate-700 dark:text-slate-200">Keys and downloaded models registered here can be used by <b>any</b> AI feature below. Toggle each one on or off.</p>';
    h += '<div class="space-y-2" id="ah-cred-list">';
    if (!keys.length && !locals.length) {
      h += '<p class="text-[11px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5">No AI credentials yet. Add a cloud key below, or download a local model above — AI features appear across the site as soon as something is available.</p>';
    }
    keys.forEach(k => {
      const prov = (H.PROVIDERS[k.provider] || {}).label || k.provider;
      const models = (Array.isArray(k.models) && k.models.length ? k.models : [(k.model || '')]).filter(Boolean);
      h += '<div class="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">' +
        '<div class="flex items-center gap-2">' +
        '<label class="relative inline-flex items-center cursor-pointer shrink-0">' +
        '<input type="checkbox" data-ah-cred="' + esc(k.id) + '" class="sr-only peer" ' + (k.enabled !== false ? 'checked' : '') + '>' +
        '<div class="w-8 h-[18px] bg-slate-250 dark:bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[\'\'] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-indigo-500"></div></label>' +
        '<div class="min-w-0 flex-grow"><p class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">' + esc(k.label || prov) + '</p>' +
        '<p class="text-[10px] text-slate-700 dark:text-slate-200 truncate">' + esc(prov) + ' · ' + models.length + ' model' + (models.length === 1 ? '' : 's') + ' · ••••' + esc(String(k.key || '').slice(-4)) + '</p></div>' +
        '<button data-ah-models="' + esc(k.id) + '" class="text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-500 px-2 py-1">Models</button>' +
        '<button data-ah-test="' + esc(k.id) + '" class="text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:text-emerald-500 px-2 py-1">Test</button>' +
        '<button data-ah-del="' + esc(k.id) + '" class="text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:text-rose-500 px-2 py-1">Delete</button></div>' +
        '<div class="hidden mt-2 space-y-2" data-ah-models-panel="' + esc(k.id) + '">' +
        '<div class="flex flex-wrap gap-1.5" data-ah-model-chips="' + esc(k.id) + '">' +
        models.map(m => '<span class="inline-flex items-center gap-1 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1">' + esc(m) +
          ' <button data-ah-model-del="' + esc(k.id) + '" data-model="' + esc(m) + '" class="text-slate-500 hover:text-rose-500 font-bold">×</button></span>').join('') +
        '</div>' +
        '<div class="flex gap-1.5"><input data-ah-model-add="' + esc(k.id) + '" list="ah-dl-' + esc(k.id) + '" placeholder="Type to search models…" class="flex-grow bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-[11px] font-mono text-slate-700 dark:text-slate-200 placeholder:text-slate-500">' +
        '<datalist id="ah-dl-' + esc(k.id) + '"></datalist>' +
        '<button data-ah-model-addbtn="' + esc(k.id) + '" class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] rounded-lg">Add</button>' +
        '<button data-ah-model-list="' + esc(k.id) + '" class="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[11px] rounded-lg">List from key</button></div>' +
        '<div class="text-[10px] text-slate-700 dark:text-slate-200" data-ah-model-live="' + esc(k.id) + '"></div>' +
        '</div></div>';
    });
    locals.forEach(c => {
      h += '<div class="flex items-center gap-2 bg-emerald-500/5 border border-emerald-500/20 rounded-xl px-3 py-2">' +
        '<label class="relative inline-flex items-center cursor-pointer shrink-0">' +
        '<input type="checkbox" data-ah-cred="' + esc(c.id) + '" class="sr-only peer" ' + (c.enabled ? 'checked' : '') + '>' +
        '<div class="w-8 h-[18px] bg-slate-250 dark:bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[\'\'] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-emerald-500"></div></label>' +
        '<div class="min-w-0 flex-grow"><p class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">' + esc(c.label) + '</p>' +
        '<p class="text-[10px] text-slate-700 dark:text-slate-200">On-device · private' + (c.detail ? ' · ' + esc(c.detail) : '') + '</p></div></div>';
    });
    h += '</div>';
    // add-key form
    const provs = Object.keys(H.PROVIDERS).map(p =>
      '<option value="' + p + '">' + esc(H.PROVIDERS[p].label) + '</option>').join('');
    h += '<div class="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 space-y-2">' +
      '<p class="text-[11px] font-bold text-slate-800 dark:text-slate-100">Add a cloud key</p>' +
      '<div class="grid grid-cols-2 gap-2">' +
      '<select id="ah-new-provider" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-700 dark:text-slate-200">' + provs + '</select>' +
      '<input id="ah-new-label" placeholder="Label (e.g. Study key)" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-700 dark:text-slate-200 placeholder:text-slate-500">' +
      '</div>' +
      '<input id="ah-new-key" type="password" placeholder="API key (sk-...)" class="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-700 dark:text-slate-200 placeholder:text-slate-500">' +
      '<input id="ah-new-endpoint" placeholder="Endpoint (custom provider only)" class="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-700 dark:text-slate-200 placeholder:text-slate-500">' +
      '<div class="flex flex-wrap gap-1.5" id="ah-new-chips"></div>' +
      '<div class="flex gap-1.5"><input id="ah-new-model" list="ah-dl-new" placeholder="Type to search 150+ models, or List from key…" class="flex-grow bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-[11px] font-mono text-slate-700 dark:text-slate-200 placeholder:text-slate-500">' +
      '<datalist id="ah-dl-new"></datalist>' +
      '<button id="ah-new-model-add" class="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[11px] rounded-lg">+ Add</button>' +
      '<button id="ah-new-model-list" class="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[11px] rounded-lg">List from key</button></div>' +
      '<div class="text-[10px] text-slate-700 dark:text-slate-200 space-y-1" id="ah-new-live"></div>' +
      '<button id="ah-add-key" class="w-full py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] uppercase tracking-wider rounded-lg transition">Add key</button></div>';
    el.insertAdjacentHTML('beforeend', h);
  }

  function renderRoutes(el) {
    const H = window.AIHub;
    let h = '<h3 class="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2 mt-2">' +
      '<i class="fa-solid fa-diagram-project text-indigo-600 dark:text-indigo-400"></i>Use AI for</h3>' +
      '<p class="text-[10px] text-slate-700 dark:text-slate-200">Pick which credential powers each feature. AI controls stay hidden for anything set to Off.</p>' +
      '<div class="space-y-1.5">';
    H.FEATURES.forEach(f => {
      h += '<div class="flex items-center gap-2">' +
        '<div class="min-w-0 flex-grow"><p class="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-tight">' + esc(f.name) + '</p>' +
        '<p class="text-[10px] text-slate-700 dark:text-slate-200 leading-tight">' + esc(f.desc) + '</p></div>' +
        '<select data-ah-route="' + esc(f.id) + '" class="shrink-0 max-w-[46%] bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-[11px] text-slate-700 dark:text-slate-200">' +
        credOptions(H.getRoute(f.id)) + '</select></div>';
    });
    h += '</div>';
    el.insertAdjacentHTML('beforeend', h);
  }

  function renderPersonal(el) {
    const H = window.AIHub;
    const p = H.personal.get();
    const slugs = Object.keys(p.quiz || {});
    let h = '<h3 class="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2 mt-2">' +
      '<i class="fa-solid fa-brain text-pink-600 dark:text-pink-400"></i>Personal intelligence</h3>' +
      '<p class="text-[10px] text-slate-700 dark:text-slate-200">Quiz history and struggles, stored only in this browser. AI features are told they <i>may</i> use it when relevant — and to ignore it otherwise.</p>' +
      '<label class="block text-xs font-semibold text-slate-800 dark:text-slate-100 uppercase tracking-wider mb-1">Notes for the AI</label>' +
      '<textarea id="ah-p-notes" rows="2" placeholder="e.g. I am revising for finals; keep answers short." class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-500">' + esc(p.notes || '') + '</textarea>' +
      '<label class="block text-xs font-semibold text-slate-800 dark:text-slate-100 uppercase tracking-wider mb-1 mt-2">Struggles (comma separated)</label>' +
      '<input id="ah-p-struggles" value="' + esc((p.struggles || []).join(', ')) + '" placeholder="e.g. integrals, french verbs" class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-500">';
    h += '<div class="mt-2 space-y-1.5" id="ah-quiz-list">';
    if (!slugs.length) {
      h += '<p class="text-[11px] text-slate-700 dark:text-slate-200">No quiz records yet — they appear here after finishing lesson quizzes.</p>';
    }
    slugs.sort().forEach(s => {
      const q = p.quiz[s];
      h += '<div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5">' +
        '<div class="min-w-0 flex-grow"><p class="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">' + esc(s) + '</p>' +
        '<p class="text-[10px] text-slate-700 dark:text-slate-200">best ' + (q.best || 0) + '% · ' + (q.attempts || 0) + ' tries' + (q.last ? ' · ' + esc(q.last) : '') + '</p></div>' +
        '<button data-ah-quiz-del="' + esc(s) + '" class="text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:text-rose-500 px-2 py-1">Forget</button></div>';
    });
    h += '</div><div class="flex gap-2 mt-2">' +
      '<button id="ah-p-save" class="flex-grow py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] uppercase tracking-wider rounded-lg transition">Save</button>' +
      '<button id="ah-p-clear" class="px-4 py-1.5 bg-slate-50 border border-slate-200 dark:border-slate-800 dark:bg-slate-800 hover:bg-rose-600/25 hover:text-rose-500 text-slate-600 dark:text-slate-300 font-bold text-[11px] uppercase tracking-wider rounded-lg transition">Clear all</button></div>';
    el.insertAdjacentHTML('beforeend', h);
  }

  function render() {
    const host = document.getElementById('ai-hub-settings');
    if (!host || !window.AIHub) return;
    host.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'space-y-3';
    host.appendChild(wrap);
    renderCredentials(wrap);
    renderRoutes(wrap);
    renderPersonal(wrap);
    // customizer panel
    const cz = document.createElement('div');
    cz.innerHTML = '<h3 class="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2 mt-2">' +
      '<i class="fa-solid fa-paintbrush text-violet-600 dark:text-violet-400"></i>Interface customizer</h3><div id="ah-customizer"></div>';
    wrap.appendChild(cz);
    const czHost = cz.querySelector('#ah-customizer');
    if (window.UICustom && czHost) {
      try { window.UICustom.renderSettingsPanel(czHost); }
      catch (e) { czHost.innerHTML = '<p class="text-[11px] text-rose-500">Customizer failed to load.</p>'; }
    } else if (czHost) {
      czHost.innerHTML = '<p class="text-[11px] text-slate-700 dark:text-slate-200">Customizer module loading…</p>';
    }
    wire(host);
  }

  function wire(host) {
    const H = window.AIHub;
    host.querySelectorAll('[data-ah-cred]').forEach(t => {
      t.addEventListener('change', () => {
        H.setCredentialEnabled(t.getAttribute('data-ah-cred'), t.checked);
        render();
      });
    });
    host.querySelectorAll('[data-ah-route]').forEach(s => {
      s.addEventListener('change', () => {
        H.setRoute(s.getAttribute('data-ah-route'), s.value);
        toast('AI route updated.');
      });
    });
    host.querySelectorAll('[data-ah-del]').forEach(b => {
      b.addEventListener('click', () => {
        if (!confirm('Delete this key? Features using it will switch off.')) return;
        const id = b.getAttribute('data-ah-del');
        const rec = H.cloudKeys().find(k => k.id === id);
        const val = rec ? rec.key : null;
        H.FEATURES.forEach(f => {
          const r = H.getRoute(f.id);
          if (r === id || (r && r.indexOf(id + '##') === 0)) H.setRoute(f.id, 'off');
        });
        H.removeCloudKey(id);
        try {
          if (val && localStorage.getItem('omni_api_key') === val) {
            localStorage.removeItem('omni_api_key');
            localStorage.removeItem('omni_api_provider');
            localStorage.removeItem('omni_api_model');
            localStorage.removeItem('omni_api_model_custom');
            localStorage.removeItem('omni_api_endpoint');
          }
        } catch (e) { /* ignore */ }
        try { window.dispatchEvent(new CustomEvent('anthocyan-keys-changed')); } catch (e) { /* ignore */ }
        render();
      });
    });
    host.querySelectorAll('[data-ah-test]').forEach(b => {
      b.addEventListener('click', async () => {
        const id = b.getAttribute('data-ah-test');
        b.textContent = '…';
        try {
          const rec = H.cloudKeys().find(k => k.id === id);
          if (!rec) throw new Error('Key not found.');
          const hadOld = H.getRoute('__test__') !== 'off';
          const old = H.getRoute('__test__');
          H.setRoute('__test__', id + '##0');
          let out = '';
          try {
            out = await H.complete('__test__', { system: 'Reply with exactly: OK', user: 'ping', maxTokens: 8 });
          } finally {
            if (hadOld) H.setRoute('__test__', old);
            else if (typeof H.clearRoute === 'function') H.clearRoute('__test__');
          }
          toast('Key works: ' + out.slice(0, 60));
        } catch (e) {
          toast('Key test failed: ' + (e.message || e).toString().slice(0, 120));
        }
        b.textContent = 'Test';
      });
    });
    /* ---- new-key model chips + autocomplete + live listing ---- */
    const pendingModels = [];
    const newLive = { ids: [] };
    const newModelInput = host.querySelector('#ah-new-model');
    const newDl = host.querySelector('#ah-dl-new');
    const newProv = host.querySelector('#ah-new-provider');
    function refreshNewDl() {
      fillDatalist(newDl, newProv ? newProv.value : '', newModelInput ? newModelInput.value : '', newLive.ids);
    }
    if (newModelInput) {
      newModelInput.addEventListener('input', refreshNewDl);
      newModelInput.addEventListener('focus', refreshNewDl);
    }
    if (newProv) newProv.addEventListener('change', () => { newLive.ids = []; refreshNewDl(); });
    function drawNewChips() {
      const box = host.querySelector('#ah-new-chips');
      if (!box) return;
      box.innerHTML = pendingModels.map((m, i) =>
        '<span class="inline-flex items-center gap-1 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1">' + esc(m) +
        ' <button data-new-chip="' + i + '" class="text-slate-500 hover:text-rose-500 font-bold">×</button></span>').join('');
      box.querySelectorAll('[data-new-chip]').forEach(b => {
        b.addEventListener('click', () => { pendingModels.splice(Number(b.getAttribute('data-new-chip')), 1); drawNewChips(); });
      });
    }
    const newAdd = host.querySelector('#ah-new-model-add');
    if (newAdd) newAdd.addEventListener('click', () => {
      const v = (newModelInput.value || '').trim();
      if (!v) return;
      if (!pendingModels.includes(v)) pendingModels.push(v);
      newModelInput.value = '';
      refreshNewDl();
      drawNewChips();
    });
    const newList = host.querySelector('#ah-new-model-list');
    if (newList) newList.addEventListener('click', async () => {
      const live = host.querySelector('#ah-new-live');
      const key = (host.querySelector('#ah-new-key').value || '').trim();
      const provider = newProv.value;
      const endpoint = (host.querySelector('#ah-new-endpoint').value || '').trim();
      if (!key) { toast('Paste an API key first.'); return; }
      newList.textContent = '…';
      try {
        const ids = await H.listModelsLive(provider, key, endpoint);
        newLive.ids = ids;
        refreshNewDl();
        live.innerHTML = '<p class="font-bold mb-1">' + ids.length + ' models on this key — tick to add, then Add selected:</p>' +
          '<div class="space-y-0.5 border border-slate-200 dark:border-slate-800 rounded-lg p-2">' +
          ids.map(id => '<label class="flex items-center gap-2 font-mono cursor-pointer"><input type="checkbox" data-live-model value="' + esc(id) + '"' +
            (pendingModels.includes(id) ? ' checked disabled' : '') + '> ' + esc(id) + '</label>').join('') + '</div>' +
          '<button id="ah-new-live-add" class="mt-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] rounded-lg">Add selected</button>';
        live.querySelector('#ah-new-live-add').addEventListener('click', () => {
          live.querySelectorAll('[data-live-model]:checked:not([disabled])').forEach(c => {
            if (!pendingModels.includes(c.value)) pendingModels.push(c.value);
          });
          drawNewChips();
          toast(pendingModels.length + ' model(s) staged.');
        });
      } catch (e) {
        live.textContent = 'Could not list: ' + String((e && e.message) || e).slice(0, 140);
      }
      newList.textContent = 'List from key';
    });
    const add = host.querySelector('#ah-add-key');
    if (add) add.addEventListener('click', () => {
      const provider = host.querySelector('#ah-new-provider').value;
      const label = host.querySelector('#ah-new-label').value.trim() || ((H.PROVIDERS[provider] || {}).label || provider);
      const key = host.querySelector('#ah-new-key').value.trim();
      const typed = (host.querySelector('#ah-new-model').value || '').trim();
      if (typed && !pendingModels.includes(typed)) pendingModels.push(typed);
      const endpoint = host.querySelector('#ah-new-endpoint').value.trim();
      if (!key) { toast('Paste an API key first.'); return; }
      if (provider === 'custom' && !endpoint) { toast('Custom needs an endpoint URL.'); return; }
      const rec = H.addCloudKey({ provider: provider, label: label, key: key, models: pendingModels.slice(), endpoint: endpoint });
      const firstEp = rec.id + '##0';
      // first credential ever: pre-wire every feature to it so AI appears everywhere
      const routes = H.FEATURES.every(f => H.getRoute(f.id) === 'off');
      if (routes) H.FEATURES.forEach(f => H.setRoute(f.id, firstEp));
      try {
        localStorage.setItem('omni_api_key', key);
        localStorage.setItem('omni_api_provider', provider);
        if (rec.models[0]) localStorage.setItem('omni_api_model_custom', rec.models[0]);
        else localStorage.removeItem('omni_api_model_custom');
        if (rec.models[0]) localStorage.setItem('omni_api_model', rec.models[0]);
        else localStorage.removeItem('omni_api_model');
        if (endpoint) localStorage.setItem('omni_api_endpoint', endpoint);
        else localStorage.removeItem('omni_api_endpoint');
      } catch (e) { /* ignore */ }
      try { window.dispatchEvent(new CustomEvent('anthocyan-keys-changed')); } catch (e) { /* ignore */ }
      toast('Key added with ' + rec.models.length + ' model(s) — AI features are now available.');
      render();
    });
    /* ---- per-key model management ---- */
    host.querySelectorAll('[data-ah-models]').forEach(b => {
      b.addEventListener('click', () => {
        const panel = host.querySelector('[data-ah-models-panel="' + b.getAttribute('data-ah-models') + '"]');
        if (panel) panel.classList.toggle('hidden');
      });
    });
    host.querySelectorAll('[data-ah-model-add]').forEach(inp => {
      const id = inp.getAttribute('data-ah-model-add');
      const dl = host.querySelector('#ah-dl-' + id);
      const rec = H.cloudKeys().find(k => k.id === id);
      const go = () => fillDatalist(dl, rec ? rec.provider : '', inp.value, []);
      inp.addEventListener('input', go);
      inp.addEventListener('focus', go);
    });
    host.querySelectorAll('[data-ah-model-addbtn]').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-ah-model-addbtn');
        const inp = host.querySelector('[data-ah-model-add="' + id + '"]');
        const v = (inp.value || '').trim();
        if (!v) return;
        const list = H.cloudKeys();
        const rec = list.find(k => k.id === id);
        if (!rec) return;
        rec.models = rec.models || [];
        if (!rec.models.includes(v)) rec.models.push(v);
        rec.model = rec.models[0] || '';
        H.saveCloudKeys(list);
        render();
      });
    });
    host.querySelectorAll('[data-ah-model-del]').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-ah-model-del');
        const m = b.getAttribute('data-model');
        const list = H.cloudKeys();
        const rec = list.find(k => k.id === id);
        if (!rec) return;
        rec.models = (rec.models || []).filter(x => x !== m);
        rec.model = rec.models[0] || '';
        H.FEATURES.forEach(f => {
          const r = H.getRoute(f.id);
          if (r === id || (r && r.indexOf(id + '##') === 0)) {
            const eps = H.listEndpoints();
            H.setRoute(f.id, eps.length ? eps[0].id : 'off');
          }
        });
        H.saveCloudKeys(list);
        render();
      });
    });
    host.querySelectorAll('[data-ah-model-list]').forEach(b => {
      b.addEventListener('click', async () => {
        const id = b.getAttribute('data-ah-model-list');
        const rec = H.cloudKeys().find(k => k.id === id);
        const live = host.querySelector('[data-ah-model-live="' + id + '"]');
        if (!rec || !live) return;
        b.textContent = '…';
        try {
          const ids = await H.listModelsLive(rec.provider, rec.key, rec.endpoint);
          const fresh = ids.filter(x => !(rec.models || []).includes(x));
          live.innerHTML = '<p class="font-bold mb-1">' + ids.length + ' on key (' + fresh.length + ' new):</p>' +
            '<div class="space-y-0.5 border border-slate-200 dark:border-slate-800 rounded-lg p-2">' +
            ids.slice(0, 60).map(x => '<label class="flex items-center gap-2 font-mono cursor-pointer"><input type="checkbox" data-live-pick value="' + esc(x) + '"' +
              ((rec.models || []).includes(x) ? ' checked disabled' : '') + '> ' + esc(x) + '</label>').join('') + '</div>' +
            '<button data-live-addbtn="' + id + '" class="mt-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] rounded-lg">Add selected</button>';
          live.querySelector('[data-live-addbtn]').addEventListener('click', () => {
            const list = H.cloudKeys();
            const r2 = list.find(k => k.id === id);
            live.querySelectorAll('[data-live-pick]:checked:not([disabled])').forEach(c => {
              r2.models = r2.models || [];
              if (!r2.models.includes(c.value)) r2.models.push(c.value);
            });
            r2.model = r2.models[0] || '';
            H.saveCloudKeys(list);
            render();
          });
        } catch (e) {
          live.textContent = 'Could not list: ' + String((e && e.message) || e).slice(0, 140);
        }
        b.textContent = 'List from key';
      });
    });
    const save = host.querySelector('#ah-p-save');
    if (save) save.addEventListener('click', () => {
      const p = H.personal.get();
      p.notes = host.querySelector('#ah-p-notes').value;
      p.struggles = host.querySelector('#ah-p-struggles').value.split(',').map(s => s.trim()).filter(Boolean).slice(0, 20);
      H.personal.save(p);
      toast('Personal intelligence saved.');
    });
    const clear = host.querySelector('#ah-p-clear');
    if (clear) clear.addEventListener('click', () => {
      if (!confirm('Forget ALL personal intelligence (quiz history, struggles, notes)?')) return;
      H.personal.clear();
      render();
    });
    host.querySelectorAll('[data-ah-quiz-del]').forEach(b => {
      b.addEventListener('click', () => {
        const p = H.personal.get();
        delete p.quiz[b.getAttribute('data-ah-quiz-del')];
        H.personal.save(p);
        render();
      });
    });
  }

  // render fresh every time Settings opens (routes/keys may change elsewhere)
  if (typeof window.toggleSettings === 'function' && !window.__aiSettingsWrapped) {
    window.__aiSettingsWrapped = true;
    const orig = window.toggleSettings;
    window.toggleSettings = function () {
      const r = orig.apply(this, arguments);
      try { render(); } catch (e) { /* ignore */ }
      return r;
    };
  }
  window.addEventListener('anthocyan:ai-routes', () => {
    const modal = document.getElementById('settings-modal');
    if (modal && !modal.classList.contains('hidden')) {
      const ae = document.activeElement;
      const typing = ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA');
      if (!typing) { try { render(); } catch (e) { /* ignore */ } }
    }
  });

  window.AISettings = { render: render };
})();
