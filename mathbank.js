(function () {
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rd = x => Math.round(x * 1000) / 1000;
const fmt = n => { if (typeof n !== 'number') return String(n); const neg = n < 0; let [i, d] = String(Math.abs(rd(n))).split('.'); i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (neg ? '−' : '') + i + (d ? '.' + d : ''); };
const pad = n => String(n).padStart(2, '0');
const hm = (h, m) => pad(h) + ':' + pad(m);
const gcd = (a, b) => b ? gcd(b, a % b) : a;

const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function w3(n) { const s = []; if (n >= 100) { s.push(ones[Math.floor(n / 100)] + ' hundred'); n %= 100; if (n) s.push('and'); } if (n >= 20) s.push(tens[Math.floor(n / 10)] + (n % 10 ? '-' + ones[n % 10] : '')); else if (n) s.push(ones[n]); return s.join(' '); }
function words(n) { const th = Math.floor(n / 1000), rest = n % 1000; const o = []; if (th) o.push(w3(th) + ' thousand'); if (rest) o.push((th && rest < 100 ? 'and ' : '') + w3(rest)); return o.join(', '); }

// question builders
const num = (prompt, ans, o = {}) => ({ prompt, type: 'input', kind: 'num', answer: ans, show: fmt(ans), ...o });
const txt = (prompt, ans, o = {}) => ({ prompt, type: 'input', kind: o.kind || 'text', answer: ans, show: Array.isArray(ans) ? ans[0] : ans, ...o });
const ch = (prompt, correct, wrongs, o = {}) => { const c = String(correct); const w = [...new Set(wrongs.map(String))].filter(x => x !== c).slice(0, 3); return { prompt, type: 'choice', kind: 'choice', choices: o.keepOrder ? [c, ...w] : shuffle([c, ...w]), answer: c, show: c, ...o }; };
const near = (n, step = 1) => shuffle([n + step, n - step, n + 2 * step, n + 10 * step].filter(x => x >= 0)).slice(0, 3).map(fmt);
const chNum = (prompt, n, o) => ch(prompt, fmt(n), near(n, o && o.step || 1), o);
const clock = (h, m) => ({ type: 'clock', h, m });
const bar = (n, k) => ({ type: 'bar', n, k });
const shape = (sides, pts) => ({ type: 'shape', sides, pts });
const tiles = items => ({ type: 'tiles', items });
const table = (head, rows) => ({ type: 'table', head, rows });
const dots = (rows, cols) => ({ type: 'dots', rows, cols });

const SHAPES = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon' };
const timeWords = (h, m) => m === 0 ? `${h} o'clock` : m === 30 ? `half past ${h}` : m === 15 ? `quarter past ${h}` : `quarter to ${h % 12 + 1}`;

const T = {};
T.place = s => [
  ...(s === 1 ? [
    () => { const n = r(1, 19); return num(`What number is one more than ${n}?`, n + 1); },
    () => { const n = r(2, 20); return num(`What number is one less than ${n}?`, n - 1); },
    () => { const t = r(1, 2), o = r(0, 9); return num(`${t} ten${t > 1 ? 's' : ''} and ${o} ones make…`, t * 10 + o); },
    () => { const a = r(1, 20); let b = r(1, 20); while (b === a) b = r(1, 20); return ch('Which number is bigger?', Math.max(a, b), [Math.min(a, b)], { keepOrder: false }); },
  ] : []),
  ...(s === 2 ? [
    () => { const t = r(2, 9) * 10, o = r(1, 9); return num(`${t + o} = ${t} + ☐`, o); },
    () => { const n = r(11, 99); return num(`Round ${n} to the nearest 10.`, Math.round(n / 10) * 10); },
    () => { const n = r(10, 89); return num(`What is 10 more than ${n}?`, n + 10); },
    () => { const n = r(21, 99); return num(`What is the tens digit in ${n}?`, Math.floor(n / 10)); },
  ] : []),
  ...(s === 3 ? [
    () => { const h = r(1, 9), t = r(1, 9), o = r(1, 9); return num(`${h * 100 + t * 10 + o} = ${h * 100} + ☐ + ${o}`, t * 10); },
    () => { const n = r(101, 949); return num(`Round ${n} to the nearest 100.`, Math.round(n / 100) * 100); },
    () => { const n = r(100, 899); return num(`What is 100 more than ${n}?`, n + 100); },
    () => { const n = r(100, 999), h = Math.floor(n / 100); return ch(`What is the value of the digit ${h} in ${n}?`, h * 100, [h, h * 10, h * 1000]); },
  ] : []),
  ...(s === 4 ? [
    () => { const n = r(1, 9) * 10000 + r(0, 1) * r(1, 9) * 1000 + r(1, 9) * 100 + r(0, 9); return num(`Write the number ${words(n)} in digits.`, n); },
    () => { const n = r(10000, 98000); return num(`Write the number that is 1,000 more than ${fmt(n)}.`, n + 1000); },
    () => { const n = r(10000, 94999); return num(`Round ${fmt(n)} to the nearest 1,000.`, Math.round(n / 1000) * 1000); },
    () => { const n = r(10000, 94999); return num(`Round ${fmt(n)} to the nearest 10,000.`, Math.round(n / 10000) * 10000); },
    () => { const a = r(1, 9) * 10000, b = r(1, 9) * 10, c = r(1, 9); return num(`Complete the number sentence: ${fmt(a + b + c)} = ${fmt(a)} + ☐ + ${c}`, b); },
    () => { const t = -r(1, 9), up = r(3, 12); return num(`At night the temperature is ${fmt(t)}°C. In the day it is ${up} degrees warmer. What is the temperature in the day?`, t + up, { unit: '°C' }); },
  ] : []),
  ...(s === 5 ? [
    () => { const n = r(100000, 949999); return num(`Round ${fmt(n)} to the nearest 100,000.`, Math.round(n / 100000) * 100000); },
    () => { const a = r(1, 9), b = r(1, 9), c = r(1, 9); return ch(`What is the value of the digit ${b} in ${a}.${b}${c}?`, rd(b / 10), [rd(b / 100), b, b * 10]); },
    () => { const x = r(11, 999) / 10; return num(`${fmt(x)} × 100 = ☐`, rd(x * 100)); },
    () => { const n = r(101, 999); return num(`Round ${fmt(n / 10)} to the nearest whole number.`, Math.round(n / 10)); },
    () => { const n = r(1000, 99999); return num(`${fmt(n * 10)} ÷ 10 = ☐`, n); },
  ] : []),
  ...(s === 6 ? [
    () => { const n = r(101, 9999); return num(`Round ${fmt(n / 100)} to one decimal place.`, Math.round(n / 10) / 10); },
    () => { const n = r(1, 9999); return num(`${fmt(n)} ÷ 1,000 = ☐`, n / 1000); },
    () => { const a = r(2, 15), b = r(2, 15); return num(`What is the difference between −${a}°C and ${b}°C?`, a + b, { unit: 'degrees' }); },
    () => { const xs = shuffle([r(11, 99) / 100, r(1, 9) / 10, r(101, 199) / 100, r(1, 9) / 100 + r(1, 9) / 10]).map(rd); const sorted = [...xs].sort((a, b) => a - b).map(fmt).join(', '); return ch(`Which list is in order from smallest to largest?`, sorted, [[...xs].map(fmt).join(', '), [...xs].sort((a, b) => b - a).map(fmt).join(', '), [...xs].sort((a, b) => String(a).length - String(b).length).map(fmt).join(', ')]); },
    () => { const n = -r(3, 20), k = r(5, 25); return num(`${fmt(n)} + ${k} = ☐`, n + k); },
  ] : []),
];

T.addsub = s => {
  if (s === 1) return [
    () => { const a = r(1, 10), b = r(1, 10); return num(`${a} + ${b} = ☐`, a + b); },
    () => { const a = r(5, 20), b = r(1, a); return num(`${a} − ${b} = ☐`, a - b); },
    () => { const a = r(1, 9); return num(`${a} + ☐ = 10`, 10 - a); },
    () => { const a = r(2, 9), b = r(1, 8); return num(`Mia has ${a} apples. She gets ${b} more. How many apples does she have now?`, a + b); },
  ];
  if (s === 2) return [
    () => { const a = r(11, 70), b = r(2, 29); return num(`${a} + ${b} = ☐`, a + b); },
    () => { const a = r(30, 99), b = r(11, a - 5); return num(`${a} − ${b} = ☐`, a - b); },
    () => { const a = r(1, 9) * 10; return num(`${a} + ☐ = 100`, 100 - a); },
    () => { const a = r(20, 60), b = r(5, 19); return num(`There are ${a} children in the hall. ${b} go out. How many are left?`, a - b); },
  ];
  if (s === 3) return [
    () => { const a = r(120, 600), b = r(110, 380); return num(`${a} + ${b} = ☐`, a + b); },
    () => { const a = r(400, 999), b = r(110, a - 50); return num(`${a} − ${b} = ☐`, a - b); },
    () => { const a = r(11, 89); return num(`${a} + ☐ = 100`, 100 - a); },
    () => { const a = r(150, 450), b = r(100, 400); return num(`A shop sells ${a} pencils on Monday and ${b} on Tuesday. How many pencils is that altogether?`, a + b); },
  ];
  if (s === 4) return [
    () => { const a = r(1200, 5800), b = r(1100, 3900); return num(`Calculate ${fmt(a)} + ${fmt(b)}`, a + b); },
    () => { const a = r(4000, 9000), b = r(1200, a - 500); return num(`Calculate ${fmt(a)} − ${fmt(b)}`, a - b); },
    () => { const a = r(1, 199) * 5; return num(`${a} + ☐ = 1,000`, 1000 - a); },
    () => { const x = r(150, 350), y = r(150, 350), z = r(50, 200); return num(`A library has 1,000 books. On Monday, ${x} books are borrowed. On Tuesday, ${y} books are borrowed. On Wednesday, ${z} books are returned. How many books are in the library now?`, 1000 - x - y + z, { unit: 'books' }); },
  ];
  if (s === 5) return [
    () => { const a = r(11, 99) / 10, b = r(11, 99) / 10; return num(`${fmt(a)} + ${fmt(b)} = ☐`, rd(a + b)); },
    () => { const a = r(500, 999) / 100, b = r(100, 499) / 100; return num(`${fmt(a)} − ${fmt(b)} = ☐`, rd(a - b)); },
    () => { const a = r(20000, 80000), b = r(10000, 19999); return num(`${fmt(a)} + ${fmt(b)} = ☐`, a + b); },
    () => { const p = r(15, 45) / 10; return num(`A bottle holds 5 litres. Sam pours out ${fmt(p)} litres. How much is left?`, rd(5 - p), { unit: 'litres' }); },
  ];
  return [
    () => { const a = -r(2, 12), b = r(3, 20); return num(`${fmt(a)} + ${b} = ☐`, a + b); },
    () => { const a = r(1, 10), b = r(a + 2, 20); return num(`${a} − ${b} = ☐`, a - b); },
    () => { const a = r(1000, 9999) / 100, b = r(100, 999) / 100; return num(`${fmt(a)} + ${fmt(b)} = ☐`, rd(a + b)); },
    () => { const t = r(120, 300), a = r(30, 60), b = r(20, 50); return num(`A school has ${t} tickets. Class A sells ${a} and Class B sells ${b} more than Class A. How many tickets are left?`, t - a - (a + b), { unit: 'tickets' }); },
  ];
};

T.muldiv = s => {
  if (s === 1) return [
    () => { const a = r(1, 10); return num(`Double ${a} is ☐`, a * 2); },
    () => { const a = r(1, 10) * 2; return num(`Share ${a} sweets equally between 2 friends. How many each?`, a / 2); },
    () => { const st = pick([2, 5, 10]), k = r(1, 6); return num(`Count in ${st}s: ${[0, 1, 2].map(i => st * (k + i)).join(', ')}, ☐`, st * (k + 3)); },
  ];
  if (s === 2) return [
    () => { const t = pick([2, 5, 10, 3, 4]), a = r(1, 10); return num(`${a} × ${t} = ☐`, a * t); },
    () => { const t = pick([2, 5, 10]), a = r(1, 10); return num(`${a * t} ÷ ${t} = ☐`, a); },
    () => { const a = r(2, 5), b = r(2, 5); return num(`There are ${a} bags with ${b} marbles in each. How many marbles?`, a * b); },
  ];
  if (s === 3) return [
    () => { const t = pick([3, 4, 6, 8]), a = r(2, 10); return num(`${a} × ${t} = ☐`, a * t); },
    () => { const t = pick([3, 4, 6, 8]), a = r(2, 10); return num(`${a * t} ÷ ${t} = ☐`, a); },
    () => { const a = r(11, 99); return num(`${a} × 10 = ☐`, a * 10); },
    () => { const a = r(2, 6), b = r(3, 9); return num(`${a} rows of ${b} chairs. How many chairs?`, a * b, { visual: dots(a, b) }); },
  ];
  if (s === 4) return [
    () => { const a = r(3, 12), b = r(3, 12); return num(`${a} × ${b} = ☐`, a * b); },
    () => { const a = r(12, 49), b = r(3, 9); return num(`${a} × ${b} = ☐`, a * b); },
    () => { const n = pick([12, 18, 20, 24, 30, 36]); const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return txt(`Write all the factors of ${n}. Separate them with commas.`, f.join(', '), { kind: 'list' }); },
    () => { const a = r(3, 6), b = r(5, 9); return num(`Here is an array of dots. One more row of ${b} dots is added. How many dots are there now?`, (a + 1) * b, { visual: dots(a, b) }); },
    () => { const a = pick([4, 6]), b = a === 4 ? 6 : 4; const good = [12, 24, 36].map(String); const n = pick([12, 24, 36]); return ch(`Which number is a multiple of both ${a} and ${b}?`, n, [18, 30, 42, 16, 20].filter(x => x % 12)); },
  ];
  if (s === 5) return [
    () => { const a = r(101, 499), b = r(3, 9); return num(`${a} × ${b} = ☐`, a * b); },
    () => { const a = r(12, 39), b = r(11, 29); return num(`${a} × ${b} = ☐`, a * b); },
    () => { const d = r(3, 9), q = r(10, 40), rem = r(1, d - 1); return txt(`${d * q + rem} ÷ ${d} = ☐ remainder ☐  (type like: 12 r 3)`, `${q} r ${rem}`, { kind: 'rem' }); },
    () => { const p = pick([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]); return ch('Which of these is a prime number?', p, shuffle([9, 15, 21, 25, 27, 33, 12, 18])); },
    () => { const n = r(2, 12); return ch('Which is a square number?', n * n, [n * n + 1, n * n - 2, n * n + 3]); },
  ];
  return [
    () => { const a = r(120, 450), b = r(12, 35); return num(`${a} × ${b} = ☐`, a * b); },
    () => { const d = r(3, 9), q = r(120, 999); return num(`${fmt(d * q)} ÷ ${d} = ☐`, q); },
    () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return num(`${a} + ${b} × ${c} = ☐`, a + b * c); },
    () => { const a = r(2, 9), b = r(2, 9), c = r(1, 5); return num(`(${a} + ${b}) × ${c} = ☐`, (a + b) * c); },
    () => { const g = pick([4, 6, 8, 9]), a = g * pick([2, 3]), b = g * pick([5, 7]); return num(`What is the highest common factor of ${a} and ${b}?`, gcd(a, b)); },
  ];
};

T.fractions = s => {
  if (s === 1) return [
    () => { const n = pick([2, 4]); const k = n === 2 ? 1 : pick([1, 2]); return ch('Is half of this bar shaded?', k / n === 0.5 ? 'Yes' : 'No', [k / n === 0.5 ? 'No' : 'Yes'], { visual: bar(n, k), keepOrder: true }); },
    () => { const a = r(1, 10) * 2; return num(`Half of ${a} is ☐`, a / 2); },
  ];
  if (s === 2) return [
    () => { const n = pick([2, 4]), k = n === 4 ? pick([1, 2, 3]) : 1; return txt('What fraction of this bar is shaded? (type like 1/2)', `${k}/${n}`, { kind: 'frac', visual: bar(n, k) }); },
    () => { const a = r(1, 10) * 4; return num(`A quarter of ${a} is ☐`, a / 4); },
    () => { const a = r(1, 10) * 2; return num(`Half of ${a} is ☐`, a / 2); },
  ];
  if (s === 3) return [
    () => { const n = pick([3, 4, 5, 6, 8]), k = r(1, n - 1); return txt('What fraction of this bar is shaded?', `${k}/${n}`, { kind: 'frac', visual: bar(n, k) }); },
    () => { const d = pick([3, 4, 5, 10]), q = r(2, 9); return num(`1/${d} of ${d * q} = ☐`, q); },
    () => { const a = pick([2, 3, 4, 5]), b = pick([6, 8, 10]); return ch(`Which is bigger: 1/${a} or 1/${b}?`, `1/${a}`, [`1/${b}`]); },
    () => { const k = pick([2, 3, 4, 5]); return num(`1/2 = ☐/${k * 2}`, k); },
  ];
  if (s === 4) return [
    () => { const ds = shuffle([2, 4, 7, 9, 12, 3, 5, 10]).slice(0, 5); const asc = [...ds].sort((a, b) => b - a).map(d => `1/${d}`).join(', '); return ch('Put these fractions in order, starting with the smallest.', asc, [[...ds].sort((a, b) => a - b).map(d => `1/${d}`).join(', '), ds.map(d => `1/${d}`).join(', ')]); },
    () => { const d = pick([5, 8, 10, 12]), a = r(1, d - 1); let b = r(1, d - 1); while (b === a) b = r(1, d - 1); return ch(`${a}/${d}  ☐  ${b}/${d}`, a > b ? '>' : '<', [a > b ? '<' : '>'], { keepOrder: true }); },
    () => { const d = pick([3, 4, 5, 6]), k = r(2, d - 1), q = r(2, 8); return num(`${k}/${d} of ${d * q} = ☐`, k * q); },
    () => { const k = r(1, 9); return num(`${k}/10 written as a decimal is ☐`, k / 10); },
    () => { const n = 6, k = r(1, 3); return num(`This bar has ${k} parts shaded. How many more parts must be shaded so that 5/6 is shaded?`, 5 - k, { visual: bar(n, k) }); },
  ];
  if (s === 5) return [
    () => { const a = r(1, 4), b = pick([5, 6, 7, 8]), m = r(2, 4); return num(`${a}/${b} = ☐/${b * m}`, a * m); },
    () => { const p = pick([[1, 4, 0.25], [1, 2, 0.5], [3, 4, 0.75], [1, 5, 0.2], [2, 5, 0.4], [3, 10, 0.3]]); return num(`${p[0]}/${p[1]} as a decimal is ☐`, p[2]); },
    () => { const pc = r(1, 9) * 10; return num(`${pc}% of 100 is ☐`, pc); },
    () => { const d = pick([5, 7, 8, 9]), a = r(1, 3), b = r(1, d - a - 1); return txt(`${a}/${d} + ${b}/${d} = ☐`, `${a + b}/${d}`, { kind: 'frac' }); },
  ];
  return [
    () => { const p = pick([[1, 2, 1, 4], [1, 3, 1, 6], [1, 2, 1, 3], [1, 4, 1, 8], [2, 5, 1, 10]]); return txt(`${p[0]}/${p[1]} + ${p[2]}/${p[3]} = ☐`, `${p[0] * p[3] + p[2] * p[1]}/${p[1] * p[3]}`, { kind: 'frac' }); },
    () => { const pc = pick([10, 20, 25, 50, 75]), n = pick([40, 60, 80, 120, 200]); return num(`${pc}% of ${n} is ☐`, pc * n / 100); },
    () => { const a = r(1, 4), d = pick([5, 6, 8]), w = r(2, 6); return txt(`${a}/${d} × ${w} = ☐  (as a fraction)`, `${a * w}/${d}`, { kind: 'frac' }); },
    () => { const g = r(2, 6), a = r(1, 4), b = a + r(1, 5); return txt(`Write ${a * g}/${b * g} in its simplest form.`, `${a / gcd(a, b)}/${b / gcd(a, b)}`, { kind: 'simplest' }); },
  ];
};

T.time = s => {
  if (s === 1) return [
    () => { const h = r(1, 12), m = pick([0, 30]); return ch('What time does the clock show?', timeWords(h, m), [timeWords(h % 12 + 1, m), timeWords(h, m ? 0 : 30)], { visual: clock(h, m) }); },
    () => { const d = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']; const i = r(0, 6); return ch(`What day comes after ${d[i]}?`, d[(i + 1) % 7], [d[(i + 6) % 7], d[(i + 2) % 7]]); },
  ];
  if (s === 2) return [
    () => { const h = r(1, 12), m = pick([0, 15, 30, 45]); return ch('What time does the clock show?', timeWords(h, m), [timeWords(h, (m + 15) % 60), timeWords(h % 12 + 1, m)], { visual: clock(h, m) }); },
    () => num('How many minutes are in one hour?', 60),
    () => { const h = r(1, 10); return num(`School starts at ${h} o'clock. It ends 2 hours later. What hour does it end?`, h + 2); },
  ];
  if (s === 3) return [
    () => { const h = r(1, 12), m = r(0, 11) * 5; return txt('Write the time on the clock in digits (like 3:25).', `${h}:${pad(m)}`, { kind: 'time12', visual: clock(h, m) }); },
    () => { const a = r(1, 4) * 10, b = r(1, 3) * 10; return num(`A cake goes in the oven at 2:${pad(a)}. It bakes for ${b} minutes. How many minutes past 2 does it come out?`, a + b, { unit: 'minutes past 2' }); },
    () => num('How many days are in a week?', 7),
  ];
  if (s === 4) return [
    () => { const h = r(1, 11), m = r(0, 11) * 5; return txt('This clock shows a time in the evening. Write the time in 24-hour time.', hm(h + 12, m), { kind: 'time', visual: clock(h, m) }); },
    () => { const sh = r(9, 18), sm = r(0, 11) * 5, dh = r(1, 2), dm = r(1, 11) * 5; const t = sh * 60 + sm + dh * 60 + dm; return txt(`A film starts at ${hm(sh, sm)}. It lasts ${dh} hour${dh > 1 ? 's' : ''} ${dm} minutes. What time does the film finish? Give your answer in 24-hour time.`, hm(Math.floor(t / 60), t % 60), { kind: 'time' }); },
    () => { const m = r(2, 9); return num(`${m} minutes = ☐ seconds`, m * 60); },
    () => { const y = r(1, 4); return num(`${y} and a half years = ☐ months`, y * 12 + 6); },
  ];
  if (s === 5) return [
    () => { const a = r(8 * 60, 15 * 60), d = r(25, 95); return num(`A bus leaves at ${hm(Math.floor(a / 60), a % 60)} and arrives at ${hm(Math.floor((a + d) / 60), (a + d) % 60)}. How many minutes is the journey?`, d, { unit: 'minutes' }); },
    () => { const h = r(2, 6), m = r(1, 5) * 10; return num(`${h} hours ${m} minutes = ☐ minutes`, h * 60 + m); },
    () => { const h = r(13, 23), m = r(0, 59); return ch(`Which 12-hour time is the same as ${hm(h, m)}?`, `${h - 12}:${pad(m)} pm`, [`${h - 12}:${pad(m)} am`, `${h - 10}:${pad(m)} pm`]); },
  ];
  return [
    () => { const a = r(6 * 60, 12 * 60), d = r(130, 400); const e = a + d; return txt(`A train leaves at ${hm(Math.floor(a / 60), a % 60)} and the journey takes ${Math.floor(d / 60)} h ${d % 60} min. When does it arrive? (24-hour time)`, hm(Math.floor(e / 60), e % 60), { kind: 'time' }); },
    () => { const m = r(3, 12); return num(`${m} minutes and 30 seconds = ☐ seconds`, m * 60 + 30); },
    () => { const d = r(2, 5); return num(`How many hours are in ${d} days?`, d * 24); },
  ];
};

T.measure = s => {
  if (s === 1) return [
    () => { const a = pick([1, 2, 5]), b = pick([1, 2, 5, 10]); return num(`A ${a}c coin and a ${b}c coin make ☐ c`, a + b, { unit: 'c' }); },
    () => { const a = r(3, 15); let b = r(3, 15); while (b === a) b = r(3, 15); return ch(`Ribbon A is ${a} cm. Ribbon B is ${b} cm. Which is longer?`, a > b ? 'Ribbon A' : 'Ribbon B', [a > b ? 'Ribbon B' : 'Ribbon A'], { keepOrder: true }); },
  ];
  if (s === 2) return [
    () => { const p = r(1, 9) * 10; return num(`A pencil costs ${p}c. You pay with $1 (100c). How much change?`, 100 - p, { unit: 'c' }); },
    () => { const a = r(10, 40), b = r(5, 30); return num(`A stick is ${a} cm. Another is ${b} cm. How long are they together?`, a + b, { unit: 'cm' }); },
    () => ch('Which unit would you use to measure the length of a classroom?', 'metres', ['grams', 'litres', 'kilograms']),
  ];
  if (s === 3) return [
    () => { const m = r(2, 9); return num(`${m} m = ☐ cm`, m * 100); },
    () => { const k = r(2, 9); return num(`${k} kg = ☐ g`, k * 1000); },
    () => { const l = r(3, 12), w = r(2, 8); return num(`A rectangle is ${l} cm long and ${w} cm wide. What is its perimeter?`, 2 * (l + w), { unit: 'cm' }); },
  ];
  if (s === 4) return [
    () => { const l = r(3, 12), w = r(2, 9); return num(`A rectangle is ${l} cm by ${w} cm. What is its area?`, l * w, { unit: 'cm²' }); },
    () => { const k = r(2, 9), m = r(1, 9) * 100; return num(`${k} km ${m} m = ☐ m`, k * 1000 + m); },
    () => { const ml = r(2, 9) * 250; return num(`${fmt(ml)} ml + ☐ ml = 3 litres`, 3000 - ml, { unit: 'ml' }); },
    () => { const sd = r(3, 12); return num(`A square has sides of ${sd} cm. What is its perimeter?`, sd * 4, { unit: 'cm' }); },
  ];
  if (s === 5) return [
    () => { const x = r(11, 49) / 10; return num(`${fmt(x)} kg = ☐ g`, rd(x * 1000)); },
    () => { const c = r(110, 990); return num(`${c} cm = ☐ m`, c / 100); },
    () => { const a = r(4, 10), b = r(2, a - 1), c = r(2, 5), d = r(1, c - 1); return num(`An L-shape is made from a ${a} cm × ${c} cm rectangle with a ${b} cm × ${d} cm corner cut away. What is its area?`, a * c - b * d, { unit: 'cm²' }); },
  ];
  return [
    () => { const l = r(2, 9), w = r(2, 6), h = r(2, 5); return num(`A cuboid is ${l} cm long, ${w} cm wide and ${h} cm high. What is its volume?`, l * w * h, { unit: 'cm³' }); },
    () => { const b = r(2, 12) * 2, h = r(3, 10); return num(`A triangle has base ${b} cm and height ${h} cm. What is its area?`, b * h / 2, { unit: 'cm²' }); },
    () => { const mm = r(15, 95); return num(`${mm} mm = ☐ cm`, mm / 10); },
  ];
};

T.geometry = s => {
  if (s === 1) return [
    () => { const n = pick([3, 4]); return ch('What is the name of this shape?', n === 3 ? 'triangle' : 'square', ['circle', n === 3 ? 'square' : 'triangle', 'rectangle'].filter(x => x !== (n === 3 ? 'triangle' : 'square')), { visual: shape(n) }); },
    () => { const n = pick([3, 4, 5, 6]); return num('How many corners does this shape have?', n, { visual: shape(n) }); },
  ];
  if (s === 2) return [
    () => { const p = pick([['cube', 6], ['cuboid', 6], ['square-based pyramid', 5], ['triangular prism', 5]]); return num(`How many faces does a ${p[0]} have?`, p[1]); },
    () => { const n = pick([3, 4, 5, 6]); return num('How many sides does this shape have?', n, { visual: shape(n) }); },
    () => ch('How many right angles does a rectangle have?', '4', ['2', '0', '3']),
  ];
  if (s === 3) return [
    () => { const n = pick([5, 6, 8]); return ch('What is the name of this shape?', SHAPES[n], Object.values(SHAPES).filter(x => x !== SHAPES[n]).slice(0, 3), { visual: shape(n) }); },
    () => { const t = pick(['quarter', 'half', 'three-quarter']); return num(`How many right angles make a ${t} turn?`, { quarter: 1, half: 2, 'three-quarter': 3 }[t]); },
    () => { const d = ['North', 'East', 'South', 'West'], i = r(0, 3); return ch(`You face ${d[i]} and make a quarter turn clockwise. Which way do you face now?`, d[(i + 1) % 4], [d[(i + 3) % 4], d[(i + 2) % 4]]); },
  ];
  if (s === 4) return [
    () => { const n = pick([3, 4, 5, 6, 8]); return num('This is a regular polygon. How many lines of symmetry does it have?', n, { visual: shape(n) }); },
    () => { const a = r(10, 170); const t = a < 90 ? 'acute' : a > 90 ? 'obtuse' : 'right angle'; return ch(`An angle measures ${a}°. What type of angle is it?`, t, ['acute', 'obtuse', 'right angle', 'reflex']); },
    () => ch('All four sides of a rhombus are the same length. Why is it not a regular polygon?', 'Its angles are not all equal', ['It has four sides', 'It has no vertices', 'Its sides are straight'], { visual: shape(4, '20,60 60,20 120,20 80,60') }),
    () => { const n = pick([5, 6, 8]); return ch('Complete the table: name and number of vertices of this shape.', `${SHAPES[n]}, ${n} vertices`, [`${SHAPES[n]}, ${n - 1} vertices`, `${SHAPES[n === 8 ? 6 : n + 1]}, ${n} vertices`], { visual: shape(n) }); },
  ];
  if (s === 5) return [
    () => { const a = r(20, 160); return num(`Two angles on a straight line. One is ${a}°. What is the other?`, 180 - a, { unit: '°' }); },
    () => { const p = pick([['3 equal sides', 'equilateral'], ['2 equal sides', 'isosceles'], ['no equal sides', 'scalene']]); return ch(`A triangle with ${p[0]} is called…`, p[1], ['equilateral', 'isosceles', 'scalene', 'right-angled']); },
    () => { const x = r(1, 9), y = r(1, 9); return txt(`A point is ${x} squares across and ${y} squares up. Write its coordinates like (2,3).`, `(${x},${y})`, { kind: 'coord' }); },
  ];
  return [
    () => { const a = r(30, 90), b = r(20, 150 - a); return num(`A triangle has angles of ${a}° and ${b}°. What is the third angle?`, 180 - a - b, { unit: '°' }); },
    () => { const a = r(60, 150), b = r(50, 140); return num(`Three angles meet at a point. Two are ${a}° and ${b}°. What is the third?`, 360 - a - b, { unit: '°' }); },
    () => { const x = r(1, 8), y = r(1, 8); return txt(`The point (${x},${y}) is reflected in the y-axis. Write its new coordinates.`, `(-${x},${y})`, { kind: 'coord' }); },
    () => { const a = r(60, 120), b = r(60, 120), c = r(50, 100); return num(`A quadrilateral has angles ${a}°, ${b}° and ${c}°. What is the fourth angle?`, 360 - a - b - c, { unit: '°' }); },
  ];
};

const tally = n => '||||| '.repeat(Math.floor(n / 5)) + '|'.repeat(n % 5);
T.data = s => {
  if (s === 1) return [
    () => { const n = r(3, 12); return num(`Count the tally marks: ${tally(n)}`, n); },
    () => { const f = shuffle(['apples', 'bananas', 'pears']), c = [r(2, 4), r(5, 9), r(0, 1)]; return ch(`${f[0]}: ${c[0]}, ${f[1]}: ${c[1]}, ${f[2]}: ${c[2]}. Which fruit do most children like?`, f[1], [f[0], f[2]]); },
  ];
  if (s === 2) return [
    () => { const a = r(3, 9), b = r(3, 9); return num(`In a class, ${a} children walk to school and ${b} come by bus. How many children is that?`, a + b); },
    () => ch('A bag has only red counters. You pick one without looking. Picking a blue counter is…', 'impossible', ['certain', 'likely']),
    () => { const n = r(6, 14); return num(`Count the tally marks: ${tally(n)}`, n); },
  ];
  if (s === 3) return [
    () => { const k = r(2, 7); return num(`In a pictogram, ★ = 2 children. Football has ${'★'.repeat(k)}. How many children chose football?`, k * 2); },
    () => { const k = r(2, 6); return num(`In a pictogram, ● = 5 cars. Red has ${'●'.repeat(k)}. How many red cars?`, k * 5); },
    () => ch('Picking red from a bag of 4 red and 4 yellow counters has…', 'even chance', ['no chance', 'certain', 'poor chance']),
  ];
  if (s === 4) return [
    () => { const sp = shuffle([2, 2, 2, 2, 5, 7, 7, 9]); return ch('Here is a spinner with eight equal sections. Which number has an even chance of being spun?', '2', ['5', '7', '9'], { visual: tiles(sp.map(v => ({ label: String(v) }))) }); },
    () => { const rd_ = r(1, 3); return ch(`A bag has 4 red counters and ${rd_} yellow counters. Picking yellow has…`, 'poor chance', ['even chance', 'good chance', 'no chance', 'certain'], { visual: tiles([...Array(4)].map(() => ({ label: 'R', tone: 'r' })).concat([...Array(rd_)].map(() => ({ label: 'Y', tone: 'y' })))) }); },
    () => { const v = [r(3, 9), r(3, 9), r(3, 9), r(3, 9)]; const d = ['Mon', 'Tue', 'Wed', 'Thu']; return num(`How many more books were read on ${d[v.indexOf(Math.max(...v))]} than on ${d[v.indexOf(Math.min(...v))]}?`, Math.max(...v) - Math.min(...v), { visual: table(['Day', ...d], [['Books', ...v.map(String)]]) }); },
  ];
  if (s === 5) return [
    () => { const xs = [r(2, 9), r(2, 9), r(2, 9), r(2, 9)]; const m = xs[0]; xs.push(m, m); const sh = shuffle(xs); const cnt = {}; sh.forEach(x => cnt[x] = (cnt[x] || 0) + 1); const mode = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]; return num(`What is the mode of: ${sh.join(', ')}?`, +mode); },
    () => { const xs = [...Array(6)].map(() => r(3, 40)); return num(`What is the range of: ${xs.join(', ')}?`, Math.max(...xs) - Math.min(...xs)); },
    () => ch('Rolling a 7 on a normal dice (1–6) is…', 'impossible', ['unlikely', 'likely', 'certain']),
  ];
  return [
    () => { const n = pick([3, 4, 5]), m = r(4, 12); const xs = [...Array(n - 1)].map(() => r(m - 3, m + 3)); xs.push(m * n - xs.reduce((a, b) => a + b, 0)); return num(`What is the mean of: ${shuffle(xs).join(', ')}?`, m); },
    () => { const red = r(1, 5), blue = r(1, 5); return txt(`A bag has ${red} red and ${blue} blue balls. What is the probability of picking red? (as a fraction)`, `${red}/${red + blue}`, { kind: 'frac' }); },
    () => { const xs = [...Array(5)].map(() => r(1, 20)).sort((a, b) => a - b); return num(`What is the median of: ${shuffle(xs).join(', ')}?`, xs[2]); },
  ];
};

T.algebra = s => {
  const seq = (a, d, n = 4) => [...Array(n)].map((_, i) => a + d * i);
  if (s === 1) return [
    () => { const d = pick([1, 2]), a = r(0, 10); const q = seq(a, d); return num(`What comes next? ${q.join(', ')}, ☐`, a + d * 4); },
    () => { const a = r(10, 20); return num(`Count back: ${a}, ${a - 1}, ${a - 2}, ☐`, a - 3); },
  ];
  if (s === 2) return [
    () => { const d = pick([2, 5, 10]), a = d * r(0, 5); return num(`What comes next? ${seq(a, d).join(', ')}, ☐`, a + d * 4); },
    () => { const n = r(10, 99); return ch(`Is ${n} odd or even?`, n % 2 ? 'odd' : 'even', [n % 2 ? 'even' : 'odd'], { keepOrder: true }); },
  ];
  if (s === 3) return [
    () => { const d = pick([3, 4, 25, 50, 100]) * pick([1, -1]), a = d > 0 ? r(0, 50) : r(400, 600); return num(`What comes next? ${seq(a, d).join(', ')}, ☐`, a + d * 4); },
    () => { const a = r(3, 15), t = r(a + 2, 30); return num(`☐ + ${a} = ${t}`, t - a); },
    () => { const a = r(2, 9), t = a * r(2, 9); return num(`${a} × ☐ = ${t}`, t / a); },
  ];
  if (s === 4) return [
    () => { const n = r(4, 8); return num(`Ravi makes squares with sticks: 1 square uses 4 sticks, 2 squares use 7 sticks, 3 squares use 10 sticks. How many sticks for ${n} squares?`, 3 * n + 1, { unit: 'sticks' }); },
    () => { const n = r(6, 15); return num(`Using the same stick pattern (4, 7, 10, …), Ravi uses ${3 * n + 1} sticks. How many squares does he make?`, n, { unit: 'squares' }); },
    () => { const sq = r(3, 10), tr = r(2, 9); return num(`□ + □ + △ = ${2 * sq + tr} and □ + △ = ${sq + tr}. What is the value of □?`, sq); },
    () => ch('If I add three even numbers and one odd number, the total is…', 'always odd', ['always even', 'sometimes odd']),
  ];
  if (s === 5) return [
    () => { const d = pick([0.5, 0.25, 0.2, 1.5]), a = r(0, 5); return num(`What comes next? ${seq(a, d).map(fmt).join(', ')}, ☐`, rd(a + d * 4)); },
    () => { const a = r(2, 5), b = r(1, 9), x = r(2, 12); return num(`A function machine does × ${a} then + ${b}. The output is ${a * x + b}. What was the input?`, x); },
    () => { const d = -r(2, 5), a = r(2, 8); return num(`What comes next? ${seq(a, d).join(', ')}, ☐`, a + d * 4); },
  ];
  return [
    () => { const a = r(2, 6), b = r(1, 9), n = r(3, 12); return num(`Find the value of ${a}n + ${b} when n = ${n}.`, a * n + b); },
    () => { const a = r(2, 6), x = r(2, 12), b = r(1, 15); return num(`Solve: ${a}x + ${b} = ${a * x + b}.  x = ☐`, x); },
    () => { const n = r(4, 9); return num(`Triangle numbers: 1, 3, 6, 10, … What is the ${n}th triangle number?`, n * (n + 1) / 2); },
    () => { const a = r(2, 6), b = r(1, 9); return ch(`Which rule gives the sequence ${[1, 2, 3, 4].map(n => a * n + b).join(', ')}, …?`, `${a}n + ${b}`, [`${a}n − ${b}`, `${a + 1}n + ${b}`, `n + ${a + b}`]); },
  ];
};

const TOPICS = [
  { id: 'place', name: 'Numbers & place value', strand: 'Number', blurb: 'Counting, digits, rounding' },
  { id: 'addsub', name: 'Adding & subtracting', strand: 'Number', blurb: 'Facts, columns and word problems' },
  { id: 'muldiv', name: 'Times & sharing', strand: 'Number', blurb: 'Tables, factors, division' },
  { id: 'fractions', name: 'Fractions & decimals', strand: 'Number', blurb: 'Parts of a whole, %' },
  { id: 'algebra', name: 'Patterns & puzzles', strand: 'Number', blurb: 'Sequences, symbols, rules' },
  { id: 'geometry', name: 'Shapes & angles', strand: 'Geometry & Measure', blurb: '2D, 3D, symmetry, angles' },
  { id: 'measure', name: 'Measuring & money', strand: 'Geometry & Measure', blurb: 'Length, mass, area, coins' },
  { id: 'time', name: 'Telling the time', strand: 'Geometry & Measure', blurb: 'Clocks, 24-hour, durations' },
  { id: 'data', name: 'Data & chance', strand: 'Statistics & Probability', blurb: 'Tallies, charts, likelihood' },
];

function make(topic, stage, n = 10) {
  const vs = T[topic](stage); const out = []; const seen = new Set();
  let order = shuffle(vs), tries = 0;
  while (out.length < n && tries < n * 8) { tries++; if (!order.length) order = shuffle(vs); const q = order.pop()(); if (seen.has(q.prompt)) continue; seen.add(q.prompt); out.push({ ...q, topic }); }
  return out;
}
function checkpoint(stage) {
  return shuffle(TOPICS.flatMap(t => make(t.id, stage, 2)));
}

// Year 4 · Term 1 Practice Test 2 (from uploaded paper)
const TEST4 = () => [
  num('1. Write the number eighty thousand, six hundred and nine in digits.', 80609),
  num('2(a). Write the number that is 1,000 more than 69,450', 70450),
  num('2(b). Complete the number sentence: 90,056 = 90,000 + ☐ + 6', 50),
  num('3. Round 74,509 to the nearest 1,000', 75000),
  num('3. Round 74,509 to the nearest 10,000', 70000),
  ch('4(a). Write these temperatures in order, starting with the coldest: −8°C, 4°C, −2°C, 0°C, −11°C', '−11°C, −8°C, −2°C, 0°C, 4°C', ['−2°C, −8°C, −11°C, 0°C, 4°C', '0°C, −2°C, 4°C, −8°C, −11°C', '4°C, 0°C, −2°C, −8°C, −11°C']),
  num('4(b). At night the temperature is −3°C. In the day it is 6 degrees warmer. What is the temperature in the day?', 3, { unit: '°C' }),
  ch('5. Lily says, “If I add three even numbers and one odd number, the total is always odd.” Is Lily correct?', 'Yes — even + even + even is even, and even + odd is odd', ['No — the total is always even', 'No — it depends on the numbers']),
  txt('6. This clock shows a time in the evening. Write the time in 24-hour time.', '19:25', { kind: 'time', visual: clock(7, 25) }),
  num('7. 4 minutes = ☐ seconds', 240),
  num('7. 2 and a half years = ☐ months', 30),
  txt('8. A film starts at 13:45. It lasts 1 hour 50 minutes. What time does the film finish? Give your answer in 24-hour time.', '15:35', { kind: 'time' }),
  ...(() => { const tt = table(['Stop', 'Bus A', 'Bus B', 'Bus C'], [['Park', '08:48', '09:22', '09:56'], ['Market', '09:02', '09:36', '10:10'], ['School', '09:10', '09:44', '10:18'], ['Library', '09:21', '09:55', '10:29']]); return [
    num('9(a). How long does Bus A take to travel from Park to Library?', 33, { unit: 'minutes', visual: tt }),
    txt('9(b). Lena must be at Library by 10:00. What is the latest time she can catch a bus from Park?', '09:22', { kind: 'time', visual: tt }),
    txt('9(c). One day, Bus B is 5 minutes late at every stop. What time does it reach School?', '09:49', { kind: 'time', visual: tt }),
  ]; })(),
  num('10. Calculate 2,486 + 1,397', 3883),
  num('11. Calculate 6,004 − 2,758', 3246),
  ch('12. Which number joins with 705 to make a total of 1,000?', '295', ['305', '395', '205']),
  ch('12. Which number joins with 480 to make a total of 1,000?', '520', ['620', '580', '420']),
  num('13. □ + □ + △ = 25 and □ + △ = 16. What is □?', 9),
  num('13. □ + □ + △ = 25 and □ + △ = 16. What is △?', 7),
  num('14. A library has 1,000 books. On Monday, 268 books are borrowed. On Tuesday, 315 books are borrowed. On Wednesday, 140 books are returned. How many books are in the library now?', 557, { unit: 'books' }),
  ...(() => { const bag = tiles('RYRYYRYR'.split('').map(c => ({ label: c, tone: c === 'R' ? 'r' : 'y' }))); return [
    ch('15(a). Mia picks one counter without looking. Picking a red counter has…', 'even chance', ['no chance', 'poor chance', 'good chance', 'certain'], { visual: bag, keepOrder: true }),
    ch('15(a). Picking a blue counter has…', 'no chance', ['poor chance', 'even chance', 'good chance', 'certain'], { visual: bag, keepOrder: true }),
    ch('15(a). Picking red or yellow is…', 'certain', ['no chance', 'poor chance', 'even chance', 'good chance'], { visual: bag, keepOrder: true }),
    ch('15(b). Mia takes out some yellow counters. Now picking yellow has a poor chance, but it is not impossible. How many yellow counters could be left?', '2', ['0', '4', '6'], { visual: bag }),
  ]; })(),
  ...(() => { const sp = tiles([2, 5, 2, 7, 2, 9, 2, 7].map(v => ({ label: String(v) }))); return [
    ch('16(a). Here is a spinner. All eight sections are the same size. Which number has an even chance of being spun?', '2', ['5', '7', '9'], { visual: sp }),
    ch('16(b). Which number has the same chance as 5?', '9', ['2', '7'], { visual: sp }),
    ch('16(c). Ravi says, “7 has a good chance because it is on the spinner twice.” Is he correct?', 'No — 7 is on 2 of 8 sections, so it has a poor chance', ['Yes — two sections is a good chance', 'Yes — 7 is the biggest number'], { visual: sp }),
  ]; })(),
  txt('17(a). Write a multiplication for this array (like 3 × 5 = 15).', ['4×8=32', '8×4=32'], { kind: 'text', show: '4 × 8 = 32', visual: dots(4, 8) }),
  num('17(b). One more row of 8 dots is added. How many dots are there now?', 40, { visual: dots(4, 8) }),
  { prompt: '18. Pick all the numbers that are multiples of 6 and multiples of 4.', type: 'multi', kind: 'multi', choices: ['12', '18', '24', '30', '36', '42'], answer: ['12', '24', '36'], show: '12, 24, 36' },
  txt('19. Write all the factors of 36. Separate them with commas.', '1, 2, 3, 4, 6, 9, 12, 18, 36', { kind: 'list' }),
  num('20(a). 1 square uses 4 sticks, 2 squares use 7 sticks, 3 squares use 10 sticks. How many sticks for 5 squares?', 16, { unit: 'sticks' }),
  num('20(b). Ravi uses 31 sticks. How many squares does he make?', 10, { unit: 'squares' }),
  ch('21. Shape A: what is its name, and how many sides and vertices does it have?', 'pentagon, 5 sides, 5 vertices', ['hexagon, 6 sides, 6 vertices', 'pentagon, 5 sides, 6 vertices'], { visual: shape(5) }),
  ch('21. Shape B: what is its name, and how many sides and vertices does it have?', 'hexagon, 6 sides, 6 vertices', ['pentagon, 5 sides, 5 vertices', 'octagon, 8 sides, 8 vertices'], { visual: shape(6) }),
  ch('22. Which shape has at least one line of symmetry?', 'rectangle', ['a scalene triangle', 'a parallelogram (not a rectangle)']),
  ch('23(a). Which of these is a regular polygon?', 'equilateral triangle', ['rectangle', 'rhombus', 'right-angled triangle']),
  ch('23(b). All four sides of shape P are the same length. Why is shape P not a regular polygon?', 'Its angles are not all equal', ['It has four sides', 'Its sides are equal', 'It has no right angles at all'], { visual: shape(4, '20,60 60,20 120,20 80,60') }),
  txt('24(a). What fraction of this bar is shaded?', '2/6', { kind: 'frac', visual: bar(6, 2) }),
  num('24(b). How many more parts must be shaded so that 5/6 of the bar is shaded?', 3, { visual: bar(6, 2) }),
  ch('25. Put these fractions in order, starting with the smallest: 1/4, 1/12, 1/2, 1/7, 1/9', '1/12, 1/9, 1/7, 1/4, 1/2', ['1/2, 1/4, 1/7, 1/9, 1/12', '1/4, 1/12, 1/2, 1/7, 1/9']),
  ch('26. 1/5  ☐  1/3', '<', ['>'], { keepOrder: true }),
  ch('26. 7/10  ☐  3/10', '>', ['<'], { keepOrder: true }),
  ch('26. 1/8  ☐  1/12', '>', ['<'], { keepOrder: true }),
  ch('27. Ana eats 1/3 of a pizza. Ben eats 1/5 of a pizza of the same size. Who eats more pizza?', 'Ana — thirds are bigger pieces than fifths', ['Ben — 5 is bigger than 3', 'They eat the same']),
];

const TESTS = { 4: [{ id: 'y4t1p2', name: 'Year 4 · Term 1 Practice Test 2', src: 'school paper', fn: TEST4 }] };

const nrm = v => String(v).toLowerCase().replace(/[,\s]/g, '').replace(/−/g, '-').replace(/°c|°/g, '');
function check(q, v) {
  if (q.kind === 'choice') return v === q.answer;
  if (q.kind === 'multi') { const a = [...(v || [])].sort().join(), b = [...q.answer].sort().join(); return a === b; }
  const u = nrm(v); if (!u) return false;
  if (q.kind === 'num') return Math.abs(parseFloat(u) - Number(q.answer)) < 1e-6 && /^-?[\d.]+$/.test(u);
  if (q.kind === 'frac' || q.kind === 'simplest') { const m = u.match(/^(-?\d+)\/(\d+)$/); const [a, b] = String(q.answer).split('/').map(Number); if (!m) return false; if (q.kind === 'simplest') return +m[1] === a && +m[2] === b; return Math.abs(m[1] / m[2] - a / b) < 1e-9; }
  if (q.kind === 'time' || q.kind === 'time12') { const m = u.replace('.', ':').match(/^(\d{1,2}):?(\d{2})$/); if (!m) return false; const t = `${+m[1]}:${m[2]}`; const [h, mm] = String(q.answer).split(':'); return t === `${+h}:${mm}`; }
  if (q.kind === 'list') { const s = x => x.split(/[,;]/).map(n => n.trim()).filter(Boolean).map(Number).sort((a, b) => a - b).join(); return s(String(v).replace(/−/g, '-').replace(/\s+/g, ',')) === s(String(q.answer).replace(/−/g, '-')); }
  if (q.kind === 'rem') return u.replace(/remainder|rem/, 'r') === nrm(q.answer);
  if (q.kind === 'coord') return u.replace(/[()]/g, '') === nrm(q.answer).replace(/[()]/g, '');
  const ans = Array.isArray(q.answer) ? q.answer : [q.answer];
  return ans.some(a => nrm(a).replace(/x/g, '×') === u.replace(/x|\*/g, '×'));
}

window.MathBank = { TOPICS, make, checkpoint, TESTS, check, h: { num, txt, ch, clock, bar, shape, tiles, table, dots } };
})();
