# CLAUDE.md – Điện Nước Thành Long

Đọc `PROGRESS.md` trước khi làm tiếp.

## Stack
- Static site generator viết bằng Node thuần (`scripts/build.js`), không framework. Lý do: máy dev bật Windows Smart App Control chặn mọi native binary chưa ký (rolldown, esbuild, sharp…), nên Astro/Vite/Vitest không chạy được.
- Module ES dùng chung cho build (Node) và trình duyệt: `src/lib/*`, `src/data/*`, `src/templates/helpers.js`.
- JS phía trình duyệt: `src/client/*` (module gốc, không bundle).
- Phụ thuộc: `lucide-static` (icon SVG), `@fontsource/be-vietnam-pro` (font, đã copy sẵn vào `public/fonts`).
- Ảnh: `scripts/images.py` (Python + Pillow) để tạo hero/OG/icon.

## Lệnh
- `npm run build` → `dist/` (base path `/dien-nuoc-thanh-long`).
- `npm run serve` → http://localhost:4321/dien-nuoc-thanh-long/
- `npm test` → `node --test` (tìm kiếm, giỏ hàng, tiền VND, khuyến mãi, giờ mở cửa).
- Deploy: push `main` → GitHub Actions `.github/workflows/deploy.yml` → GitHub Pages.

## Quy tắc dữ liệu (bắt buộc)
- Không bịa giá, thương hiệu, tồn kho, đánh giá, khuyến mãi, chứng nhận đại lý. Sản phẩm chưa có giá → `price: null` → hiển thị "Liên hệ báo giá" và không tính 0đ.
- Tiền là số nguyên VND; dùng `lineTotal()` trong `src/lib/money.js`.
- Danh mục `verified: false` hiển thị nhãn "Hỏi trước".
- Ảnh `p0–p8.webp`, `hero.webp` là ảnh minh họa AI → luôn gắn nhãn "Ảnh minh họa". Không dùng làm ảnh cửa hàng.
- Ảnh cửa hàng thật chỉ thêm khi chủ cửa hàng cung cấp (xem `src/data/store-photos.js`, `IMAGE_SOURCES.md`).
- Analytics: không gửi số điện thoại, địa chỉ, ghi chú. ID để `null` trong `src/data/site.js` cho tới khi có ID thật.
- Admin (`/admin/`) chỉ là công cụ chỉnh JSON cục bộ; không có mật khẩu, không ghi lên máy chủ.
- Không force push, không tạo repo mới, không đụng repo Đà Lạt Ơi.
