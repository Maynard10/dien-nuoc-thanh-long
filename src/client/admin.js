// Công cụ quản lý dữ liệu chạy hoàn toàn trên trình duyệt: không đăng nhập, không ghi lên máy chủ.
// Chủ cửa hàng chỉnh xong -> Xuất JSON -> tải lên GitHub (src/data/products.json) -> website tự build lại.
import { allProducts } from '../lib/catalog.js';
import { categories } from '../data/categories.js';
import promosRaw from '../data/promotions.gen.js';
import { toVnd } from '../lib/money.js';
import { isLive } from '../lib/promo.js';
import { icon } from '../lib/icons.js';
import { $, $$, esc, toast, downloadFile, csvCell } from './ui.js';

const root = $('[data-admin]');
const DRAFT = 'tl.admin.draft';
if (root) {
  let data = (() => { try { return JSON.parse(localStorage.getItem(DRAFT)); } catch { return null; } })() || { products: structuredClone(allProducts), promotions: structuredClone(promosRaw) };
  let tab = 'products', filter = '';
  const persist = () => { try { localStorage.setItem(DRAFT, JSON.stringify(data)); } catch { /* */ } };
  const FIELDS = ['id', 'slug', 'name', 'cat', 'unit', 'price', 'oldPrice', 'stock', 'brand', 'image', 'tags', 'hidden'];

  function validate() {
    const errs = [], ids = new Set(), slugs = new Set();
    data.products.forEach((p, i) => {
      if (!p.id || ids.has(p.id)) errs.push(`Dòng ${i + 1}: mã trống hoặc trùng`); ids.add(p.id);
      if (!p.slug || slugs.has(p.slug) || !/^[a-z0-9-]+$/.test(p.slug)) errs.push(`Dòng ${i + 1}: slug không hợp lệ (chỉ a-z, 0-9, -)`); slugs.add(p.slug);
      if (!categories.some((c) => c.slug === p.cat)) errs.push(`${p.id}: danh mục sai`);
      if (p.price != null && !(Number.isInteger(p.price) && p.price > 0)) errs.push(`${p.id}: giá phải là số nguyên`);
      if (p.oldPrice != null && p.price == null) errs.push(`${p.id}: có giá gốc nhưng chưa có giá bán`);
    });
    data.promotions.forEach((p) => { if (Date.parse(p.end) <= Date.parse(p.start)) errs.push(`Khuyến mãi ${p.id}: ngày kết thúc phải sau ngày bắt đầu`); });
    return errs;
  }

  function productsView() {
    const rows = data.products.map((p, i) => ({ p, i })).filter(({ p }) => !filter || (p.name + p.id).toLowerCase().includes(filter.toLowerCase()));
    return `<div class="toolbar"><input class="input" style="max-width:320px" placeholder="Lọc theo tên hoặc mã" value="${esc(filter)}" data-filter>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-soft btn-sm" type="button" data-new>${icon('plus', 16)}Thêm sản phẩm</button><label class="btn btn-ghost btn-sm" style="cursor:pointer">${icon('upload', 16)}Nhập CSV/JSON<input type="file" accept=".csv,.json" hidden data-import></label><button class="btn btn-ghost btn-sm" type="button" data-csv>${icon('download', 16)}Xuất CSV (Excel)</button></div></div>
      <div style="overflow-x:auto" class="card" ><table class="admin-table"><thead><tr><th>Mã</th><th>Tên</th><th>Danh mục</th><th>Đơn vị</th><th>Giá bán (đ)</th><th>Giá gốc (đ)</th><th>Tồn kho</th><th>Ảnh (file)</th><th>Ẩn</th></tr></thead><tbody>
      ${rows.map(({ p, i }) => `<tr data-i="${i}" class="${p.hidden ? 'hidden-row' : ''}">
        <td><input data-k="id" value="${esc(p.id)}" style="width:110px"></td><td><input data-k="name" value="${esc(p.name)}" style="min-width:200px"></td>
        <td><select data-k="cat">${categories.map((c) => `<option value="${c.slug}" ${c.slug === p.cat ? 'selected' : ''}>${esc(c.short)}</option>`).join('')}</select></td>
        <td><input data-k="unit" value="${esc(p.unit)}" style="width:70px"></td>
        <td><input data-k="price" inputmode="numeric" value="${p.price ?? ''}" placeholder="Liên hệ" style="width:110px"></td>
        <td><input data-k="oldPrice" inputmode="numeric" value="${p.oldPrice ?? ''}" style="width:110px"></td>
        <td><select data-k="stock"><option value="">Chưa có dữ liệu</option>${[['in', 'Còn hàng'], ['low', 'Sắp hết'], ['out', 'Tạm hết']].map(([v, n]) => `<option value="${v}" ${p.stock === v ? 'selected' : ''}>${n}</option>`).join('')}</select></td>
        <td><input data-k="image" value="${esc(p.image || '')}" placeholder="vd p0.webp" style="width:110px"></td>
        <td><input type="checkbox" data-k="hidden" ${p.hidden ? 'checked' : ''} aria-label="Ẩn ${esc(p.name)}"></td></tr>`).join('')}
      </tbody></table></div><p class="muted" style="margin-top:8px;font-size:13px">Mô tả, quy cách, thông số chi tiết: sửa trong file JSON xuất ra. Ảnh đặt tại public/images/products/.</p>`;
  }
  function promosView() {
    const now = Date.now();
    return `<div class="toolbar"><p class="muted">Chỉ chương trình <b>active</b> và còn hạn mới hiện trên website. Bản nháp (draft) để chủ cửa hàng duyệt trước.</p><button class="btn btn-soft btn-sm" type="button" data-new-promo>${icon('plus', 16)}Thêm chương trình</button></div>
      <div style="display:grid;gap:12px">${data.promotions.map((p, i) => `<div class="card" data-pi="${i}" style="display:grid;gap:10px">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${esc(p.name || '(chưa đặt tên)')}</b><span class="chip chip-sm" style="pointer-events:none">${isLive(p, now) ? 'Đang hiển thị' : p.status === 'active' ? 'Active nhưng ngoài thời gian' : p.status}</span></div>
        <div class="grid-3">
          <div class="field"><label>Tên</label><input data-pk="name" value="${esc(p.name)}"></div>
          <div class="field"><label>Loại</label><input data-pk="type" value="${esc(p.type)}" placeholder="Flash Sale, Giá thợ…"></div>
          <div class="field"><label>Trạng thái</label><select data-pk="status">${['draft', 'active', 'paused'].map((s) => `<option ${s === p.status ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
          <div class="field"><label>Bắt đầu</label><input type="datetime-local" data-pk="start" value="${esc(p.start.slice(0, 16))}"></div>
          <div class="field"><label>Kết thúc</label><input type="datetime-local" data-pk="end" value="${esc(p.end.slice(0, 16))}"></div>
          <div class="field"><label>Giảm % </label><input data-pk="discountPercent" inputmode="numeric" value="${p.discountPercent ?? ''}"></div>
          <div class="field"><label>Giảm tiền (đ)</label><input data-pk="discountAmount" inputmode="numeric" value="${p.discountAmount ?? ''}"></div>
          <div class="field"><label>Giảm tối đa (đ)</label><input data-pk="maxDiscount" inputmode="numeric" value="${p.maxDiscount ?? ''}"></div>
          <div class="field"><label>Mã sản phẩm áp dụng (phẩy)</label><input data-pk="products" value="${esc(p.products.join(','))}"></div>
        </div>
        <div class="field"><label>Mô tả</label><textarea data-pk="description">${esc(p.description)}</textarea></div>
        <div class="field"><label>Điều kiện</label><input data-pk="conditions" value="${esc(p.conditions)}"></div>
        <button class="btn btn-ghost btn-sm" style="justify-self:start" type="button" data-del-promo>${icon('trash', 16)}Xóa chương trình</button></div>`).join('')}</div>`;
  }
  function render() {
    const errs = validate();
    root.innerHTML = `<div class="note-box warn" style="margin-bottom:16px">${icon('info', 18)}<span>Thay đổi được lưu nháp trên trình duyệt này. Để cập nhật website: bấm <b>Xuất JSON</b>, rồi tải file lên GitHub tại <code>src/data/</code> (thay file cùng tên). GitHub Actions sẽ tự build và đăng lại trong vài phút. Quản lý yêu cầu báo giá và báo cáo chuyển đổi cần backend (chưa bật).</span></div>
      <div class="tabs"><button class="chip" aria-pressed="${tab === 'products'}" data-tab="products">Sản phẩm (${data.products.length})</button><button class="chip" aria-pressed="${tab === 'promos'}" data-tab="promos">Khuyến mãi (${data.promotions.length})</button>
      <span style="margin-left:auto;display:flex;gap:8px"><button class="btn btn-cta btn-sm" type="button" data-export ${errs.length ? 'disabled' : ''}>${icon('download', 16)}Xuất JSON</button><button class="btn btn-ghost btn-sm" type="button" data-reset-draft>${icon('refresh-cw', 16)}Bỏ nháp</button></span></div>
      ${errs.length ? `<div class="note-box warn" style="margin-bottom:12px"><span><b>Cần sửa trước khi xuất:</b><br>${errs.slice(0, 8).map(esc).join('<br>')}</span></div>` : ''}
      ${tab === 'products' ? productsView() : promosView()}`;
  }

  root.addEventListener('change', (e) => {
    const tr = e.target.closest('tr[data-i]'), k = e.target.dataset.k;
    if (tr && k) {
      const p = data.products[tr.dataset.i];
      if (k === 'price' || k === 'oldPrice') p[k] = e.target.value.trim() ? toVnd(e.target.value) : null;
      else if (k === 'hidden') p.hidden = e.target.checked;
      else if (k === 'stock') p.stock = e.target.value || null;
      else if (k === 'image') p.image = e.target.value.trim() || undefined;
      else p[k] = e.target.value.trim();
      persist(); render(); return;
    }
    const card = e.target.closest('[data-pi]'), pk = e.target.dataset.pk;
    if (card && pk) {
      const p = data.promotions[card.dataset.pi]; const v = e.target.value;
      if (['discountPercent', 'discountAmount', 'maxDiscount'].includes(pk)) p[pk] = v.trim() ? toVnd(v) : null;
      else if (pk === 'products') p.products = v.split(',').map((x) => x.trim()).filter(Boolean);
      else if (pk === 'start' || pk === 'end') p[pk] = v ? v + ':00+07:00' : p[pk];
      else p[pk] = v;
      persist(); render();
    }
    if (e.target.matches('[data-import]')) importFile(e.target.files[0]);
  });
  root.addEventListener('input', (e) => { if (e.target.matches('[data-filter]')) { filter = e.target.value; const pos = e.target.selectionStart; render(); const f = $('[data-filter]', root); f.focus(); f.setSelectionRange(pos, pos); } });
  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; render(); }
    if (e.target.closest('[data-new]')) { const n = data.products.length + 1; data.products.unshift({ id: `TL-NEW-${n}`, slug: `san-pham-moi-${n}`, name: 'Sản phẩm mới', cat: categories[0].slug, unit: 'cái', variants: [], specs: {}, keywords: '', tags: [], desc: '', uses: '', guide: '', price: null, hidden: true }); persist(); render(); }
    if (e.target.closest('[data-new-promo]')) { const d = new Date(); data.promotions.unshift({ id: 'km-' + d.getTime(), status: 'draft', type: '', name: '', description: '', banner: '', products: [], conditions: '', start: d.toISOString().slice(0, 16) + ':00+07:00', end: new Date(d.getTime() + 7 * 864e5).toISOString().slice(0, 16) + ':00+07:00', discountPercent: null, discountAmount: null, maxDiscount: null }); persist(); render(); }
    const dp = e.target.closest('[data-del-promo]'); if (dp && confirm('Xóa chương trình này?')) { data.promotions.splice(dp.closest('[data-pi]').dataset.pi, 1); persist(); render(); }
    if (e.target.closest('[data-export]')) {
      downloadFile('products.json', JSON.stringify(data.products, null, 1), 'application/json');
      downloadFile('promotions.json', JSON.stringify(data.promotions, null, 2), 'application/json');
      toast('Đã xuất products.json và promotions.json');
    }
    if (e.target.closest('[data-csv]')) downloadFile('san-pham.csv', [FIELDS.join(','), ...data.products.map((p) => FIELDS.map((f) => csvCell(Array.isArray(p[f]) ? p[f].join('|') : p[f] ?? '')).join(','))].join('\n'));
    if (e.target.closest('[data-reset-draft]') && confirm('Bỏ toàn bộ thay đổi nháp?')) { localStorage.removeItem(DRAFT); data = { products: structuredClone(allProducts), promotions: structuredClone(promosRaw) }; render(); }
  });

  async function importFile(f) {
    if (!f) return;
    if (f.size > 2_000_000) return toast('File quá lớn');
    const text = await f.text();
    try {
      if (f.name.endsWith('.json')) { const arr = JSON.parse(text); if (!Array.isArray(arr)) throw 0; data.products = arr; }
      else {
        // CSV xuất từ chính công cụ này: cập nhật các cột cơ bản theo mã sản phẩm.
        const [head, ...lines] = text.replace(/^\ufeff/, '').split(/\r?\n/).filter(Boolean);
        const cols = head.split(','); let n = 0;
        for (const line of lines) {
          const cells = []; let cur = '', q = false;
          for (const ch of line) { if (ch === '"') q = !q; else if (ch === ',' && !q) { cells.push(cur); cur = ''; } else cur += ch; } cells.push(cur);
          const row = Object.fromEntries(cols.map((c, i) => [c, cells[i] ?? '']));
          const p = data.products.find((x) => x.id === row.id); if (!p) continue;
          if (row.name) p.name = row.name; if ('price' in row) p.price = row.price ? toVnd(row.price) : null; if ('oldPrice' in row) p.oldPrice = row.oldPrice ? toVnd(row.oldPrice) : null;
          if ('stock' in row) p.stock = row.stock || null; if ('hidden' in row) p.hidden = row.hidden === 'true'; if (row.unit) p.unit = row.unit; n++;
        }
        toast(`Đã cập nhật ${n} sản phẩm từ CSV`);
      }
      persist(); render();
    } catch { toast('File không đúng định dạng'); }
  }
  render();
}
void $$;
