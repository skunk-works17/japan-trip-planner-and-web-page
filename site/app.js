{
/* ---------- helpers ---------- */
const T = window.TRIP;
const DEF = new Set(); for (const d of T.days) for (const k of ['stops', 'rain']) for (const s of (d[k] || [])) DEF.add(s); for (const sw of Object.values(T.swaps)) for (const d of Object.values(sw.days)) for (const k of ['stops', 'rain']) for (const s of (d[k] || [])) DEF.add(s);
const strip = h => String(h || '').replace(/<[^>]+>/g, '');
const safeUrl = u => /^https?:\/\//.test(String(u || '')) ? u : '';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const fmtD = iso => { const [y, m, d] = iso.split('-').map(Number); return `${DOW[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]} ${d} ${MON[m - 1]}`; };
const num = v => { const n = parseFloat(String(v ?? '').replace(/[^0-9.\-]/g, '')); return isFinite(n) ? n : 0; };
const filled = v => String(v ?? '').trim() !== '';
const reduceMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const icons = {
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  dir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 11l18-8-8 18-2-8-8-2z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>',
  rain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 15a5 5 0 1 1 1-9.9A6 6 0 0 1 19 9a4 4 0 0 1 0 8H7"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h13l-3-3M20 17H7l3 3"/></svg>',
};
let toastT;
function toast(msg) { let el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = msg; el.classList.remove('hide'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.add('hide'), 2400); }
function burst(el) { if (reduceMotion() || !el) return; const r = el.getBoundingClientRect(), b = document.createElement('div'); b.className = 'burst'; b.setAttribute('aria-hidden', 'true'); b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.top + r.height / 2) + 'px'; b.innerHTML = Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2, d = 46 + (i % 3) * 18; return `<i style="--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 10}px;--r:${200 + i * 40}deg"></i>`; }).join(''); document.body.append(b); setTimeout(() => b.remove(), 950); }

/* ---------- time: Japan UTC+9, Vancouver UTC-7 all year since 2026 ---------- */
const JST = 9, VAN = -7;
function parts(ms, off) { const d = new Date(ms + off * 3600e3); return { iso: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`, hh: d.getUTCHours(), mm: d.getUTCMinutes() }; }
const toMs = (iso, hhmm, off) => { const [y, m, d] = iso.split('-').map(Number); const [h, mi] = (hhmm || '00:00').split(':').map(Number); return Date.UTC(y, m - 1, d, h - off, mi); };
let preview = null;
function nowMs() { if (preview) { const day = T.days.find(d => d.id === preview.day); return toMs(day.date, preview.time, day.tz === 'van' ? VAN : JST); } return Date.now(); }
const clockTxt = (ms, off) => `${pad(parts(ms, off).hh)}:${pad(parts(ms, off).mm)}`;

/* ---------- storage: saved on this device at once, synced to the page's database ---------- */
const LS = 'jp27v1:';
const Store = {
  d: {}, pending: new Set(), col: null, readonly: false, timers: {}, chains: {},
  load() { try { this.d = JSON.parse(localStorage.getItem(LS + 'all') || '{}') || {}; this.pending = new Set(JSON.parse(localStorage.getItem(LS + 'pending') || '[]')); } catch (e) { this.d = {}; } },
  saveLocal() { try { localStorage.setItem(LS + 'all', JSON.stringify(this.d)); localStorage.setItem(LS + 'pending', JSON.stringify([...this.pending])); } catch (e) { } },
  get(k) { const v = this.d[k]; return v && !v.del ? v : null; },
  all(prefix) { return Object.entries(this.d).filter(([k, v]) => k.startsWith(prefix) && v && !v.del).map(([k, v]) => ({ k, ...v })); },
  put(k, v, wait = 0) { this.d[k] = { ...v, t: Date.now() }; this.pending.add(k); this.saveLocal(); setSync(this.col && !this.readonly ? 'saving' : (this.readonly ? 'ro' : 'local')); this.queue(k, wait); },
  del(k) { this.put(k, { del: true }); },
  queue(k, wait) { if (!this.col || this.readonly) return; clearTimeout(this.timers[k]); this.timers[k] = setTimeout(() => this.push(k), wait); },
  push(k) {
    const run = async () => {
      const v = this.d[k]; if (!v || !this.col) return;
      try { await this.col.doc(k).set(v); if (this.d[k] && this.d[k].t === v.t) { this.pending.delete(k); this.saveLocal(); } setSync(this.pending.size ? 'saving' : 'on'); }
      catch (e) { if (e && e.code === 'invalid_argument') { this.readonly = true; setSync('ro'); } else setSync('off'); }
    };
    this.chains[k] = (this.chains[k] || Promise.resolve()).then(run, run);
  },
};
function setSync(s) {
  const map = { on: ['on', 'Synced', 'Saved and synced to the shared page'], saving: ['', 'Saving…', 'Saving to the shared page'], off: ['off', 'Offline', 'Offline: saved on this phone, will sync later'], wait: ['', 'Saved here', 'Saved on this phone; waiting for sync'], local: ['', 'Saved here', 'Saved on this phone only'], ro: ['off', 'View only', 'View only: changes stay on this phone'] };
  const [c, lbl, t] = map[s] || map.local;
  const el = $('#sync'); if (el) { el.className = 'sync ' + c; el.title = t; el.setAttribute('aria-label', t); }
  const l = $('#syncLbl'); if (l) l.textContent = lbl;
  const stx = $('#syncText'); if (stx) stx.textContent = t;
}
async function connect() {
  let db = null;
  try { db = window.claude && window.claude.use ? await window.claude.use('db') : null; } catch (e) { db = null; }
  if (!db) { setSync('local'); return; }
  try { Store.col = db.collection('trip'); } catch (e) { setSync('local'); return; }
  const timer = setTimeout(() => setSync('wait'), 10000);
  Store.col.onSnapshot(snap => {
    let changed = false; const remote = new Map();
    for (const doc of snap.docs) {
      const r = doc.data(); remote.set(doc.id, r);
      const l = Store.d[doc.id];
      if (!l || (r.t || 0) > (l.t || 0)) { Store.d[doc.id] = r; Store.pending.delete(doc.id); changed = true; }
    }
    if (!snap.metadata.fromCache) {
      clearTimeout(timer); setSync(Store.readonly ? 'ro' : 'on');
      for (const k of [...Store.pending]) { const r = remote.get(k), l = Store.d[k]; if (l && (!r || (l.t || 0) > (r.t || 0))) Store.push(k); else Store.pending.delete(k); }
    }
    if (changed) { Store.saveLocal(); softRender(); }
  }, () => { clearTimeout(timer); setSync('off'); });
}
let renderLater = false;
const typing = () => { const a = document.activeElement; return !!(a && a.closest && a.closest('main') && /INPUT|TEXTAREA|SELECT/.test(a.tagName)); };
function softRender() { if (typing()) { renderLater = true; return; } render(true); }
document.addEventListener('focusout', () => { if (renderLater) setTimeout(() => { if (!typing()) { renderLater = false; render(true); } }, 60); });

/* ---------- derived ---------- */
const setting = () => Store.get('set:main') || {};
const putSetting = patch => Store.put('set:main', { ...setting(), ...patch });
const fx = () => num(setting().fx) || T.meta.fx.cadJpy;
const swapOn = k => { const s = setting().swaps || {}; return k in s ? !!s[k] : !!(T.swaps[k] && T.swaps[k].on); };
const cad = a => a == null ? 0 : (a.cad != null ? a.cad : (a.jpy || 0) / fx());
const fmtC = n => (n < 0 ? '−' : '') + 'CA$' + Math.abs(Math.round(n)).toLocaleString('en-CA');
const fmtY = n => '¥' + Math.round(n).toLocaleString('en-CA');
function dayView(id) { const base = T.days.find(d => d.id === id); for (const [k, s] of Object.entries(T.swaps)) if (swapOn(k) && s.days[id]) return { ...base, ...s.days[id], variant: k }; return { ...base, variant: '' }; }
const stopsKey = d => 'stops:' + d.id + (d.variant ? '-' + d.variant : '');
function stopsOf(d) { const s = Store.get(stopsKey(d)); return s && Array.isArray(s.items) ? s.items : d.stops; }
const saveStops = (d, items) => Store.put(stopsKey(d), { items });
function photo(key) { const p = T.photos[key]; return p && p.files.length ? p : (T.photos[T.fallbackPhoto[key]] || null); }
const mapUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const dirUrl = (o, q) => 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(o) + '&destination=' + encodeURIComponent(q) + '&travelmode=transit';
const st = s => s === 'ok' ? '<span class="chip ok">Confirmed</span>' : s === 'warn' ? '<span class="chip warn">Not verified</span>' : s === 'est' ? '<span class="chip est">Estimate</span>' : '';
const srcLine = src => { const ok = (src || []).filter(s => safeUrl(s.u)); return ok.length ? `<div class="src">Source: ${ok.map(s => `<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.l)}</a>${s.d ? ' · checked ' + esc(s.d) : ''}`).join(' · ')}</div>` : ''; };
const CITY = { d0: 'fly', d1: 'tokyo', d2: 'kyoto', d3: 'kyoto', d4: 'kyoto', d5: 'osaka', d6: 'tokyo', d7: 'tokyo', d8: 'fly' };
const sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CITYICON = {
  kyoto: sv('<path d="M12 2v3M5 7.5h14l-2.5-2.5h-9zM6.5 12h11l-2-2.5h-7zM7.5 16.5h9l-2-2.5h-5zM5 21h14M9 21v-4.5M15 21v-4.5"/>'),
  tokyo: sv('<path d="M12 2v4M8.5 22L12 6l3.5 16M9.5 15h5M10.6 10.5h2.8M6 22h12"/>'),
  osaka: sv('<path d="M3 21h18M5 21v-5h14v5M4 16l2.5-3h11l2.5 3M8 13v-3h8v3M7 10l2-3h6l2 3M10 7V5h4v2M11 21v-3h2v3"/>'),
  fuji: sv('<path d="M2 20l7.5-12.5h5L22 20z"/><path d="M9.5 7.5L7.6 11l2.2-1 2.2 1.6 2.2-1.6 2.2 1-1.9-3.5z" fill="currentColor"/>'),
  fly: sv('<path d="M2.5 13.5l8-2 4-7.5 2 .5-2 7 6.5-1.5 1.5 1.5-7 3-1.5 6.5-2 .5-1-5.5-8 1.5z"/>'),
};
const CHECK = sv('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="3"/>');
const cityOf = d => d.variant === 'fuji' && d.id === 'd6' ? 'fuji' : CITY[d.id];
const fold = (title, body, open = false, id = '') => `<details class="g"${id ? ` id="${id}"` : ''}${open ? ' open' : ''}><summary>${title}</summary><div class="gbody">${body}</div></details>`;

/* ---------- state ---------- */
let ui = { tab: 'today', day: 'd1', rain: {} };
try { ui = { ...ui, ...JSON.parse(localStorage.getItem(LS + 'ui') || '{}') }; } catch (e) { }
const saveUi = () => { try { localStorage.setItem(LS + 'ui', JSON.stringify({ tab: ui.tab, day: ui.day, rain: ui.rain })); } catch (e) { } };
const TABS = ['today', 'days', 'bookings', 'money', 'guide', 'sos'];
function currentDayId() {
  if (preview) return preview.day;
  const ms = nowMs(), v = parts(ms, VAN).iso, j = parts(ms, JST).iso;
  if (v === T.days[0].date && j <= '2027-02-22' && parts(ms, JST).hh < 13) return T.days[0].id;
  const d = T.days.find(x => x.tz !== 'van' && x.date === j);
  return d ? d.id : (j < T.days[1].date ? 'before' : 'after');
}

/* ---------- scene art ---------- */
const petals = (n = 9) => `<div class="petals" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="left:${6 + i * 11}%;animation-duration:${9 + (i % 4) * 3}s;animation-delay:${-i * 2.3}s;transform:scale(${.6 + (i % 3) * .25})"></i>`).join('')}</div>`;
const STARS = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 137) % 1200}" cy="${(i * 71) % 260}" r="${[0.9, 1.3, 1.8, 2.2][i % 4]}"${i % 5 === 0 ? ' class="twinkle"' : ''}/>`).join('');
const SCENE = `<svg class="art" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>
  <pattern id="wave" width="60" height="30" patternUnits="userSpaceOnUse"><g fill="none" stroke="#f4efe6" stroke-opacity=".13" stroke-width="2"><circle cx="30" cy="30" r="28"/><circle cx="30" cy="30" r="20"/><circle cx="30" cy="30" r="12"/><circle cx="0" cy="15" r="28"/><circle cx="0" cy="15" r="20"/><circle cx="0" cy="15" r="12"/><circle cx="60" cy="15" r="28"/><circle cx="60" cy="15" r="20"/><circle cx="60" cy="15" r="12"/></g></pattern>
  <linearGradient id="fujiG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#43414c"/><stop offset="1" stop-color="#1c1b21"/></linearGradient>
  <clipPath id="fujiClip"><path d="M600 300 L612 296 L626 302 L640 294 L654 302 L668 296 L680 300 Q810 440 1030 540 L250 540 Q470 440 600 300 Z"/></clipPath>
</defs>
<g fill="#f4efe6" opacity=".5">${STARS}</g>
<g class="sun"><circle cx="640" cy="290" r="166" fill="#bc002d" opacity=".12"/><circle cx="640" cy="290" r="130" fill="#bc002d"/></g>
<path d="M-20 505 C150 470 260 455 360 462 C470 430 560 420 640 428 C760 410 900 430 1020 455 C1110 468 1180 478 1240 482 V640 H-20Z" fill="#1d1c22"/>
<path d="M600 300 L612 296 L626 302 L640 294 L654 302 L668 296 L680 300 Q810 440 1030 540 L250 540 Q470 440 600 300 Z" fill="url(#fujiG)"/>
<g clip-path="url(#fujiClip)">
  <path d="M560 270 L720 270 L760 380 L742 372 L728 404 L712 376 L700 420 L684 384 L670 430 L656 390 L640 438 L624 390 L610 428 L596 384 L582 416 L568 378 L552 400 L540 372 L520 380 Z" fill="#f4efe6"/>
  <path d="M640 280 L640 560 L1060 560 L1060 280 Z" fill="#000" opacity=".14"/>
</g>
<g class="mist" fill="none" stroke="#f4efe6" stroke-linecap="round"><path d="M330 472 H600 M660 492 H940" stroke-opacity=".16" stroke-width="10"/><path d="M220 506 H470 M760 514 H1060" stroke-opacity=".09" stroke-width="8"/></g>
<g class="train">
  <path d="M900 534 Q910 534 910 544 V552 Q910 557 900 557 H-122 Q-129 554.5 -124 552 C-92 542 -46 534 0 534 Z" fill="#f4efe6"/>
  <path d="M-12 537.5 C-30 537.5 -48 540.5 -62 545 L-34 545 C-26 543 -18 542 -12 542 Z" fill="#121214"/>
  <path d="M-112 552.8 C-80 550.8 -40 549.5 0 549.5 H910 V552.5 H0 C-40 552.5 -80 553.4 -108 554.6 Z" fill="#bc002d"/>
  <path d="M20 541.5 H880" stroke="#121214" stroke-width="4" stroke-dasharray="16 9"/>
  <path d="M150 534 V557 M400 534 V557 M650 534 V557" stroke="#121214" stroke-opacity=".35" stroke-width="1.5"/>
  <rect x="-100" y="557" width="1006" height="3.5" fill="#2a2a30"/>
</g>
<rect x="-20" y="560" width="1240" height="3" fill="#0e0e11"/>
<rect x="-20" y="563" width="1240" height="90" fill="#141418"/><rect x="-20" y="563" width="1240" height="90" fill="url(#wave)"/>
<g fill="#bc002d"><rect x="404" y="378" width="16" height="186"/><rect x="512" y="378" width="16" height="186"/><rect x="388" y="418" width="156" height="12"/><path d="M360 368 Q466 388 572 368 L575 382 Q466 402 357 382Z"/><rect x="459" y="384" width="14" height="34"/></g>
<path d="M358 362 Q466 382 574 362 L576 369 Q466 389 356 369Z" fill="#0e0e11"/>
<g class="branch"><path d="M1240 70 C1150 90 1080 70 1010 120 C980 140 960 150 930 150 M1080 90 C1060 60 1040 50 1010 52 M1010 120 C1000 160 990 180 970 196" fill="none" stroke="#3a2328" stroke-width="7" stroke-linecap="round"/>
<g fill="#f6dade">${[[1010, 52], [990, 60], [935, 150], [955, 140], [1000, 128], [972, 196], [990, 170], [1060, 80], [1110, 82], [1150, 88], [1035, 104]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${7 + (i % 3) * 2}"/>`).join('')}</g>
<g fill="#bc002d">${[[1010, 52], [935, 150], [972, 196], [1110, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g></g>
</svg>`;
const SKY = `<svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#fff" opacity=".7">${STARS}</g>
<g fill="#fff" opacity=".12"><ellipse cx="260" cy="300" rx="260" ry="40"/><ellipse cx="900" cy="330" rx="320" ry="46"/></g>
<g class="plane"><path d="M520 200l150-18 70-40 26 4-40 46 120-12 36-26 18 4-20 34 30 8-30 8 20 34-18 4-36-26-120-12 40 46-26 4-70-40-150-18z" fill="#f5f2fc"/></g>
<path d="M0 380c200-30 400 10 600-6s400-20 600 6v20H0z" fill="#121214"/></svg>`;

/* ---------- stops ---------- */
function nowState(d) {
  const ms = nowMs(), off = d.tz === 'van' ? VAN : JST, list = stopsOf(d);
  const times = list.map(s => s.t ? toMs(d.date, s.t, off) : null);
  return (s, i) => { if (times[i] == null) return ''; const end = times[i] + (num(s.dur) || 45) * 60e3; return ms >= times[i] && ms < end ? 'now' : ms >= end ? 'done' : ''; };
}
const seenKey = (d, s) => 'seen:' + stopsKey(d) + ':' + s.id;
function stopHtml(s, i, list, d, o = {}) {
  const p = photo(s.img), prev = i > 0 ? list[i - 1].q : (d.from || d.base.q);
  const seen = o.ticks && (Store.get(seenKey(d, s)) || {}).v;
  const state = o.state ? o.state(s, i) : '';
  const note = s.note ? (DEF.has(s) ? s.note : esc(strip(s.note))) : '';
  const hsrc = s.hours && safeUrl(s.hours.src);
  return `<li class="stop ${state} ${seen ? 'seen' : ''}" id="stop-${esc(s.id)}">
  ${o.ticks ? `<button class="tick" role="checkbox" aria-checked="${!!seen}" data-seen="${i}" aria-label="Visited ${esc(s.name)}">${seen ? CHECK : ''}</button>` : '<span class="tick" aria-hidden="true"></span>'}
  <div class="stopcard ${p ? 'hasimg' : ''}">
    ${p ? `<button class="ph" data-gal="${esc(s.img)}" aria-label="Photos of ${esc(s.name)}"><img loading="lazy" src="${esc(p.files[0])}" alt=""></button>` : ''}
    <div class="body">
      <div class="time">${esc(s.t || '')}${s.dur ? ` <small>· ${esc(s.dur)} min</small>` : ''}</div>
      <h3>${esc(s.name)}</h3>
      ${s.fee || s.book ? `<div class="meta">${s.fee ? `<span class="chip fee">${esc(s.fee)}</span>` : ''}${s.book ? `<a class="chip est" href="#bookings" data-goto="bk-${esc(s.book)}">Book ahead</a>` : ''}</div>` : ''}
      <div class="links"><a class="btn sm" href="${esc(mapUrl(s.q || s.name))}" target="_blank" rel="noopener">${icons.map}Map</a><a class="btn sm" href="${esc(dirUrl(prev, s.q || s.name))}" target="_blank" rel="noopener">${icons.dir}Go</a></div>
      ${note || s.hours || o.editable ? `<details class="more"><summary>Details</summary>
        ${note ? `<p class="note">${note}</p>` : ''}
        ${s.hours ? `<div class="src">${st(s.hours.st)} ${esc(s.hours.txt)}${hsrc ? ` · <a href="${esc(hsrc)}" target="_blank" rel="noopener">source</a>` : ''}${s.hours.d ? ' · checked ' + esc(s.hours.d) : ''}</div>` : ''}
        ${o.editable ? `<p><button class="btn sm ghost" data-act="editstop" data-i="${i}">Edit this stop</button></p>` : ''}
      </details>` : ''}
      ${o.editable && ui.editing === s.id ? `<div class="edit">
        <div class="row"><label class="sr" for="et-${esc(s.id)}">Time</label><input type="time" id="et-${esc(s.id)}" value="${esc(s.t || '')}" data-f="t" data-i="${i}" style="max-width:9em"><label class="sr" for="ed-${esc(s.id)}">Minutes</label><input type="number" inputmode="numeric" id="ed-${esc(s.id)}" value="${esc(s.dur || '')}" placeholder="min" data-f="dur" data-i="${i}" style="max-width:7em"></div>
        <label class="sr" for="en-${esc(s.id)}">Name</label><input type="text" id="en-${esc(s.id)}" value="${esc(s.name)}" data-f="name" data-i="${i}">
        <label class="sr" for="eq-${esc(s.id)}">Map search</label><input type="text" id="eq-${esc(s.id)}" value="${esc(s.q || '')}" placeholder="Map search text" data-f="q" data-i="${i}">
        <label class="sr" for="eo-${esc(s.id)}">Note</label><textarea id="eo-${esc(s.id)}" data-f="note" data-i="${i}" placeholder="Note">${esc(strip(s.note))}</textarea>
        <div class="row"><button class="btn sm" data-act="up" data-i="${i}">Up</button><button class="btn sm" data-act="down" data-i="${i}">Down</button><button class="btn sm" data-act="delstop" data-i="${i}">Remove</button><button class="btn sm pri" data-act="donestop">Done</button></div>
      </div>` : ''}
    </div>
  </div></li>`;
}
const swapButtons = d => Object.entries(T.swaps).filter(([k, s]) => s.days[d.id]).map(([k, s]) => `<button class="btn sm" data-act="swap" data-k="${k}" aria-pressed="${swapOn(k)}">${icons.swap}${esc(swapOn(k) ? s.offLabel : s.onLabel)}</button>`).join('');
const rainHtml = d => `<p class="small muted">Covered or indoor options near today’s route.</p><ol class="tl">${(d.rain || []).map((s, i, l) => stopHtml(s, i, l, d)).join('')}</ol>`;
const TAGC = { Spicy: 'warn', Treat: 'est', 'Cheap eat': 'ok', Konbini: '', 'Order in': '' };
const foodHtml = d => (d.food || []).map(f => `<div class="gitem"><h4>${esc(f.name)} ${(f.tags || []).map(t => `<span class="chip ${TAGC[t] || ''}">${esc(t)}</span>`).join(' ')}</h4><p class="small">${f.what}</p><div class="src">${f.price ? esc(f.price) + ' · ' : ''}<a href="${esc(mapUrl(f.q || f.name))}" target="_blank" rel="noopener">Map</a>${safeUrl(f.src) ? ` · <a href="${esc(f.src)}" target="_blank" rel="noopener">source</a>` : ''}</div></div>`).join('') + '<p class="small" style="margin-top:8px">Tired or saving? <a href="#guide" data-goto="g-eat">Konbini, cheap chains or order in</a>. Show the food card (SOS) before ordering.</p>';
const hotelHtml = d => { const h = d.base; return `<p><b>${esc(h.name)}</b></p>${h.note ? `<p class="small muted">${esc(h.note)}</p>` : ''}<div class="links"><a class="btn sm" href="${esc(mapUrl(h.q))}" target="_blank" rel="noopener">${icons.map}Map</a>${h.jp ? `<button class="btn sm" data-act="addr" data-jp="${esc(h.jp)}" data-en="${esc(h.name)}">Taxi card</button>` : ''}</div>`; };

/* ---------- views ---------- */
function routeStrip(curId) {
  return `<div class="route">${T.days.map(x => `<a href="#days" data-day="${x.id}" data-city="${cityOf(dayView(x.id))}" class="${x.id === curId ? 'now' : ''}" aria-label="${fmtD(x.date)}, ${esc(x.short)}"><span>${fmtD(x.date).slice(0, 3)}</span><b>${+x.date.slice(8)}</b><i></i></a>`).join('')}</div>
  <div class="legend"><span data-city="tokyo">Tokyo</span><span data-city="kyoto">Kyoto</span><span data-city="osaka">Osaka</span><span data-city="fly">Flight</span>${swapOn('fuji') ? '<span data-city="fuji">Fuji</span>' : ''}</div>`;
}
const previewFold = () => fold('Preview a trip day', `<p class="tiny">See Today as it will look on the day.</p><div class="row"><label class="sr" for="pvDay">Day</label><select id="pvDay"><option value="">Real time</option>${T.days.map(d => `<option value="${d.id}" ${preview && preview.day === d.id ? 'selected' : ''}>${fmtD(d.date)} · ${esc(d.city)}</option>`).join('')}</select><label class="sr" for="pvTime">Time</label><input type="time" id="pvTime" value="${preview ? preview.time : '10:00'}" style="max-width:9em"></div>`);
function vToday() {
  const id = currentDayId(), ms = nowMs(), rn = Date.now();
  if (id === 'before' || id === 'after') {
    const daysTo = Math.ceil((toMs(T.days[0].date, '10:40', VAN) - ms) / 86400e3);
    const next = openBookings().slice(0, 3), tot = totals();
    return `<div class="scene">${SCENE}${petals(10)}<div class="wrap say">
      <span class="count">${id === 'before' ? (daysTo > 0 ? `${daysTo}<small>days to go</small>` : 'Today!') : 'Welcome home'}</span>
      <h1>Japan, 21 Feb – 1 Mar 2027</h1><p>Tokyo, Kyoto, Osaka. Nine days, two of us.</p></div></div>
    <div class="wrap band">
      <div class="card"><h3>The route</h3>${routeStrip('')}</div>
      <div class="cards" style="margin-top:16px">
        <div class="card glow"><h3>Book next</h3>${next.map(b => `<a class="row" style="text-decoration:none;color:inherit;padding:9px 0;border-top:1px solid var(--line)" href="#bookings" data-goto="bk-${esc(b.id)}"><span class="chip ${dueClass(b)}">${esc(dueText(b))}</span><span class="grow">${esc(b.short || b.title)}</span></a>`).join('') || '<p>Everything is booked.</p>'}</div>
        <div class="card"><h3>Budget</h3><div class="big">${fmtC(tot.proj)}</div><p class="tiny">of ${fmtC(T.meta.budgetMax)} for two</p>${budgetBar(tot.proj)}</div>
      </div>
      <p class="tiny" style="margin-top:14px">Tokyo ${clockTxt(rn, JST)} · Vancouver ${clockTxt(rn, VAN)} · Japan is 16 hours ahead.</p>
      ${previewFold()}
    </div>`;
  }
  const d = dayView(id), list = stopsOf(d), stF = nowState(d), c = cityOf(d);
  const nowI = list.findIndex((s, i) => stF(s, i) === 'now'), nextI = list.findIndex((s, i) => stF(s, i) === '');
  const fi = nowI >= 0 ? nowI : nextI, focus = fi >= 0 ? list[fi] : null, p = photo(d.hero);
  return `<div class="hero" data-city="${c}">${p ? `<img src="${esc(p.files[0])}" alt="">` : ''}<div class="speed"></div><div class="wm" data-city="${c}" aria-hidden="true">${CITYICON[c]}</div>${petals(6)}
    <div class="wrap"><span class="kicker">${preview ? 'Preview · ' : ''}${fmtD(d.date)} · Day ${T.days.findIndex(x => x.id === d.id)}</span><h1>${esc(d.title)}</h1>
    ${focus ? `<div class="card" style="margin-top:12px;background:rgba(26,31,72,.92)"><div class="tiny">${nowI >= 0 ? 'Now' : 'Next'}</div><h3>${esc(focus.t)} · ${esc(focus.name)}</h3><div class="links" style="margin-top:8px"><a class="btn sm pri" href="${esc(dirUrl(fi > 0 ? list[fi - 1].q : (d.from || d.base.q), focus.q || focus.name))}" target="_blank" rel="noopener">${icons.dir}Directions</a><a class="btn sm" href="${esc(mapUrl(focus.q || focus.name))}" target="_blank" rel="noopener">${icons.map}Map</a></div></div>` : '<p>Day done. Rest up.</p>'}
    </div></div>
    <div class="wrap band" data-city="${c}">
      <div class="toolbar">${(d.rain || []).length ? `<button class="btn sm" data-act="rain" aria-pressed="${!!ui.rain[d.id]}">${icons.rain}Rain plan</button>` : ''}<button class="btn sm" data-phrase="p1">Food card</button><a class="btn sm" href="#days" data-day="${d.id}">Full day</a></div>
      ${ui.rain[d.id] ? rainHtml(d) : `<ol class="tl">${list.map((s, i) => stopHtml(s, i, list, d, { state: stF, ticks: true })).join('')}</ol>`}
      ${(d.food || []).length ? fold(`Where to eat today · ${d.food.length}`, foodHtml(d)) : ''}
      ${fold('Sleeping tonight', hotelHtml(d))}
      ${previewFold()}
    </div>`;
}
function dayHeader(d) {
  const c = cityOf(d), seen = new Set(), pics = [];
  for (const k of [d.hero, ...stopsOf(d).map(s => s.img)]) { const p = T.photos[k]; if (!p || !p.files.length || seen.has(k) || /^(yvr|narita|skyliner|shinkansen|tokyostn|kyotostn|hotel)/.test(k)) continue; seen.add(k); pics.push({ k, f: p.files[0] }); if (pics.length === 3) break; }
  const title = `<div class="title"><span class="kicker">${fmtD(d.date)} · ${esc(d.city)}</span><h2 style="margin-top:6px">${esc(d.title)}</h2></div>`;
  if (d.tz === 'van' || d.id === 'd8' || !pics.length) return `<div class="sky" data-city="${c}">${SKY}<div class="wm" aria-hidden="true">${CITYICON[c]}</div>${title}</div>`;
  return `<div class="collage">${pics.map(x => `<button data-gal="${esc(x.k)}" aria-label="Photos"><img src="${esc(x.f)}" alt="" loading="lazy"></button>`).join('')}<div class="wm" data-city="${c}" aria-hidden="true">${CITYICON[c]}</div>${title}</div>`;
}
function vDays() {
  const d = dayView(ui.day), list = stopsOf(d), c = cityOf(d);
  const idx = T.days.findIndex(x => x.id === d.id), prevD = T.days[idx - 1], nextD = T.days[idx + 1];
  const notes = (Store.get('notes:' + d.id) || {}).text || '';
  return `<div class="dsticky"><div class="wrap"><div class="daystrip" role="tablist" aria-label="Trip days">${T.days.map(x => `<button role="tab" data-day="${x.id}" data-city="${cityOf(dayView(x.id))}" aria-current="${x.id === d.id}"><span>${fmtD(x.date).slice(0, 3)}</span><b>${+x.date.slice(8)}</b></button>`).join('')}</div></div></div>
  <div class="wrap" data-city="${c}">
    ${dayHeader(d)}
    <p style="margin-top:14px">${d.summary}</p>
    ${d.variant ? `<p class="small" style="color:var(--ume)">${esc(T.swaps[d.variant].desc)}</p>` : ''}
    <div class="toolbar">${swapButtons(d)}${(d.rain || []).length ? `<button class="btn sm" data-act="rain" aria-pressed="${!!ui.rain[d.id]}">${icons.rain}Rain plan</button>` : ''}</div>
    ${ui.rain[d.id] ? rainHtml(d) : `<ol class="tl">${list.map((s, i) => stopHtml(s, i, list, d, { editable: true, ticks: true, state: nowState(d) })).join('')}</ol>`}
    <div style="margin-top:8px">
      ${(d.food || []).length ? fold(`Where to eat · ${d.food.length}`, foodHtml(d)) : ''}
      ${fold('Sleeping tonight', hotelHtml(d))}
      ${fold('Our notes' + (notes ? ' ✎' : ''), `<label class="sr" for="notes-${d.id}">Notes</label><textarea id="notes-${d.id}" data-notes="${d.id}" placeholder="Anything to remember for this day">${esc(notes)}</textarea><p class="tiny">Saves as you type.</p>`, !!notes, 'notesfold')}
      ${fold('Change this day', `<div class="row"><button class="btn sm pri" data-act="addstop">Add a stop</button><button class="btn sm" data-act="resetday">Reset to plan</button><button class="btn sm" data-act="ics">${icons.cal}Calendar file</button></div><p class="tiny">To edit a stop, open its Details.</p>`)}
    </div>
    <div class="row" style="justify-content:space-between;margin:22px 0 10px">${prevD ? `<button class="btn" data-day="${prevD.id}">‹ ${fmtD(prevD.date)}</button>` : '<span></span>'}${nextD ? `<button class="btn" data-day="${nextD.id}">${fmtD(nextD.date)} ›</button>` : ''}</div>
  </div>`;
}

/* bookings */
const vanToday = () => parts(Date.now(), VAN).iso;
const daysBetween = (a, b) => Math.round((Date.parse(b + 'T00:00Z') - Date.parse(a + 'T00:00Z')) / 86400e3);
function dueText(b) { const t = vanToday(); if (b.opens > t) return `Opens ${fmtD(b.opens).slice(4)}`; if (b.by) { const n = daysBetween(t, b.by); return n < 0 ? 'Overdue' : n === 0 ? 'Due today' : `Due in ${n} d`; } return 'Open now'; }
function dueClass(b) { const t = vanToday(); if (b.by && b.opens <= t && daysBetween(t, b.by) <= 7) return 'warn'; return b.opens > t ? '' : 'est'; }
const isDone = b => !!(Store.get('bk:' + b.id) || {}).done;
const liveBk = () => T.bookings.filter(b => !b.swap || swapOn(b.swap));
const openBookings = () => liveBk().filter(b => !isDone(b) && b.opens <= vanToday()).sort((a, b) => (a.by || '9').localeCompare(b.by || '9'));
function bkItem(b) {
  const s = Store.get('bk:' + b.id) || {}, dt = (b.by && b.opens <= vanToday() ? b.by : b.opens).split('-');
  return `<details class="g bkd ${dueClass(b) === 'warn' && !s.done ? 'urgent' : ''}" id="bk-${esc(b.id)}"><summary><span class="bk"><span class="when"><span>${MON[dt[1] - 1]}</span><b>${+dt[2]}</b></span><span><span class="bt">${esc(b.title)}</span><span class="row" style="gap:6px;margin-top:4px"><span class="chip ${s.done ? 'ok' : dueClass(b)}">${s.done ? 'Booked' : esc(dueText(b))}</span>${b.est ? `<span class="chip fee">${esc(b.est)}</span>` : ''}</span></span></span>${s.done ? `<span class="stamp" aria-hidden="true">${CHECK}</span>` : ''}</summary>
  <div class="gbody"><div class="small">${b.why}</div>
    <div class="links" style="margin-top:8px">${(b.links || []).map((l, i) => `<a class="btn sm ${i === 0 ? 'pri' : ''}" href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.l)}${icons.ext}</a>`).join('')}</div>
    <div class="fields">
      <label class="check"><input type="checkbox" data-bk="${esc(b.id)}" data-f="done" ${s.done ? 'checked' : ''}><span>Booked</span></label>
      <div><label class="tiny" for="bc-${esc(b.id)}">Confirmation number</label><input type="text" id="bc-${esc(b.id)}" data-bk="${esc(b.id)}" data-f="conf" value="${esc(s.conf || '')}" autocomplete="off"></div>
      ${b.row ? `<div><label class="tiny" for="bp-${esc(b.id)}">Paid (CA$)</label><input type="text" inputmode="decimal" id="bp-${esc(b.id)}" data-bk="${esc(b.id)}" data-f="paid" value="${esc(s.paid || '')}" placeholder="${esc(b.estCad ? Math.round(b.estCad) : '')}"></div>` : ''}
      <div><label class="tiny" for="bn-${esc(b.id)}">Note</label><input type="text" id="bn-${esc(b.id)}" data-bk="${esc(b.id)}" data-f="note" value="${esc(s.note || '')}"></div>
    </div></div></details>`;
}
function vBookings() {
  const t = vanToday(), all = liveBk(), done = all.filter(isDone), now = openBookings();
  const later = all.filter(b => !isDone(b) && b.opens > t).sort((a, b) => a.opens.localeCompare(b.opens));
  return `<div class="band tone"><div class="wrap"><h1>Bookings</h1><p class="muted">${done.length} of ${all.length} done · dates in Vancouver time</p><div class="prog" role="img" aria-label="${done.length} of ${all.length} done"><i style="width:${done.length / all.length * 100}%"></i></div></div></div>
  <div class="wrap band">
    <h2>Do now <span class="chip est">${now.length}</span></h2><div style="margin-top:12px">${now.map(bkItem).join('') || '<p class="muted">Nothing due right now.</p>'}</div>
    ${fold(`Coming up · ${later.length}`, later.map(bkItem).join('') || '<p class="muted">Nothing else to book.</p>')}
    ${done.length ? fold(`Done · ${done.length}`, done.map(bkItem).join('')) : ''}
    ${fold('Compare hotel prices', T.hotelStays.map(h => `<h4 style="margin:14px 0 4px">${esc(h.label)}</h4><div class="links" style="margin:6px 0 8px">${h.search.map((l, i) => `<a class="btn sm ${i === 0 ? 'pri' : ''}" href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.l)}${icons.ext}</a>`).join('')}</div>
      <div class="scroll"><table class="stack"><thead><tr><th>Hotel</th><th class="n">Total</th><th>Notes</th></tr></thead><tbody>${h.rows.map(r => `<tr><td class="first"><b>${esc(r.name)}</b> ${r.pick ? '<span class="chip ok">Pick</span>' : r.alt ? '<span class="chip">Alt</span>' : ''}</td><td class="n" data-l="Total">${esc(r.total)}</td><td class="small" data-l="Notes">${esc(r.note || '')}${safeUrl(r.u) ? ` <a href="${esc(r.u)}" target="_blank" rel="noopener">Open</a>` : ''}</td></tr>`).join('')}</tbody></table></div>`).join('') + '<p class="tiny">Expedia For TD, signed out, 23 Dec 2026.</p>')}
    <p style="margin-top:16px"><button class="btn" data-act="ics">${icons.cal}Add trip and deadlines to calendar</button></p>
  </div>`;
}

/* money */
function spendList() { return Store.all('spend:').sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.t - a.t)); }
function spendByRow() { const m = {}; for (const s of spendList()) m[s.cat] = (m[s.cat] || 0) + (s.cur === 'CAD' ? num(s.amt) : num(s.amt) / fx()); return m; }
function totals() {
  const sp = spendByRow(); let low = 0, exp = 0, act = 0, proj = 0; const rows = [];
  for (const r of T.budget.rows) {
    const l = cad(r.low), e = cad(r.exp), manRaw = (Store.get('paid:' + r.id) || {}).v, man = num(manRaw);
    const linked = T.bookings.filter(b => b.row === r.id); let paidSum = 0, estCovered = 0;
    for (const b of linked) { const s = Store.get('bk:' + b.id); if (s && filled(s.paid)) { paidSum += num(s.paid); if (!b.swap || swapOn(b.swap)) estCovered += cad(b.estAmt || { cad: b.estCad || 0 }); } }
    let l2 = l, e2 = e; const extra = [];
    for (const [k, s] of Object.entries(T.swaps)) if (s.cost && s.cost.row === r.id && swapOn(k)) { const v = cad(s.cost); l2 += v; e2 += v; extra.push(s.cost.label + ' ≈ ' + fmtY(s.cost.jpy)); }
    const spent = sp[r.id] || 0, a = paidSum + spent + man;
    const p = r.kind === 'daily' ? Math.max(a, e2) : linked.length ? e2 - estCovered + a : filled(manRaw) ? a : e2 + spent;
    low += l2; exp += e2; act += a; proj += p; rows.push({ r, l: l2, e: e2, a, p, linked: linked.length, extra });
  }
  return { low, exp, act, proj, rows };
}
function budgetBar(v) { const max = T.meta.budgetMax * 1.12; return `<div class="bar ${v > T.meta.budgetMax ? 'over' : ''}" role="img" aria-label="${fmtC(v)} of ${fmtC(T.meta.budgetMax)}"><i style="width:${Math.min(100, v / max * 100)}%"></i><span class="mark" style="left:${T.meta.budgetMax / max * 100}%"></span></div>`; }
function paceLine(r) {
  const list = spendList().filter(s => s.cat === r.id); if (!list.length) return '';
  const days = new Set(list.map(s => s.date)).size, yen = list.reduce((a, s) => a + (s.cur === 'CAD' ? num(s.amt) * fx() : num(s.amt)), 0), avg = yen / Math.max(1, days);
  return `<p class="small" style="margin:6px 0"><b>Pace:</b> ${fmtY(avg)} a day over ${days} day${days > 1 ? 's' : ''} logged · plan ${fmtY(r.perDay)} a day ${avg > r.perDay ? '<span class="chip warn">over</span>' : '<span class="chip ok">on track</span>'}</p>`;
}
const spendLi = s => `<li class="row"><span class="tiny" style="min-width:5.5em">${esc(s.date ? fmtD(s.date) : '')}</span><span class="grow">${esc(s.what)}</span><b>${s.cur === 'CAD' ? fmtC(num(s.amt)) : fmtY(num(s.amt))}</b><button class="btn sm ghost" data-del-spend="${esc(s.k.slice(6))}" aria-label="Delete ${esc(s.what)}">✕</button></li>`;
function vMoney() {
  const t = totals(), spends = spendList(), left = T.meta.budgetMax - t.proj, max = Math.max(...t.rows.map(x => x.p));
  const cats = T.budget.rows.filter(r => r.kind === 'daily'), today = parts(nowMs(), JST).iso;
  return `<div class="band tone"><div class="wrap">
    <div class="tiny">Projected for two, all-in</div>
    <div class="big" style="margin:4px 0 6px;color:${left < 0 ? 'var(--shu2)' : 'var(--ink)'}">${fmtC(t.proj)}</div>
    <p style="margin:0 0 10px"><b>${left >= 0 ? `${fmtC(left)} under` : `${fmtC(-left)} over`}</b> your ${fmtC(T.meta.budgetMax)} cap</p>
    ${budgetBar(t.proj)}
    <p class="tiny" style="margin-top:8px">${fmtY(t.proj * fx())} · paid so far ${fmtC(t.act)}</p>
  </div></div>
  <div class="wrap band">
    <h2>Where it goes</h2><p class="tiny">Tap a line for detail, or to type what you really paid.</p>
    <div style="margin-top:10px">${t.rows.map(x => `<details class="g mrow"><summary><span class="ml">${esc(x.r.label)}</span><span class="mb"><i style="width:${Math.max(3, x.p / max * 100)}%;background:${x.r.c}"></i></span><b class="mv">${fmtC(x.p)}</b></summary><div class="gbody">
      <p class="small" style="margin:0 0 4px">Plan ${x.l !== x.e ? `${fmtC(x.l)}–` : ''}${fmtC(x.e)}${x.a ? ` · paid ${fmtC(x.a)}` : ''} ${st(x.r.st)}</p>
      <div class="tiny">${x.r.note || ''}</div>${x.extra.length ? `<p class="small" style="margin:6px 0">Includes: ${esc(x.extra.join('; '))}</p>` : ''}${x.r.perDay ? paceLine(x.r) : ''}${srcLine(x.r.src)}
      <div class="row" style="margin-top:8px"><label class="tiny" for="pm-${x.r.id}">${x.linked ? 'Extra paid (CA$)' : 'Actual paid (CA$)'}</label><input type="text" inputmode="decimal" id="pm-${x.r.id}" data-paid="${x.r.id}" value="${esc((Store.get('paid:' + x.r.id) || {}).v || '')}" style="max-width:9em"></div></div></details>`).join('')}</div>
    <p class="tiny">${esc(T.budget.notIn)}</p>

    <h2 style="margin-top:26px">Log spending</h2>
    <form id="spendForm" class="card" autocomplete="off" style="margin-top:10px">
      <div class="row"><label class="sr" for="spAmt">Amount</label><input type="text" inputmode="decimal" id="spAmt" placeholder="Amount" style="max-width:8em"><label class="sr" for="spCur">Currency</label><select id="spCur" style="max-width:6.5em"><option>JPY</option><option>CAD</option></select><label class="sr" for="spCat">Category</label><select id="spCat" class="grow">${cats.map(c => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}</select></div>
      <div class="row" style="margin-top:8px"><label class="sr" for="spWhat">What</label><input type="text" id="spWhat" placeholder="What (optional)" class="grow"><label class="sr" for="spDate">Date</label><input type="date" id="spDate" value="${today >= '2027-02-21' && today <= '2027-03-01' ? today : '2027-02-22'}" style="max-width:11em"><button class="btn pri" type="submit">Add</button></div>
    </form>
    ${spends.length ? `<p class="tiny" style="margin-top:10px">Logged ${fmtY(spends.reduce((a, s) => a + (s.cur === 'CAD' ? num(s.amt) * fx() : num(s.amt)), 0))}</p><ul class="slog">${spends.slice(0, 5).map(spendLi).join('')}</ul>${spends.length > 5 ? fold(`All ${spends.length} entries`, `<ul class="slog">${spends.slice(5).map(spendLi).join('')}</ul>`) : ''}` : ''}

    <h2 style="margin-top:26px">More</h2>
    <div style="margin-top:10px">
      ${fold('If prices rise: what to cut', `<ol class="cut">${T.budget.cut.map(c => `<li>${c}</li>`).join('')}</ol>`)}
      ${T.money.map(sec => fold(esc(sec.title), sec.cards.map(c => `<div class="gitem"><h4>${esc(c.h)} ${st(c.st)}</h4>${c.html}${srcLine(c.src)}</div>`).join(''))).join('')}
      ${fold('Exchange rate', `<div class="row"><label for="fxIn" class="small">CA$1 =</label><input type="text" inputmode="decimal" id="fxIn" value="${esc(setting().fx || T.meta.fx.cadJpy)}" style="max-width:8em"><span class="small">yen</span></div><p class="tiny">${esc(T.meta.fx.note)} Plan: low ${fmtC(t.low)}, expected ${fmtC(t.exp)}.</p>`)}
    </div>
  </div>`;
}

/* guide */
function packingHtml() {
  const custom = Store.all('pack:').filter(p => p.custom);
  const items = [...T.packing, ...custom.map(c => ({ id: c.k.slice(5), text: c.text, cat: 'Added by us', custom: true }))];
  const cats = [...new Set(items.map(i => i.cat))], done = items.filter(i => (Store.get('pack:' + i.id) || {}).done).length;
  return `<p class="small">${done} of ${items.length} packed.</p><div class="prog"><i style="width:${done / items.length * 100}%"></i></div>${cats.map(c => `<h4 style="margin:12px 0 2px">${esc(c)}</h4>${items.filter(i => i.cat === c).map(i => { const s = Store.get('pack:' + i.id) || {}; return `<label class="check ${s.done ? 'done' : ''}"><input type="checkbox" data-pack="${esc(i.id)}" ${s.done ? 'checked' : ''}><span>${esc(i.text)}</span>${i.custom ? `<button class="btn sm ghost" data-del-pack="${esc(i.id)}" aria-label="Remove ${esc(i.text)}" style="margin-left:auto">✕</button>` : ''}</label>`; }).join('')}`).join('')}
  <form id="packForm" class="row" style="margin-top:10px"><label class="sr" for="packIn">Add item</label><input type="text" id="packIn" placeholder="Add an item" class="grow"><button class="btn" type="submit">Add</button></form>`;
}
const vGuide = () => `<div class="band tone"><div class="wrap"><h1>Guide</h1><p class="muted">Tap a topic.</p></div></div>
  <div class="wrap band">${T.guide.map(g => fold(esc(g.title), `${g.id === 'packing' ? packingHtml() : ''}${(g.items || []).map(it => `<div class="gitem">${it.h ? `<h4>${esc(it.h)} ${st(it.st)}</h4>` : ''}${it.html}${srcLine(it.src)}</div>`).join('')}`, ui.open === 'g-' + g.id, 'g-' + g.id)).join('')}</div>`;

/* sos */
const phraseBtn = (p, key) => `<button data-phrase="${esc(p.id)}" class="${key ? 'key' : ''}"><span class="jp" lang="ja">${esc(p.jp.length > 42 ? p.jp.slice(0, 40) + '…' : p.jp)}</span><span class="small">${esc(p.en.split(' (')[0])}</span></button>`;
function vSos() {
  const S = T.sos;
  return `<div class="band" style="background:linear-gradient(180deg,rgba(255,106,77,.22),transparent)"><div class="wrap"><h1>SOS</h1>
   <div class="sosgrid two" style="margin-top:14px"><a class="num hot" href="tel:110"><span class="tiny">Police</span><b>110</b></a><a class="num hot" href="tel:119"><span class="tiny">Ambulance or fire</span><b>119</b></a></div>
   <p class="tiny" style="margin-top:6px">If a call link doesn’t open, dial the number shown.</p>
   <h2 style="margin-top:18px">Show to staff</h2>
   <div class="phr" style="margin-top:10px">${T.phrases.filter(p => p.key).map(p => phraseBtn(p, true)).join('')}</div>
  </div></div>
  <div class="wrap band">
    <h2>Helplines</h2>
    <div class="sosgrid" style="margin-top:10px">${S.numbers.filter(n => n.alt).map(n => `<a class="num alt" href="tel:${esc(n.tel)}"><span class="tiny">${esc(n.label)}</span><b>${esc(n.num)}</b>${n.note ? `<span class="tiny">${esc(n.note)}</span>` : ''}</a>`).join('')}</div>
    <div style="margin-top:20px">
      ${fold('More phrase cards', `<div class="phr">${T.phrases.filter(p => !p.key).map(p => phraseBtn(p)).join('')}</div>`)}
      ${fold('Embassy and consulate', S.offices.map(o => `<div class="gitem"><h4>${esc(o.name)} ${st(o.st)}</h4><p class="small">${esc(o.addr)}</p>${o.phones.map(p => `<p style="margin:2px 0"><a href="tel:${esc(p.tel)}">${esc(p.num)}</a> <span class="tiny">${esc(p.l)}</span></p>`).join('')}${o.note ? `<p class="small muted">${o.note}</p>` : ''}<div class="links"><a class="btn sm" href="${esc(mapUrl(o.q || o.addr))}" target="_blank" rel="noopener">${icons.map}Map</a>${o.jp ? `<button class="btn sm" data-act="addr" data-jp="${esc(o.jp)}" data-en="${esc(o.name)}">Taxi card</button>` : ''}</div>${srcLine(o.src)}</div>`).join(''))}
      ${S.steps.map(s => fold(esc(s.title), `<ol>${s.items.map(i => `<li>${i}</li>`).join('')}</ol>${srcLine(s.src)}`)).join('')}
      ${fold('Our hotels (taxi cards)', T.hotels.map(h => `<div class="gitem"><h4>${esc(h.name)}</h4><p class="tiny">${esc(h.when)}</p><p class="small">${esc(h.addr || '')}</p><div class="links"><a class="btn sm" href="${esc(mapUrl(h.q))}" target="_blank" rel="noopener">${icons.map}Map</a>${h.jp ? `<button class="btn sm" data-act="addr" data-jp="${esc(h.jp)}" data-en="${esc(h.name)}">Taxi card</button>` : ''}</div></div>`).join(''))}
    </div>
  </div>`;
}

/* ---------- render ---------- */
const views = { today: vToday, days: vDays, bookings: vBookings, money: vMoney, guide: vGuide, sos: vSos };
function render(keep) {
  const key = d => d.id || ((d.querySelector('summary') || {}).textContent || '').replace(/[0-9,.$¥CA−]/g, '').trim();
  const open = keep ? $$('main details[open]').map(key) : [];
  const y = window.scrollY;
  for (const a of $$('nav.tabs a')) a.setAttribute('aria-current', a.dataset.tab === ui.tab ? 'page' : 'false');
  for (const t of TABS) { const sec = $('#v-' + t); if (t === ui.tab) { sec.innerHTML = views[t](); sec.classList.add('on'); } else { sec.classList.remove('on'); sec.innerHTML = ''; } }
  if (keep) { for (const d of $$('main details')) if (open.includes(key(d))) d.open = true; window.scrollTo(0, y); }
  tickClocks();
}
function tickClocks() { const n = Date.now(); $('#clockH').textContent = `Tokyo ${clockTxt(n, JST)}`; $('#clockV').textContent = `YVR ${clockTxt(n, VAN)}`; }
function go(tab, target) {
  if (!TABS.includes(tab)) tab = 'today';
  ui.tab = tab; saveUi();
  if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab);
  render();
  if (target) requestAnimationFrame(() => { const el = document.getElementById(target); if (el) { let p = el; while (p) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentElement; } el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1700); } });
  else window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS.includes(h) && h !== ui.tab) go(h); });

/* ---------- events ---------- */
const activeDay = () => dayView(ui.tab === 'today' && currentDayId().startsWith('d') ? currentDayId() : ui.day);
document.addEventListener('click', e => {
  const a = e.target.closest('a,button'); if (!a) return;
  if (a.matches('nav.tabs a')) { e.preventDefault(); go(a.dataset.tab); return; }
  if (a.dataset.goto) { e.preventDefault(); go(a.getAttribute('href').slice(1), a.dataset.goto); return; }
  if (a.dataset.day) { e.preventDefault(); ui.day = a.dataset.day; ui.editing = null; saveUi(); if (ui.tab !== 'days') go('days'); else { render(); window.scrollTo(0, 0); } requestAnimationFrame(() => { const b = $(`.daystrip [data-day="${ui.day}"]`); if (b) b.scrollIntoView({ inline: 'center', block: 'nearest' }); }); return; }
  if (a.dataset.gal) { openGallery(a.dataset.gal); return; }
  if (a.dataset.phrase) { openPhrase(T.phrases.find(p => p.id === a.dataset.phrase)); return; }
  if (a.dataset.delSpend) { Store.del('spend:' + a.dataset.delSpend); render(true); toast('Removed'); return; }
  if (a.dataset.delPack) { Store.del('pack:' + a.dataset.delPack); render(true); return; }
  if (a.dataset.seen != null) { const d = activeDay(), s = stopsOf(d)[+a.dataset.seen], k = seenKey(d, s), on = !(Store.get(k) || {}).v; Store.put(k, { v: on }); a.setAttribute('aria-checked', on); a.innerHTML = on ? CHECK : ''; a.closest('.stop').classList.toggle('seen', on); if (on) { a.classList.remove('pop'); void a.offsetWidth; a.classList.add('pop'); burst(a); } return; }
  const act = a.dataset.act; if (!act) return;
  const d = activeDay();
  if (act === 'swap') { const k = a.dataset.k; putSetting({ swaps: { ...(setting().swaps || {}), [k]: !swapOn(k) } }); render(); toast(swapOn(k) ? T.swaps[k].onToast : T.swaps[k].offToast); }
  else if (act === 'rain') { ui.rain[d.id] = !ui.rain[d.id]; saveUi(); render(true); }
  else if (act === 'editstop') { const s = stopsOf(d)[+a.dataset.i]; ui.editing = ui.editing === s.id ? null : s.id; render(true); }
  else if (act === 'donestop') { ui.editing = null; render(true); }
  else if (act === 'up' || act === 'down') { const l = [...stopsOf(d)], i = +a.dataset.i, j = act === 'up' ? i - 1 : i + 1; if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; saveStops(d, l); render(true); }
  else if (act === 'delstop') { const l = [...stopsOf(d)], [gone] = l.splice(+a.dataset.i, 1); saveStops(d, l); ui.editing = null; render(true); toast('Removed ' + gone.name); }
  else if (act === 'addstop') { const l = [...stopsOf(d)], s = { id: 'c' + uid(), t: '', name: 'New stop', q: d.city, note: '', custom: true, img: d.hero }; l.push(s); saveStops(d, l); ui.editing = s.id; render(true); setTimeout(() => { const el = document.getElementById('en-' + s.id); if (el) { el.scrollIntoView({ block: 'center' }); el.focus(); el.select(); } }, 30); }
  else if (act === 'resetday') { Store.del(stopsKey(d)); ui.editing = null; render(true); toast('Day reset to the plan'); }
  else if (act === 'ics') exportIcs();
  else if (act === 'addr') openPhrase({ jp: a.dataset.jp, ro: '', en: a.dataset.en + ' — please take us to this address.' });
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.f && el.dataset.i != null && el.closest('.edit')) { const d = dayView(ui.day), l = stopsOf(d).map(s => ({ ...s })), s = l[+el.dataset.i]; if (!s.custom) { s.custom = true; if (el.dataset.f !== 'note') s.note = strip(s.note); } s[el.dataset.f] = el.value; saveStops(d, l); }
  else if (el.dataset.notes) Store.put('notes:' + el.dataset.notes, { text: el.value }, 700);
  else if (el.dataset.bk && el.type !== 'checkbox') { const k = 'bk:' + el.dataset.bk; Store.put(k, { ...(Store.get(k) || {}), [el.dataset.f]: el.value }, 700); }
  else if (el.dataset.paid) Store.put('paid:' + el.dataset.paid, { v: el.value }, 700);
  else if (el.id === 'fxIn' && num(el.value) > 10) putSetting({ fx: el.value });
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.bk && el.type === 'checkbox') { const k = 'bk:' + el.dataset.bk; Store.put(k, { ...(Store.get(k) || {}), done: el.checked }); if (el.checked) { burst(el); toast('Booked. Add the confirmation number.'); } setTimeout(() => { render(true); const c = document.getElementById('bk-' + el.dataset.bk); if (c) { c.open = true; c.scrollIntoView({ block: 'center' }); } }, el.checked ? 650 : 0); }
  else if (el.dataset.pack) { const k = 'pack:' + el.dataset.pack; Store.put(k, { ...(Store.get(k) || {}), done: el.checked }); el.closest('label').classList.toggle('done', el.checked); }
  else if (el.id === 'pvDay' || el.id === 'pvTime') { const ds = $('#pvDay').value; preview = ds ? { day: ds, time: $('#pvTime').value || '10:00' } : null; render(); }
  else if (el.dataset.paid || el.id === 'fxIn' || (el.dataset.bk && el.dataset.f === 'paid') || (el.dataset.f && el.closest('.edit'))) render(true);
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'spendForm') {
    const amt = num($('#spAmt').value); if (!amt) { toast('Enter an amount'); $('#spAmt').focus(); return; }
    const cat = $('#spCat'); Store.put('spend:' + uid(), { date: $('#spDate').value, what: $('#spWhat').value.trim() || cat.options[cat.selectedIndex].text, amt, cur: $('#spCur').value, cat: cat.value });
    render(true); toast('Logged'); setTimeout(() => { const w = $('#spAmt'); if (w) w.focus(); }, 30);
  } else if (e.target.id === 'packForm') {
    const v = $('#packIn').value.trim(); if (!v) return;
    Store.put('pack:' + uid(), { text: v, custom: true, done: false }); render(true); setTimeout(() => { const p = $('#packIn'); if (p) p.focus(); }, 30);
  }
});
document.addEventListener('toggle', e => { const t = e.target; if (t.matches && t.matches('details.g') && t.open && t.id && t.id.startsWith('g-')) ui.open = t.id; }, true);

/* ---------- overlays ---------- */
function overlay(html) { closeOverlay(); const ov = document.createElement('div'); ov.className = 'ov'; ov.id = 'ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.innerHTML = html; document.body.append(ov); ov.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeOverlay(); }); return ov; }
function closeOverlay() { const ov = $('#ov'); if (ov) ov.remove(); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOverlay(); const lb = $('#ov .lightbox'); if (lb && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) lb.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * lb.clientWidth, behavior: 'smooth' }); if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); } });
function openGallery(key) {
  const p = photo(key); if (!p) return;
  const ov = overlay(`<div class="bar2"><button class="btn sm" data-g="-1" aria-label="Previous photo">‹</button><button class="btn sm" data-g="1" aria-label="Next photo">›</button><button class="btn sm close" data-close>Close</button></div><div class="lightbox">${p.files.map((f, i) => `<figure><img src="${esc(f)}" alt="Photo ${i + 1}"><figcaption>${esc((p.credits[i] || '').replace(/_/g, ' '))} · Wikimedia Commons</figcaption></figure>`).join('')}</div>`);
  ov.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { const lb = $('.lightbox', ov); lb.scrollBy({ left: +b.dataset.g * lb.clientWidth, behavior: 'smooth' }); } });
  $('[data-close]', ov).focus();
}
function openPhrase(p) {
  if (!p) return;
  const ov = overlay(`<div class="bar2"><span class="tiny">Show this to staff</span><button class="btn sm close" data-close>Close</button></div><div class="phrasefull"><div class="jp" lang="ja">${esc(p.jp)}</div>${p.ro ? `<div class="ro">${esc(p.ro)}</div>` : ''}<div class="en">${esc(p.en)}</div></div>`);
  try { const r = ov.requestFullscreen && ov.requestFullscreen(); if (r && r.catch) r.catch(() => { }); } catch (e) { }
  $('[data-close]', ov).focus();
}

/* ---------- search ---------- */
function searchIndex() {
  const idx = [];
  for (const base of T.days) {
    const vs = [{ ...base, variant: '' }, ...Object.entries(T.swaps).filter(([k, s]) => s.days[base.id]).map(([k, s]) => ({ ...base, ...s.days[base.id], variant: k }))];
    for (const d of vs) {
      for (const s of stopsOf(d)) idx.push({ ty: `${fmtD(d.date)}${d.variant ? ' · ' + T.swaps[d.variant].short : ''}`, title: s.name, text: strip(s.note), go: () => { if (d.variant && !swapOn(d.variant)) putSetting({ swaps: { ...(setting().swaps || {}), [d.variant]: true } }); ui.day = d.id; ui.rain[d.id] = false; go('days', 'stop-' + s.id); } });
      for (const s of (d.rain || [])) idx.push({ ty: `Rain plan · ${fmtD(d.date)}`, title: s.name, text: strip(s.note), go: () => { ui.day = d.id; ui.rain[d.id] = true; go('days', 'stop-' + s.id); } });
      for (const f of (d.food || [])) idx.push({ ty: `Food · ${fmtD(d.date)}`, title: f.name, text: strip(f.what), go: () => { ui.day = d.id; go('days'); } });
    }
    const n = Store.get('notes:' + base.id); if (n && n.text) idx.push({ ty: `Our notes · ${fmtD(base.date)}`, title: n.text.slice(0, 60), text: n.text, go: () => { ui.day = base.id; go('days', 'notesfold'); } });
  }
  for (const b of T.bookings) { const s = Store.get('bk:' + b.id) || {}; idx.push({ ty: 'Booking', title: b.title, text: strip(b.why) + ' ' + (s.conf || '') + ' ' + (s.note || ''), go: () => go('bookings', 'bk-' + b.id) }); }
  for (const g of T.guide) for (const it of (g.items || [])) idx.push({ ty: 'Guide · ' + g.title, title: it.h || g.title, text: strip(it.html), go: () => { ui.open = 'g-' + g.id; go('guide', 'g-' + g.id); } });
  for (const sec of T.money) for (const c of sec.cards) idx.push({ ty: 'Money · ' + sec.title, title: c.h, text: strip(c.html), go: () => go('money') });
  for (const p of T.phrases) idx.push({ ty: 'Phrase card', title: p.en, text: p.jp + ' ' + p.ro, go: () => openPhrase(p) });
  for (const n of T.sos.numbers) idx.push({ ty: 'SOS', title: n.label + ' ' + n.num, text: n.note || '', go: () => go('sos') });
  for (const o of T.sos.offices) idx.push({ ty: 'SOS', title: o.name, text: o.addr + ' ' + o.phones.map(p => p.num).join(' '), go: () => go('sos') });
  for (const s of T.sos.steps) idx.push({ ty: 'SOS', title: s.title, text: strip(s.items.join(' ')), go: () => go('sos') });
  return idx;
}
function openSearch() {
  const ov = overlay(`<div class="bar2"><span class="brand" style="font-size:18px">Search</span><button class="btn sm close" data-close>Close</button></div><div class="search"><label class="sr" for="q">Search the plan</label><input type="search" id="q" placeholder="Try: curry, Fuji, passport, 7-Eleven" autocomplete="off"><ul id="qr"></ul></div>`);
  const idx = searchIndex(), q = $('#q', ov), out = $('#qr', ov);
  const hl = (s, w) => { let h = esc(s); for (const t of w) { if (t.length < 2) continue; h = h.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); } return h; };
  const run = () => {
    const w = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!w.length) { out.innerHTML = '<li class="tiny">Search stops, food, bookings, guide, phrases and SOS.</li>'; return; }
    const res = idx.map(r => { const hay = (r.title + ' ' + r.text).toLowerCase(); return w.every(t => hay.includes(t)) ? { r, sc: w.reduce((a, t) => a + (r.title.toLowerCase().includes(t) ? 3 : 1), 0) } : null; }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 40);
    out.innerHTML = res.length ? res.map((x, i) => { const t = x.r.text, pos = Math.max(0, t.toLowerCase().indexOf(w[0]) - 40); return `<li><button data-r="${i}"><span class="ty">${esc(x.r.ty)}</span><b>${hl(x.r.title, w)}</b><span class="tiny">${hl(t.slice(pos, pos + 140), w)}</span></button></li>`; }).join('') : '<li class="tiny">Nothing found.</li>';
    out.onclick = e => { const b = e.target.closest('[data-r]'); if (b) { const r = res[+b.dataset.r].r; closeOverlay(); r.go(); } };
  };
  q.addEventListener('input', run); run(); q.focus();
}
$('#searchBtn').addEventListener('click', openSearch);

/* ---------- calendar ---------- */
function icsText() {
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Japan 2027 trip//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Japan 2027'];
  const z = ms => { const d = new Date(ms); return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`; };
  const txt = s => strip(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const foldL = l => { const out = []; while (l.length > 74) { out.push(l.slice(0, 74)); l = ' ' + l.slice(74); } out.push(l); return out.join('\r\n'); };
  const stamp = z(Date.now());
  for (const base of T.days) { const d = dayView(base.id), off = d.tz === 'van' ? VAN : JST; for (const s of stopsOf(d)) { if (!s.t) continue; const a = toMs(d.date, s.t, off), b = a + (num(s.dur) || 45) * 60e3; L.push('BEGIN:VEVENT', `UID:${s.id}-${d.id}@japan2027`, `DTSTAMP:${stamp}`, `DTSTART:${z(a)}`, `DTEND:${z(b)}`, foldL(`SUMMARY:${txt(s.name)}`), foldL(`LOCATION:${txt(s.q || s.name)}`), foldL(`DESCRIPTION:${txt(s.note)}\\n${mapUrl(s.q || s.name)}`), 'END:VEVENT'); } }
  for (const b of liveBk()) { if (isDone(b)) continue; const a = toMs(b.by || b.opens, b.opensTime && !b.by ? b.opensTime : '09:00', VAN); L.push('BEGIN:VEVENT', `UID:bk-${b.id}@japan2027`, `DTSTAMP:${stamp}`, `DTSTART:${z(a)}`, `DTEND:${z(a + 30 * 60e3)}`, foldL(`SUMMARY:Book: ${txt(b.title)}`), foldL(`DESCRIPTION:${txt(b.why)}\\n${(b.links || [])[0] ? b.links[0].u : ''}`), 'BEGIN:VALARM', 'TRIGGER:-PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Booking reminder', 'END:VALARM', 'END:VEVENT'); }
  L.push('END:VCALENDAR'); return L.join('\r\n');
}
async function exportIcs() {
  const text = icsText();
  let dl = null; try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
  if (dl) { try { await dl.save({ filename: 'japan-2027.ics', data: text }); toast('Calendar file saved. Open it to add the events.'); return; } catch (e) { if (e && e.code === 'declined') return; } }
  if (!window.claude) { try { const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = 'japan-2027.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); toast('Calendar file downloaded. Open it to add the events.'); return; } catch (e) { } }
  const ov = overlay(`<div class="bar2"><span class="brand" style="font-size:18px">Calendar file</span><button class="btn sm close" data-close>Close</button></div><div class="search"><p class="small">Saving isn’t available here. Copy this text into a file named japan-2027.ics, then open it with your calendar.</p><button class="btn pri" id="copyIcs">Copy calendar text</button><textarea class="ics" readonly>${esc(text)}</textarea></div>`);
  $('#copyIcs', ov).addEventListener('click', async () => { try { await navigator.clipboard.writeText(text); toast('Copied'); } catch (e) { $('.ics', ov).select(); toast('Select all and copy'); } });
}

/* ---------- boot ---------- */
Store.load();
const h0 = location.hash.slice(1); if (TABS.includes(h0)) ui.tab = h0;
go(ui.tab);
setSync('local');
connect();
setInterval(() => { if (ui.tab === 'today' && currentDayId().startsWith('d') && !$('#ov') && !typing() && !$('main details[open]')) render(true); else tickClocks(); }, 60000);
}
