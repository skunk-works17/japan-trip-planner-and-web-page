// Checks the plan data: weekdays, stop overlaps, opening hours vs schedule, photos, and budget totals.
global.window = {};
const SITE = require('path').resolve(process.argv[2] || __dirname + '/../site');
require(SITE + '/photos.js');
require(SITE + '/data.js');
const T = window.TRIP;
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const m = t => { const [h, mi] = t.split(':').map(Number); return h * 60 + mi; };
const dow = iso => { const [y, mo, d] = iso.split('-').map(Number); return DOW[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()]; };
let problems = 0; const bad = s => { problems++; console.log('  ✗ ' + s); };

console.log('Weekdays');
const expect = { '2027-02-21': 'Sun', '2027-02-22': 'Mon', '2027-02-23': 'Tue', '2027-02-24': 'Wed', '2027-02-25': 'Thu', '2027-02-26': 'Fri', '2027-02-27': 'Sat', '2027-02-28': 'Sun', '2027-03-01': 'Mon' };
for (const d of T.days) { const w = dow(d.date); if (w !== expect[d.date]) bad(`${d.date} is ${w}`); else console.log(`  ✓ ${d.date} ${w} ${d.title}`); }

// opening hours, from the research files (checked 23 Dec 2026)
const HOURS = {
  d1e: { open: '06:00', last: '20:00', name: 'Yushima Tenmangu gates' },
  d2b: { open: '06:30', last: '17:00', name: 'Senso-ji main hall' },
  d2g: { open: '10:00', last: '17:00', name: 'Nishiki stalls (most)' },
  d2h: { open: '08:45', last: '16:00', name: 'Nijo Castle (last entry)' },
  d3c: { open: '08:30', last: '17:00', name: 'Tenryu-ji garden' },
  d3h: { open: '06:00', last: '17:30', name: 'Kiyomizu-dera' },
  d4d: { open: '09:00', last: '14:30', name: 'Kitano tea desk / plum garden' },
  d4f: { open: '09:00', last: '16:30', name: 'Kinkaku-ji' },
  d5b: { open: '09:00', last: '17:30', name: 'Osaka Castle (last entry)' },
  d5c: { open: '08:00', last: '17:00', name: 'Kuromon Market' },
  d6b: { open: '09:00', last: '13:00', closed: ['Sun'], name: 'Tsukiji visitor hours' },
  d6e: { open: '09:00', last: '16:30', name: 'Hamarikyu Gardens' },
  d6d: { open: '12:00', last: '17:00', only: ['Sat', 'Sun'], name: 'Ginza car-free street' },
  d6c: { open: '09:00', last: '15:30', closed: ['Mon', 'Fri'], name: 'East Gardens (last entry)' },
  d6f: { open: '10:00', last: '23:00', name: 'Akihabara arcades' },
  d7b: { open: '06:20', last: '16:50', name: 'Meiji Jingu gates' },
  d7g: { open: '10:00', last: '21:20', name: 'Shibuya Sky' },
  d8b: { open: '09:00', last: '23:59', name: 'Don Quijote Ueno' },
  h2: { open: '09:00', last: '16:00', name: 'Himeji Castle (last entry)' },
  h3: { open: '09:00', last: '16:30', name: 'Koko-en' },
  k2: { open: '09:00', last: '13:00', closed: ['Sun'], name: 'Tsukiji (Fuji variant)' },
  d3r1: { open: '09:00', last: '15:30', name: 'Sanjusangen-do' },
  d4r3: { open: '09:30', last: '16:00', name: 'Gekkeikan museum' },
  d5r1: { open: '10:00', last: '19:00', name: 'Kaiyukan' },
  d6r2: { open: '10:00', last: '20:00', name: 'Character Street' },
};
const variants = [];
for (const d of T.days) {
  variants.push({ label: d.date + ' plan', date: d.date, stops: d.stops, rain: d.rain || [] });
  for (const [k, s] of Object.entries(T.swaps)) if (s.days[d.id]) variants.push({ label: d.date + ' ' + k, date: d.date, stops: s.days[d.id].stops, rain: s.days[d.id].rain || [] });
}
console.log('\nSchedule and opening hours');
let checked = 0;
for (const v of variants) {
  const w = dow(v.date);
  v.stops.forEach((s, i) => {
    if (!/^\d\d:\d\d$/.test(s.t)) bad(`${v.label} ${s.name}: bad time ${s.t}`);
    const nx = v.stops[i + 1];
    if (nx && m(s.t) + (s.dur || 0) > m(nx.t) && !(i === v.stops.length - 1)) bad(`${v.label}: "${s.name}" (${s.t}+${s.dur}m) runs into "${nx.name}" (${nx.t})`);
  });
  for (const s of [...v.stops, ...v.rain]) {
    const h = HOURS[s.id]; if (!h) continue; checked++;
    const st = m(s.t);
    let ok = true;
    if (st < m(h.open)) { bad(`${v.label} ${h.name}: arrive ${s.t}, opens ${h.open}`); ok = false; }
    if (st > m(h.last)) { bad(`${v.label} ${h.name}: arrive ${s.t}, last entry ${h.last}`); ok = false; }
    if (h.closed && h.closed.includes(w)) { bad(`${v.label} ${h.name}: closed on ${w}`); ok = false; }
    if (h.only && !h.only.includes(w)) { bad(`${v.label} ${h.name}: only ${h.only.join('/')}, but it is ${w}`); ok = false; }
    if (ok) console.log(`  ✓ ${v.label.padEnd(18)} ${s.t} ${h.name} (${h.open}–${h.last})`);
  }
}
console.log(`  ${checked} timed checks`);

console.log('\nPhotos');
const photo = k => (T.photos[k] && T.photos[k].files.length) ? k : (T.photos[T.fallbackPhoto[k]] ? T.fallbackPhoto[k] : null);
let n = 0, miss = new Set();
for (const v of variants) for (const s of [...v.stops, ...v.rain]) { n++; if (!photo(s.img)) miss.add(s.img); }
for (const d of T.days) if (!photo(d.hero)) miss.add('hero:' + d.hero);
for (const s of Object.values(T.swaps)) for (const d of Object.values(s.days)) if (d.hero && !photo(d.hero)) miss.add('hero:' + d.hero);
miss.size ? bad('missing photos: ' + [...miss].join(', ')) : console.log(`  ✓ all ${n} stops and every day hero have a photo`);

console.log('\nBookings (Vancouver dates, sorted)');
const bk = [...T.bookings].sort((a, b) => (a.opens + (a.opensTime || '')).localeCompare(b.opens + (b.opensTime || '')));
for (const b of bk) { console.log(`  ${b.opens}${b.opensTime ? ' ' + b.opensTime : ''} → by ${b.by || '-'}  ${b.title}`); if (b.by && b.by < b.opens) bad(b.id + ' due before it opens'); }
// time-zone sanity: 00:00 JST on 14 Feb = 08:00 Vancouver on 13 Feb (UTC-7)
const jstMid = Date.UTC(2027, 1, 14, 0 - 9, 0), van = new Date(jstMid - 7 * 3600e3);
console.log(`  Shibuya Sky sale: ${van.toISOString().slice(0, 16).replace('T', ' ')} Vancouver`);

console.log('\nBudget for two');
const fx = T.meta.fx.cadJpy;
const cad = a => a.cad != null ? a.cad : a.jpy / fx;
let low = 0, exp = 0;
for (const r of T.budget.rows) { low += cad(r.low); exp += cad(r.exp); console.log(`  ${r.label.padEnd(50)} ${cad(r.low).toFixed(0).padStart(6)} ${cad(r.exp).toFixed(0).padStart(6)}`); }
console.log(`  ${'TOTAL (CAD)'.padEnd(50)} ${low.toFixed(0).padStart(6)} ${exp.toFixed(0).padStart(6)}`);
console.log(`  ${'TOTAL (JPY)'.padEnd(50)} ${(low * fx).toFixed(0).padStart(6)} ${(exp * fx).toFixed(0).padStart(6)}`);
console.log(`  Cap: ${T.meta.budgetMax}`);
console.log(problems ? `\n${problems} problem(s)` : '\nNo problems found');
