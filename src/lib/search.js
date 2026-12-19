import { catBySlug, categories } from '../data/categories.js';

/** Bỏ dấu tiếng Việt, đ→d, ² → 2, dấu phẩy thập phân → chấm. */
export function norm(s) {
  return s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase()
    .replace(/(\d),(\d)/g, '$1.$2');
}
/** Tách từ; tách ranh giới chữ–số ("9w" → "9","w"; "phi21" → "phi","21"). */
export function tokens(s) {
  return (norm(s).match(/[a-z]+|\d+(?:\.\d+)?/g) || []);
}

// Từ viết tắt / gõ sai phổ biến → các từ tương đương.
const SYN = {
  cb: ['aptomat', 'cb', 'mcb'], mcb: ['aptomat', 'mcb'], attomat: ['aptomat'], atomat: ['aptomat'], aptomat: ['aptomat', 'cb'],
  rcbo: ['rcbo', 'chong'], elcb: ['chong', 'elcb'], led: ['led', 'den'], bulb: ['bulb', 'bong'],
  bat: ['bat', 'chen'], chen: ['chen', 'bat'], ppr: ['ppr'], pvc: ['pvc'], sen: ['sen'], tuyp: ['tuyp'], neon: ['tuyp', 'neon'],
  o: ['o'], dien: ['dien'], nuoc: ['nuoc'], ong: ['ong'], quat: ['quat'], wc: ['bon', 'cau', 've', 'sinh'],
};


function dist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  let prev2 = [];
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur.push(v); rowMin = Math.min(rowMin, v);
    }
    if (rowMin > max) return max + 1;
    prev2 = prev; prev = cur;
  }
  return prev[b.length];
}

export function buildIndex(list) {
  return list.map((p) => {
    const c = catBySlug[p.cat];
    const name = new Set(tokens(p.name));
    const strong = new Set([...tokens(p.keywords), ...tokens((p.variants || []).join(' ')), ...tokens(Object.values(p.specs).join(' ')), ...tokens(p.id), ...tokens(p.brand || '')]);
    const weak = new Set([...tokens(c ? c.name + ' ' + c.synonyms : ''), ...tokens(p.unit)]);
    // Chuỗi từ theo thứ tự để nhận diện cụm từ liền nhau ("day dien", "ong 21").
    const seq = ' ' + [p.name, p.keywords, (p.variants || []).join(' '), p.id].map((x) => tokens(x).join(' ')).join(' | ') + ' ';
    return { p, name, strong, weak, seq };
  });
}

/** Điểm khớp của một từ truy vấn với một tập từ: 3 = đúng, 2 = tiền tố, 1 = gần đúng, 0 = không. */
function tokenScore(q, set, isLast) {
  if (set.has(q)) return 3;
  const numeric = /^\d/.test(q);
  if (numeric) {
    // Số chỉ khớp chính xác (21 ≠ 210), riêng từ cuối cho phép tiền tố khi đang gõ.
    return isLast && [...set].some((t) => /^\d/.test(t) && t.startsWith(q)) ? 2 : 0;
  }
  const allowPrefix = q.length >= 3 || (isLast && q.length >= 2);
  if (allowPrefix && [...set].some((t) => t.startsWith(q))) return 2;
  if (q.length >= 4) {
    const max = q.length >= 7 ? 2 : 1;
    if ([...set].some((t) => t.length >= 3 && dist(q, t, max) <= max)) return 1;
  }
  return 0;
}


export function search(index, query) {
  const qs = tokens(query);
  if (!qs.length || norm(query).replace(/\s/g, '').length < 2) return [];
  const out = [];
  for (const d of index) {
    let total = 0, ok = true;
    qs.forEach((q, i) => {
      if (!ok) return;
      const isLast = i === qs.length - 1;
      const alts = SYN[q] || [q];
      let best = 0;
      for (const a of alts) {
        best = Math.max(best,
          tokenScore(a, d.name, isLast) * 3,
          tokenScore(a, d.strong, isLast) * 2,
          tokenScore(a, d.weak, isLast));
      }
      if (best === 0) ok = false; else total += best;
    });
    if (!ok) continue;
    const phrase = qs.length > 1 && d.seq.includes(' ' + qs.join(' '));
    if (phrase) total += 12;
    if (norm(d.p.name).startsWith(norm(query).trim())) total += 6;
    out.push({ p: d.p, score: total, phrase });
  }
  // Truy vấn nhiều từ: nếu có sản phẩm khớp đúng cụm, chỉ giữ các sản phẩm đó để tránh kết quả lạc đề.
  const strict = out.some((h) => h.phrase) ? out.filter((h) => h.phrase) : out;
  return strict.sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name, 'vi'));
}

export function searchCategories(query) {
  const qs = tokens(query);
  if (!qs.length) return [];
  return categories.filter((c) => {
    const set = new Set(tokens(c.name + ' ' + c.synonyms));
    return qs.every((q, i) => (SYN[q] || [q]).some((a) => tokenScore(a, set, i === qs.length - 1) > 0));
  });
}
