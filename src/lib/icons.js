import raw from './icons.gen.js';

const cache = {};
/** Trả về chuỗi SVG Lucide (aria-hidden), dùng chung khi build và ở trình duyệt. */
export function icon(name, size = 20, cls = '') {
  const key = name + size + cls;
  if (cache[key]) return cache[key];
  const src = raw[name] || raw.package;
  return (cache[key] = src
    .replace('<svg ', `<svg aria-hidden="true" focusable="false" class="ic ${cls}" width="${size}" height="${size}" `));
}
