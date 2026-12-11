/* Anthocyan AI 8.1 humanizer + rephrase engine v2.
 * Wraps (never breaks) the built-in humanizeText/runHumanizerUI when present.
 * Fixes v1 bugs (synonym arrays stringified, dead transition scan) and adds
 * rhythm, asides, fragments, flow repair, and a Clarity rephrase mode. */
(function () {
  'use strict';
  const D = () => window.HUMANIZER_DATA;
  const SENT_RE = /(?:[^.!?]|\.(?=\d))+[.!?]+/g;

  function splitSents(para) {
    const s = String(para || '');
    const m = s.match(SENT_RE) || [];
    let rest = s;
    for (const x of m) { rest = rest.replace(x, ''); }
    const out = m.map(x => x.trim()).filter(Boolean);
    if (rest.trim()) out.push(rest.trim());
    if (!out.length && s.trim()) out.push(s.trim());
    return out;
  }
  function capSentences(text) {
    return String(text || '').split(/\n+/).map(p => splitSents(p).map(cap).join(' ')).join('\n');
  }
  function cap(s) {
    const i = s.search(/[A-Za-z]/);
    return i < 0 ? s : s.slice(0, i) + s[i].toUpperCase() + s.slice(i + 1);
  }
  function lowerFirst(s) {
    const m = s.match(/^([A-Za-z]+)/);
    if (!m) return s;
    const w = m[1];
    if (w === 'I' || /^[A-Z]{2,}$/.test(w)) return s;
    return w.charAt(0).toLowerCase() + w.slice(1) + s.slice(w.length);
  }
  function escRx(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
  /* String-valued maps (TELLS, FORMALIZE, SIMPLIFY): straight replacement. */
  function applyMap(text, map, p) {
    const keys = Object.keys(map).sort((a, b) => b.length - a.length);
    for (const k of keys) {
      if (Math.random() > p) continue;
      const re = new RegExp('\\b' + escRx(k) + '\\b', 'gi');
      text = text.replace(re, (m) => {
        const r = map[k];
        return /^[A-Z]/.test(m) ? cap(r) : r;
      });
    }
    return text;
  }
  /* Words whose common senses collide (ice cream, teddy bear, take place):
     never synonym-swapped. Variants referencing them stay safe automatically. */
  const SYN_SKIP = new Set(('like close down time place way work thing part bear beat brief bright ' +
    'burden burn burst buy cabin calm care cast catch champion charm chase cheer chill circle claim clash ' +
    'class classic clean clear clip content complete contract desert console compound converse corner ' +
    'correct cost crack crash crawl cream criminal crisp crop cross crunch crush cry curb cure current ' +
    'curse cushion custom cycle first pretty very appear ask answer become begin bound slow early old ' +
    'dynamic engage want dream dislike defy decline accept embrace elude dispute concede command direct ' +
    'control certify drill dodge enter exit establish initiate construct contest dare assist egg').split(' '));
  /* Connectors that must not swap at sentence start (", however" needs its comma). */
  const GUARD_START = new Set(['also', 'but', 'and', 'or', 'so', 'yet', 'for', 'nor']);
  /* key -> pattern tested against the ~24 chars BEFORE the match; hit = leave alone. */
  const GUARD_BEFORE_SRC = {
    end: '(the|an|this|that|no|any|happy|bitter|dead|loose|deep|front|back|tail)[\\s-]+$',
    start: '(the|a|an|this|that|fresh|new|flying|standing|head|jump|kick|running|quick)[\\s-]+$',
    need: '\\bin[\\s-]+$', demand: '\\b(in|and|on)[\\s-]+$', conclude: '\\bin[\\s-]+$',
    effect: '\\b(in|special|sound|side|on)[\\s-]+$', delight: '\\b(pure|sheer|absolute|great|turkish)[\\s-]+$',
    drive: '\\b(hard|disk|test|sunday|scenic|long|country)[\\s-]+$', certain: '\\ba[\\s-]+$',
    duck: '\\b(lame|sitting)[\\s-]+$',
    break: '\\b(a|the|take|took|taking|lunch|coffee|spring|winter|commercial|give|gave)[\\s-]+$',
    many: '\\bhow[\\s-]+$', good: '\\bdo[\\s-]+$', escape: '\\bfire[\\s-]+$',
    copy: '\\b(hard|backup|certified|pilot|review|advance|master|courtesy)[\\s-]+$',
    same: '\\b(exact|the|this|that|very|much|all)[\\s-]+$',
    use: '\\b(in|for)[\\s-]+$',
    about: '\\b(think|thinking|thought|dream|dreaming|dreamt|worry|worrying|worried|care|caring|' +
      'ask|asking|asked|hear|hearing|heard|learn|learning|learnt|learned|know|knowing|knew|' +
      'talk|talking|speak|speaking|read|reading|wonder|wondering|forget|forgetting|forgot|complaining|complained)[\\s-]+$'
  };
  /* key -> pattern tested against the ~24 chars AFTER the match; hit = leave alone. */
  const GUARD_AFTER_SRC = {
    make: '^[\\s-]+(up|out|off|over|through|back|away|along|about|into|onto|down|around|sure|sense|do|of|believe|nice|time|waves|ends)\\b',
    get: '^[\\s-]+(up|out|off|over|through|back|away|along|about|into|onto|down|around|going|lost|on|married|even|real|with|ahead|behind|busy|together|ready|set|rich|better|worse|sick|tired|old|big|well|drunk)\\b',
    give: '^[\\s-]+(up|out|off|over|through|back|away|along|about|into|onto|down|around|birth|chase|rise|pause|credit|thanks|and)\\b',
    show: '^[\\s-]+(up|out|off|around)\\b', help: '^[\\s-]+(out|to|along)\\b',
    think: '^[\\s-]+(about|of|over|through|up|twice|straight|alike|tank|piece)\\b',
    bring: '^[\\s-]+(up|out|off|over|through|back|away|along|about|into|onto|down|around|forth|to|home)\\b',
    carry: '^[\\s-]+(up|out|off|over|through|back|away|along|about|into|onto|down|around|on|forth)\\b',
    break: '^[\\s-]+(up|out|off|over|through|back|away|along|about|into|onto|down|around|even|rank|bread|wind|ground|cover|free|news|in|dancing|dance)\\b',
    build: '^[\\s-]+(up|out|off|on|upon|around)\\b',
    draw: '^[\\s-]+(attention|conclusions|crowd|breath|blood|fire|parallels|up|out|near|even|first|a blank|the line|straws)\\b',
    use: '^[\\s-]+(of|by|case|tax)\\b', need: '^[\\s-]+to\\b',
    end: '^[\\s-]+(of|user|users|game|zone|table)\\b', start: '^[\\s-]+(of|up)\\b',
    depart: '^[\\s-]+from\\b', compose: '^[\\s-]+(yourself|oneself)\\b', defer: '^[\\s-]+to\\b',
    fast: '^[\\s-]+(asleep|fashion|track|lane)\\b',
    drive: '^[\\s-]+(by|around|past)\\b',
    about: '^[\\s-]+(time|face|to|a|an|the|half|dozen|\\d)\\b',
    new: '^[\\s-]+(year|moon|deal|normal|kid|blood|wave|school|age|testament)\\b',
    small: '^[\\s-]+(talk|print|wonder|hours|business|businesses|cap|batch)\\b',
    dark: '^[\\s-]+(mode|matter|web|money|pattern|chocolate|side|ages|humor|humour)\\b',
    empty: '^[\\s-]+(out|the|a|an|it|them|everything|nester|nesters|calorie|calories)\\b', busy: '^[\\s-]+(work|signal)\\b',
    cold: '^[\\s-]+(call|open|case|email|shoulder|feet|turkey|war|front|sore|brew|blooded|blood)\\b',
    dry: '^[\\s-]+(humor|humour|run|wit|january|dock|cough|clean|cleaning|erase|aged)\\b',
    hard: '^[\\s-]+(drive|pass|launch|stop|out|hat|feelings|truth|line|no|sell|bounce|fork|copy|reset|seltzer|boiled|boil|core|hearted|nosed|won)\\b',
    bad: '^[\\s-]+(blood|hair|actor|faith|trip|debt|mouth|boy)\\b',
    good: '^[\\s-]+(morning|afternoon|evening|night|grief|faith|times|lord|god|vibes|hair|friday|looking|natured|hearted)\\b',
    best: '^[\\s-]+(friend|regards|wishes|seller|case|effort|dressed)\\b',
    better: '^[\\s-]+(late|luck|safe|half|angels|days|off|than)\\b',
    broken: '^[\\s-]+(english|record|down)\\b', false: '^[\\s-]+(alarm|start|positive|negative|flag|bottom)\\b',
    true: '^[\\s-]+(crime|love|story|believer|north|colors)\\b', exact: '^[\\s-]+(same|opposite)\\b',
    definite: '^[\\s-]+article\\b', doom: '^[\\s-]+scrolling\\b', deadly: '^[\\s-]+(serious|silent|accurate)\\b',
    common: '^[\\s-]+(sense|ground|law|cause|decency|era|cold)\\b', curious: '^[\\s-]+case\\b',
    happy: '^[\\s-]+(hour|birthday|camper|meal|place|wife|go)\\b', dull: '^[\\s-]+(pain|ache|knife|blade|roar)\\b',
    active: '^[\\s-]+(volcano|duty|wear|shooter|investing|directory|voice|recall|transport|measure)\\b',
    deep: '^[\\s-]+(dive|end|state|fake|cover|clean|cut|breath|freeze|seated|rooted|fried)\\b',
    brave: '^[\\s-]+(new|the|a|storms|elements)\\b', combat: '^[\\s-]+pay\\b', battle: '^[\\s-]+royale\\b',
    delight: '^[\\s-]+in\\b', earn: '^[\\s-]+(respect|trust|praise|admiration|degree|spot|stripes)\\b',
    cancel: '^[\\s-]+(culture|out)\\b', admit: '^[\\s-]+(patients|one)\\b',
    contradict: '^[\\s-]+(yourself|himself|herself|themselves|itself)\\b',
    deliver: '^[\\s-]+(a baby|on)\\b', duck: '^[\\s-]+(sauce|face)\\b', escape: '^[\\s-]+room\\b',
    cheap: '^[\\s-]+(shot|date|thrills)\\b', reason: '^[\\s-]+(with|out|together|code)\\b'
  };
  /* Extra guards for TELL/FORMALIZE/SIMPLIFY keys (same tables, more entries). */
  Object.assign(GUARD_BEFORE_SRC, {
    got: '(have|has|had|\'ve|\'d)[\\s-]+$', harness: '(horse|climbing|safety)[\\s-]+$',
    testament: '(old|new)[\\s-]+$', lots: '(parking|vacant|empty)[\\s-]+$',
    tons: '(metric|short|long)[\\s-]+$', check: '(rain)[\\s-]+$', fix: '(quick|easy)[\\s-]+$',
    hack: '(life|growth|kitchen)[\\s-]+$', lit: '(poorly|dimly|well|brightly|softly)[\\s-]+$',
    sick: '(call|called|calls|calling|feeling|feel|felt)[\\s-]+$',
    trash: '(the|out)[\\s-]+$', crap: '(holy)[\\s-]+$',
    crash: '(car|plane|stock|market|computer|system)[\\s-]+$',
    pad: '(launch|landing|shoulder|knee|elbow|brake|ink|mouse)[\\s-]+$',
    hood: '(car|the|under|open|pop)[\\s-]+$', wheels: '(training|hot|big|spinning)[\\s-]+$'
  });
  Object.assign(GUARD_AFTER_SRC, {
    fix: '[\\s-]+(dinner|breakfast|lunch|supper|meal|drink|up)\\b',
    check: '[\\s-]+(in|out|up|on|off)\\b', got: '[\\s-]+to\\b',
    landscape: '[\\s-]+(photo|photography|mode|painting|architecture|design)\\b',
    navigate: '[\\s-]+(the menu|menus|to|back|forward|away|around)\\b',
    navigating: '[\\s-]+(the menu|menus|to|back|forward|away|around)\\b',
    leverage: '[\\s-]+(ratio|ratios)\\b', unlock: '[\\s-]+(achievement|achievements|skin|trophy)\\b',
    foster: '[\\s-]+(care|child|children|home|parent|parents|youth|dog|cat)\\b',
    fostering: '[\\s-]+(a|an|dogs|cats|children|youth|kittens|puppies)\\b',
    dynamic: '[\\s-]+(pricing|range|typing|island|import|route)\\b', optimize: '[\\s-]+for\\b',
    showcase: '[\\s-]+(event|show|home)\\b', highlight: '[\\s-]+(reel|reels|show)\\b',
    comprehensive: '[\\s-]+(exam|exams)\\b', groundbreaking: '[\\s-]+ceremony\\b',
    overall: '[\\s-]+(winner|winners|champion|victory|score)\\b', hence: '[\\s-]+the\\b',
    holistic: '[\\s-]+(care|admissions|health|medicine|review)\\b',
    unpack: '[\\s-]+(your|the|my|his|her|their|boxes|bags|luggage|suitcase)\\b',
    'scratch the surface': '[\\s-]+of\\b',
    disruptive: '[\\s-]+(student|students|behavior|behaviour|technology|technologies|innovation)\\b',
    ecosystem: '[\\s-]+(health|collapse|services|restoration|based)\\b',
    vertical: '[\\s-]+(jump|integration|leap|takeoff|video|garden|farming|blinds)\\b',
    charming: '[\\s-]+(man|men|guy|fellow|host)\\b', revolutionary: '[\\s-]+war\\b',
    myriad: '[\\s-]+of\\b', plethora: '[\\s-]+of\\b', paramount: '[\\s-]+(chief|leader)\\b',
    purchase: '[\\s-]+(order|orders|price)\\b', retain: '[\\s-]+(counsel|water)\\b',
    secure: '[\\s-]+(the building|the area|the perimeter|the border|the room|the site)\\b',
    acquire: '[\\s-]+a taste\\b', inquire: '[\\s-]+within\\b',
    manifest: '[\\s-]+destiny\\b', explicit: '[\\s-]+(content|lyrics|scenes|material)\\b',
    initiate: '[\\s-]+contact\\b',
    deliberate: '[\\s-]+(indifference|choice|act|speed)\\b',
    determine: '[\\s-]+(the value|the cause|the facts|the amount|the extent|the truth|the location)\\b',
    attempt: '[\\s-]+(murder|suicide)\\b',
    shady: '[\\s-]+(tree|trees|area|spot)\\b', nightmare: '[\\s-]+(scenario|fuel)\\b',
    pro: '[\\s-]+bono\\b',
    fire: '[\\s-]+(drill|alarm|escape|extinguisher|station|hydrant|pit)\\b',
    lit: '[\\s-]+(room|match|candle|joint)\\b',
    sick: '[\\s-]+(day|days|leave|note)\\b',
    trash: '[\\s-]+(can|bag|day|talk)\\b',
    junk: '[\\s-]+(drawer|food|mail|yard|bond|dna|science)\\b',
    brew: '[\\s-]+(a|some|beer|coffee|tea|potion)\\b',
    java: '[\\s-]+(developer|code|program|programming|script|app)\\b',
    ride: '[\\s-]+(a|an|the|my|his|her|their|your|our|it|them|shotgun|out|along|high)\\b'
  });
  /* Keys replaced ONLY at sentence start (mid-sentence use means something else). */
  const START_ONLY = new Set(['accordingly']);
  const GUARD_BEFORE = {}, GUARD_AFTER = {};
  for (const k in GUARD_BEFORE_SRC) GUARD_BEFORE[k] = new RegExp(GUARD_BEFORE_SRC[k], 'i');
  for (const k in GUARD_AFTER_SRC) GUARD_AFTER[k] = new RegExp(GUARD_AFTER_SRC[k], 'i');
  /* Guard-aware string-map application for TELL/FORMALIZE/SIMPLIFY maps. */
  function applyMapGuarded(text, map, p) {
    const keys = Object.keys(map).sort((a, b) => b.length - a.length);
    for (const k of keys) {
      if (Math.random() > p) continue;
      const kl = k.toLowerCase();
      const gb = GUARD_BEFORE[kl], ga = GUARD_AFTER[kl], so = START_ONLY.has(kl);
      const re = new RegExp('\\b' + escRx(k) + '\\b', 'gi');
      if (!gb && !ga && !so) {
        text = text.replace(re, (m) => (/^[A-Z]/.test(m) ? cap(map[k]) : map[k]));
        continue;
      }
      text = text.replace(re, (m, off, str) => {
        if (so && !(off === 0 || /[.!?;:]\s*$/.test(str.slice(0, off)))) return m;
        if (gb && gb.test(str.slice(Math.max(0, off - 28), off))) return m;
        if (ga && ga.test(str.slice(off + m.length, off + m.length + 28))) return m;
        return (/^[A-Z]/.test(m) ? cap(map[k]) : map[k]);
      });
    }
    return text;
  }

  /* Array-valued SYN map: pick a random variant per key, avoid repeating one. */
  function applySyn(text, p, mem) {
    mem = mem || {};
    const syn = D().SYN;
    const keys = Object.keys(syn).sort((a, b) => b.length - a.length);
    for (const k of keys) {
      if (SYN_SKIP.has(k)) continue;
      if (Math.random() > p) continue;
      const variants = syn[k];
      if (!variants || !variants.length) continue;
      const re = new RegExp('\\b' + escRx(k) + '\\b', 'gi');
      re.lastIndex = 0;
      if (!re.test(text)) continue;
      const fresh = variants.filter(v => !mem[v]);
      const pool = fresh.length ? fresh : variants;
      const choice = pool[Math.floor(Math.random() * pool.length)];
      mem[choice] = true;
      const gb = GUARD_BEFORE[k], ga = GUARD_AFTER[k], gs = GUARD_START.has(k);
      text = text.replace(re, (m, off, str) => {
        if (gs && (off === 0 || /[.!?;:]\s*$/.test(str.slice(0, off)) || /["(]\s*$/.test(str.slice(0, off)))) return m;
        if (gb && gb.test(str.slice(Math.max(0, off - 28), off))) return m;
        if (ga && ga.test(str.slice(off + m.length, off + m.length + 28))) return m;
        return (/^[A-Z]/.test(m) ? cap(choice) : choice);
      });
    }
    return text;
  }
  function deTell(text, p) { return applyMapGuarded(text, D().TELLS, p === undefined ? 0.95 : p); }

  function contractions(text, dir) {
    for (const pair of D().CONTRACTIONS) {
      const from = dir === 'short' ? pair[0] : pair[1];
      const to = dir === 'short' ? pair[1] : pair[0];
      if (!from || !to || from === to) continue;
      const re = new RegExp('\\b' + escRx(from) + '\\b', 'gi');
      text = text.replace(re, (m) => (/^[A-Z]/.test(m) ? cap(to) : to));
    }
    return text;
  }
  function fillerCut(text) {
    for (const rule of D().FILLERS) {
      const idx = rule.indexOf('|');
      const pat = rule.slice(0, idx), rep = rule.slice(idx + 1);
      text = text.replace(new RegExp('\\b' + escRx(pat), 'gi'), rep);
    }
    return text;
  }
  function cleanup(text) {
    return text.replace(/[’‘]/g, "'").replace(/[“”]/g, '"')
      .replace(/\s+/g, ' ').replace(/\s,/g, ',').replace(/\s\./g, '.')
      .replace(/,,+/g, ',').replace(/\.\.+/g, '.').replace(/\s+([!?;:])/g, '$1')
      .replace(/,\s*\./g, '.').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')')
      .replace(/^\s*[,;:]+/, '').replace(/,\s*$/, '').trim();
  }
  /* Deterministic flow repair shared by Fluency/Clarity/humanize pre-pass. */
  function repairFlow(text) {
    let t = String(text || '');
    t = t.replace(/\b([a-zA-Z]+)\s+\1\b/gi, '$1'); // doubled word
    t = t.replace(/\s+([,.!?;:])/g, '$1').replace(/([,.!?;:])([A-Za-z])/g, '$1 $2');
    t = t.replace(/([.!?]\s+)([a-z])/g, (m, p, c) => p + c.toUpperCase());
    t = t.replace(/\bi\b/g, 'I');
    t = t.replace(/\ba\s+([aeiouAEIOU]\w*)/g, 'an $1'); // a apple -> an apple
    t = t.replace(/\bAn\s+([b-df-hj-np-tv-zB-DF-HJ-NP-TV-Z]\w*)/g, 'A $1');
    t = t.replace(/\ban\s+([b-df-hj-np-tv-zB-DF-HJ-NP-TV-Z]\w*)/g, 'a $1');
    t = t.replace(/\bw\/o\b/g, 'without').replace(/\bw\/\b/g, 'with').replace(/\bb\/c\b/gi, 'because');
    t = t.replace(/&/g, 'and').replace(/\be\.g\./gi, 'for example,').replace(/\bi\.e\./gi, 'that is,');
    t = t.replace(/\s{2,}/g, ' ');
    return t.trim().replace(/^([a-z])/, (m, c) => c.toUpperCase());
  }
  function ensureTerminal(text) {
    return String(text || '').split(/\n+/).map(p => {
      p = p.trim();
      if (!p) return p;
      return /[.!?:;"')\]]$/.test(p) ? p : p + '.';
    }).join('\n');
  }
  function burstify(sentences, intensity) {
    const out = [];
    let i = 0;
    while (i < sentences.length) {
      const cur = sentences[i], nxt = sentences[i + 1];
      const cw = cur.split(/\s+/).length;
      if (nxt && cw < 9 && Math.random() < 0.5 * intensity) {
        const joint = Math.random() < 0.5 ? ', and ' : '; ';
        out.push(cleanup(cur.replace(/[.!?]+$/, '') + joint + lowerFirst(nxt)));
        i += 2;
        continue;
      }
      if (cw > 28 && Math.random() < 0.65 * intensity) {
        const m = cur.match(/^(.{60,}?)\s+(and|but|because|since|while|which|who|where|so|yet)\s+(.{15,})$/i);
        if (m) {
          out.push(cleanup(m[1] + '.'));
          out.push(cap(cleanup(m[2] + ' ' + m[3])));
          i++;
          continue;
        }
      }
      out.push(cur);
      i++;
    }
    return out;
  }
  /* Punctuation rhythm: some commas become semicolons or em-dashes. */
  function rhythmate(sentences, style, p) {
    if (!p) return sentences;
    const dashy = style !== 'academic' && style !== 'technical' && style !== 'formal';
    return sentences.map(s => {
      if (s.split(/\s+/).length < 12) return s;
      if (Math.random() < p * 0.5 && /,\s+(and|but|or|so|yet)\s+/i.test(s)) {
        s = s.replace(/,\s+(and|but|or|so|yet)\s+/i, '; ');
      } else if (dashy && Math.random() < p * 0.4 && /,\s+which\s+/i.test(s)) {
        s = s.replace(/,\s+which\s+/i, ' — which ');
      } else if (dashy && Math.random() < p * 0.3 && /\s+-\s+/.test(s)) {
        s = s.replace(/\s+-\s+/, ' — ');
      }
      return s;
    });
  }
  function hookify(sentences, style, p, paraIdx) {
    const pool = (D().TRANSITIONS[style] || D().TRANSITIONS.casual);
    const used = {};
    return sentences.map((s, si) => {
      if (Math.random() > p) return s;
      const first = ((s.toLowerCase().match(/^[a-z']+/) || [''])[0]);
      const taken = ['you', 'honestly', 'frankly', 'essentially', 'furthermore', 'consequently', 'moreover', 'however', 'meanwhile', 'specifically', 'picture', 'consider', 'without', 'therefore', 'thus', 'hence'];
      if (taken.includes(first)) return s;
      const fresh = pool.filter(h => !used[h]);
      const h = (fresh.length ? fresh : pool)[Math.floor(Math.random() * (fresh.length ? fresh.length : pool.length))];
      used[h] = true;
      if (paraIdx > 0 && si === 0 && Math.random() < 0.5) return s;
      return h + lowerFirst(s);
    });
  }
  /* Splice a parenthetical aside after a mid-sentence comma. */
  function asideify(sentences, style, p) {
    const pool = (D().ASIDES || {})[style];
    if (!pool || !pool.length || !p) return sentences;
    let spent = false;
    return sentences.map(s => {
      if (spent || Math.random() > p) return s;
      if (s.split(/\s+/).length < 14 || s.includes('(')) return s;
      const m = s.match(/^(.{30,}?,\s+)(\S.{10,})$/);
      if (!m) return s;
      spent = true;
      return m[1] + pool[Math.floor(Math.random() * pool.length)] + ' ' + lowerFirst(m[2]);
    });
  }
  /* Append a punchy fragment after a long sentence. */
  function fragmentize(sentences, style, p) {
    const pool = (D().FRAGMENTS || {})[style];
    if (!pool || !pool.length || !p) return sentences;
    const out = [];
    for (const s of sentences) {
      out.push(s);
      if (s.split(/\s+/).length >= 22 && Math.random() < p) {
        out.push(pool[Math.floor(Math.random() * pool.length)]);
      }
    }
    return out;
  }

  const CONFIDENT = { might: 'will', perhaps: 'clearly', possibly: 'likely', 'could be': 'is', seems: 'is', 'might be': 'is', maybe: 'certainly', fairly: '', quite: '', rather: '', 'sort of': 'somewhat', 'kind of': 'somewhat' };
  const PIPES = {
    casual: { tell: 1, syn: 0.22, contract: 'short', burst: 0.5, trans: 'casual', hookP: 0.14, asideP: 0.07, fragP: 0.06, rhythm: 0.12, flow: 1 },
    academic: { tell: 1, syn: 0.12, contract: 'full', burst: 0.15, trans: 'academic', hookP: 0.1, asideP: 0, fragP: 0, rhythm: 0.06, flow: 1 },
    creative: { tell: 1, syn: 0.35, contract: null, burst: 0.7, trans: 'creative', hookP: 0.16, asideP: 0.06, fragP: 0.07, rhythm: 0.14, flow: 1 },
    lyrical: { tell: 1, syn: 0.3, contract: null, burst: 0.6, trans: 'lyrical', hookP: 0.14, asideP: 0.05, fragP: 0, rhythm: 0.16, flow: 1 },
    formal: { tell: 1, syn: 0.1, contract: 'full', formalize: 1, burst: 0.1, trans: 'formal', hookP: 0.08, asideP: 0, fragP: 0, rhythm: 0.05, flow: 1 },
    concise: { tell: 1, syn: 0.08, contract: null, filler: 1, burst: 0.3, trans: 'concise', hookP: 0.06, asideP: 0, fragP: 0.05, rhythm: 0.08, flow: 1 },
    persuasive: { tell: 1, syn: 0.2, contract: 'short', confident: 1, burst: 0.4, trans: 'persuasive', hookP: 0.15, asideP: 0.04, fragP: 0.07, rhythm: 0.1, flow: 1 },
    journalistic: { tell: 1, syn: 0.12, contract: null, burst: 0.35, trans: 'journalistic', hookP: 0.12, asideP: 0.03, fragP: 0.04, rhythm: 0.08, flow: 1 },
    technical: { tell: 1, syn: 0.05, contract: 'full', burst: 0.05, trans: 'technical', hookP: 0.05, asideP: 0, fragP: 0, rhythm: 0.03, flow: 1 },
    vivid: { tell: 1, syn: 0.4, contract: null, burst: 0.8, trans: 'vivid', hookP: 0.16, asideP: 0.07, fragP: 0.1, rhythm: 0.16, flow: 1 }
  };
  function runPipeline(text, pipe) {
    const mem = {};
    let paras = String(text || '').split(/\n+/).map(s => s.trim()).filter(Boolean);
    if (pipe.flow) paras = paras.map(repairFlow);
    if (pipe.tell) paras = paras.map(p => deTell(p, pipe.tell === 1 ? 0.95 : 0.6));
    if (pipe.filler) paras = paras.map(fillerCut);
    if (pipe.formalize) paras = paras.map(p => applyMapGuarded(p, D().FORMALIZE, 0.9));
    if (pipe.confident) paras = paras.map(p => applyMap(p, CONFIDENT, 0.8));
    paras = paras.map(p => applySyn(p, pipe.syn || 0, mem));
    if (pipe.contract) paras = paras.map(p => contractions(p, pipe.contract));
    paras = paras.map(p => burstify(splitSents(p), pipe.burst || 0));
    paras = paras.map((ss, i) => hookify(ss, pipe.trans, pipe.hookP || 0, i));
    paras = paras.map(ss => rhythmate(ss, pipe.trans, pipe.rhythm || 0));
    paras = paras.map(ss => asideify(ss, pipe.trans, pipe.asideP || 0));
    paras = paras.map(ss => fragmentize(ss, pipe.trans, pipe.fragP || 0));
    paras = paras.map(ss => ss.map(cap).join(' '));
    return paras.map(cleanup).filter(Boolean).join('\n\n');
  }
  function run(text, style) {
    const pipe = PIPES[style] || PIPES.casual;
    return runPipeline(text, pipe);
  }

  function countTells(text) {
    const low = ' ' + String(text || '').toLowerCase() + ' ';
    let n = 0;
    for (const k of Object.keys(D().TELLS)) {
      const re = new RegExp('\\b' + escRx(k) + '\\b', 'g');
      const m = low.match(re);
      if (m) n += m.length;
    }
    return n;
  }
  function humanScore(original, rewritten) {
    try {
      const sents = splitSents(rewritten);
      const lens = sents.map(s => s.split(/\s+/).length).filter(n => n > 0);
      const mean = lens.reduce((a, b) => a + b, 0) / Math.max(1, lens.length);
      const variance = lens.reduce((a, b) => a + (b - mean) * (b - mean), 0) / Math.max(1, lens.length);
      const burst = mean ? Math.sqrt(variance) / mean : 0;
      const words = String(rewritten || '').toLowerCase().match(/[a-z']+/g) || [];
      const diversity = words.length ? (new Set(words).size / words.length) : 0;
      const tells = countTells(rewritten);
      const tellDensity = words.length ? tells / words.length : 0;
      // repetition: share of the most common content word
      const freq = {};
      words.forEach(w => { if (w.length > 3) freq[w] = (freq[w] || 0) + 1; });
      let top = 0;
      for (const k in freq) { if (freq[k] > top) top = freq[k]; }
      const repeatShare = words.length ? top / words.length : 0;
      // punctuation rhythm: humans mix ; : — ? ! " ()
      const marks = (String(rewritten).match(/[;:—–?!()"]/g) || []).length;
      const rhythm = words.length ? marks / words.length : 0;
      // contractions read human in most styles
      const contr = (String(rewritten).match(/\b\w+'(t|re|ve|ll|d|s|m)\b/gi) || []).length;
      const contrRate = words.length ? contr / words.length : 0;
      let score = 0;
      score += Math.max(0, 25 - Math.abs(burst - 0.6) * 34);
      score += Math.max(0, Math.min(20, (diversity - 0.3) * 80));
      score += Math.max(0, 20 - tellDensity * 700);
      score += (mean >= 10 && mean <= 26) ? 15 : Math.max(0, 15 - Math.abs(mean - 18) * 0.8);
      score += Math.max(0, 8 - repeatShare * 60);
      score += Math.max(0, Math.min(7, rhythm * 120));
      score += Math.max(0, Math.min(5, contrRate * 120));
      score = Math.max(2, Math.min(99, Math.round(score)));
      const label = score >= 85 ? 'Human' : score >= 65 ? 'Natural' : score >= 40 ? 'Mixed' : 'Robotic';
      const removed = Math.max(0, countTells(original) - tells);
      return { score: score, label: label, removed: removed };
    } catch (e) { return { score: 50, label: 'Mixed', removed: 0 }; }
  }

  /* Merge stub fragments into neighbors and split run-ons: the "make sense" core. */
  function normalizeSentences(text) {
    const out = [];
    for (const para of String(text || '').split(/\n+/).map(s => s.trim()).filter(Boolean)) {
      const ss = splitSents(para);
      const merged = [];
      for (const s of ss) {
        const w = s.split(/\s+/).length;
        if (w <= 3 && merged.length && !/[?!]$/.test(merged[merged.length - 1])) {
          merged[merged.length - 1] = cleanup(merged[merged.length - 1].replace(/[.!?]+$/, '') + ', ' + lowerFirst(s));
        } else {
          merged.push(s);
        }
      }
      out.push(burstify(merged, 0.9).map(cap).join(' '));
    }
    return out.map(cleanup).filter(Boolean).join('\n\n');
  }

  const MODES = {
    /* Conservative pass: fix mechanics, keep the author's voice and words. */
    fluency(text) {
      let t = repairFlow(String(text || ''));
      t = deTell(t, 0.4);
      t = t.replace(/\s*-\s*/g, ' - ');
      t = ensureTerminal(t);
      t = capSentences(t);
      return cleanup(t);
    },
    /* Flagship rephrase: smooth the flow AND make the meaning land. */
    clarity(text) {
      let t = repairFlow(String(text || ''));
      t = deTell(t, 0.85);
      t = fillerCut(t);
      t = applyMapGuarded(t, D().SIMPLIFY, 0.45);
      t = contractions(t, 'short');
      t = normalizeSentences(t);
      t = ensureTerminal(t);
      // one clarifying connective per paragraph when it reads choppy
      const paras = t.split(/\n\n/).map(p => {
        const ss = splitSents(p);
        if (ss.length >= 3 && !/^(however|meanwhile|for example|in contrast|as a result|on top of that)\b/i.test(ss[1])) {
          ss[1] = 'In practice, ' + lowerFirst(ss[1]);
        }
        return ss.join(' ');
      });
      return paras.map(cleanup).join('\n\n');
    },
    shorten(text) {
      let t = repairFlow(String(text || ''));
      t = fillerCut(t);
      t = deTell(t, 0.7);
      t = t.replace(/\([^()]{0,60}\)/g, '');
      t = t.replace(/\b(the fact that|the question of whether|the issue of)\b/gi, '');
      t = t.replace(/\b(in the process of|in the course of)\b/gi, 'during');
      t = applyMapGuarded(t, D().SIMPLIFY, 0.3);
      return cleanup(capSentences(ensureTerminal(t)));
    },
    expand(text) {
      let t = repairFlow(deTell(String(text || ''), 0.5));
      t = contractions(t, 'full');
      const paras = t.split(/\n+/).map(s => s.trim()).filter(Boolean);
      const conn = ['In other words, ', 'To put it another way, ', 'What this means is that ', 'Unpacked further, '];
      let ci = 0;
      return paras.map((p, i) => {
        if (i > 0 && p.split(/\s+/).length < 30) {
          const add = conn[ci++ % conn.length];
          return cleanup(add + lowerFirst(p));
        }
        return p;
      }).map(capSentences).map(cleanup).join('\n\n');
    },
    formal(text) {
      let t = repairFlow(String(text || ''));
      t = deTell(t, 0.9);
      t = applyMapGuarded(t, D().FORMALIZE, 0.95);
      t = contractions(t, 'full');
      t = t.replace(/\ba lot of\b/gi, 'many').replace(/\bkind of\b/gi, 'somewhat').replace(/\bsort of\b/gi, 'somewhat');
      t = t.replace(/!/g, '.');
      return cleanup(capSentences(ensureTerminal(t)));
    },
    simple(text) {
      let t = repairFlow(String(text || ''));
      t = deTell(t, 0.8);
      t = fillerCut(t);
      t = applyMapGuarded(t, D().SIMPLIFY, 0.9);
      t = contractions(t, 'short');
      t = normalizeSentences(t);
      return cleanup(ensureTerminal(t));
    }
  };

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  /* AI-polish row: visible only in a rephrase mode with humanize OFF and an AI route. */
  function updateRephraseAIRow() {
    try {
      const row = document.getElementById('rephrase-ai-row');
      if (!row) return;
      const modeSel = document.getElementById('rephrase-mode');
      const humT = document.getElementById('humanize-toggle');
      const mode = modeSel ? modeSel.value : 'humanize';
      const humOn = humT ? humT.checked !== false : true;
      const show = mode && mode !== 'humanize' && !humOn;
      row.classList.toggle('hidden', !show);
      row.classList.toggle('flex', !!show);
      if (window.AIHub) window.AIHub.applyVisibility(row.parentElement || document);
    } catch (e) { /* ignore */ }
  }
  function decorateOutput() {
    const outEl = document.getElementById('humanizer-output');
    const inEl = document.getElementById('humanizer-input');
    if (!outEl || !inEl) return;
    const orig = inEl.value || '';
    const made = outEl.innerText || '';
    if (!orig.trim() || !made.trim() || made.includes('Humanized prose')) return;
    const sc = humanScore(orig, made);
    const color = sc.score >= 85 ? 'emerald' : sc.score >= 65 ? 'teal' : sc.score >= 40 ? 'amber' : 'rose';
    const modeSel = document.getElementById('rephrase-mode');
    const modeName = modeSel ? modeSel.value : 'humanize';
    const badge = '<span id="human-score-badge" class="text-xs font-bold text-' + color + '-600 dark:text-' + color + '-400 bg-' + color + '-500/10 border border-' + color + '-500/20 px-3 py-1.5 rounded-lg">Human score ' + sc.score + ' · ' + sc.label + (sc.removed ? ' · ' + sc.removed + ' AI-tells removed' : '') + ' · ' + modeName + '</span>';
    const copyBtn = outEl.parentElement ? outEl.parentElement.querySelector('button[onclick="copyHumanizedToClipboard()"]') : null;
    if (copyBtn && copyBtn.parentElement && !document.getElementById('human-score-badge')) {
      copyBtn.parentElement.insertAdjacentHTML('afterbegin', badge);
    } else {
      const old = document.getElementById('human-score-badge');
      if (old) old.outerHTML = badge;
    }
    let cmp = document.getElementById('humanize-compare');
    if (!cmp) {
      cmp = document.createElement('details');
      cmp.id = 'humanize-compare';
      cmp.className = 'text-xs text-slate-700 dark:text-slate-200 mt-2';
      outEl.insertAdjacentElement('afterend', cmp);
    }
    cmp.innerHTML = '<summary class="cursor-pointer font-semibold">Compare with original</summary><p class="whitespace-pre-wrap opacity-80 mt-1">' + esc(orig.slice(0, 3000)) + '</p>';
  }

  window.HUMANIZER = { run: run, runPipeline: runPipeline, score: humanScore, modes: MODES, decorate: decorateOutput, countTells: countTells, repair: repairFlow, version: '2.0' };

  if (!window.__humanizerWrapped81 && typeof window.humanizeText === 'function') {
    window.__humanizerWrapped81 = true;
    const origHumanize = window.humanizeText;
    window.humanizeText = function (text, style, allowHooks) {
      try {
        if (!text || String(text).length < 2) return origHumanize(text, style, allowHooks);
        return run(text, style || 'casual');
      } catch (e) {
        try { return origHumanize(text, style, allowHooks); } catch (e2) { return text; }
      }
    };
    if (typeof window.runHumanizerUI === 'function') {
      const origUI = window.runHumanizerUI;
      window.runHumanizerUI = async function () {
        const modeSel = document.getElementById('rephrase-mode');
        const mode = modeSel ? modeSel.value : 'humanize';
        if (mode && mode !== 'humanize' && MODES[mode]) {
          const inputVal = (document.getElementById('humanizer-input') || {}).value || '';
          if (!inputVal.trim()) {
            if (typeof showToast === 'function') showToast('Please enter text inside the input box.');
            return;
          }
          const outputEl = document.getElementById('humanizer-output');
          let result = MODES[mode](inputVal);
          const aiT = document.getElementById('rephrase-ai-toggle');
          const humT = document.getElementById('humanize-toggle');
          const humOn = humT ? humT.checked !== false : true;
          if (aiT && aiT.checked && !humOn && window.AIHub && window.AIHub.resolve('rephrase')) {
            try {
              if (typeof showToast === 'function') showToast('AI polishing…');
              result = await window.AIHub.complete('rephrase', {
                system: 'You are a precise editor. Polish the already-rephrased text (' + mode + ' style): fix any grammar or flow issues, keep the meaning identical and the length similar. Return ONLY the polished text.',
                user: result, maxTokens: 2000
              });
            } catch (e) {
              if (typeof showToast === 'function') showToast('AI polish failed (' + String((e && e.message) || e).slice(0, 80) + ') — kept local result.');
            }
          }
          if (outputEl) {
            outputEl.innerHTML = '<div class="text-slate-900 dark:text-slate-300 whitespace-pre-wrap">' + esc(result) + '</div>';
            if (typeof saveGeneratedDocument === 'function') {
              try { saveGeneratedDocument('Rephrased [' + mode + '] - ' + inputVal.substring(0, 30), outputEl.innerHTML, 'Rephrase'); } catch (e) { /* ignore */ }
            }
          }
          if (typeof showToast === 'function') showToast('Text rephrased (' + mode + ')!');
          try { decorateOutput(); } catch (e) { /* ignore */ }
          return;
        }
        await origUI();
        try { decorateOutput(); } catch (e) { /* ignore */ }
      };
    }
  }

  try {
    const bindAIRow = () => {
      const ms = document.getElementById('rephrase-mode');
      const ht = document.getElementById('humanize-toggle');
      if (ms) ms.addEventListener('change', updateRephraseAIRow);
      if (ht) ht.addEventListener('change', updateRephraseAIRow);
      window.addEventListener('anthocyan:ai-routes', updateRephraseAIRow);
      updateRephraseAIRow();
    };
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindAIRow);
      else bindAIRow();
    }
  } catch (e) { /* ignore */ }
})();
