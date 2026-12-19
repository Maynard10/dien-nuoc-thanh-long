# Nguồn hình ảnh

| File | Loại | Nguồn / quyền | Hiển thị |
|---|---|---|---|
| `public/images/banners/hero.webp` (+ `hero-768`, `hero-1280`, `og.jpg`) | Ảnh minh họa AI | Có sẵn trong repo từ phiên bản đầu (README cũ ghi là ảnh minh họa) | Gắn nhãn "Ảnh minh họa sản phẩm" |
| `public/images/products/p0–p8.webp` | Ảnh minh họa AI | Như trên | Gắn nhãn "Ảnh minh họa" trên card |
| `public/images/banners/icon-192/512.png`, `public/favicon.svg` | Logo vẽ lại bằng SVG | Tự tạo từ logo cũ trong repo | – |
| `public/images/store/` | **Ảnh thật cửa hàng** | **Chưa có** | Section "Ghé thăm" hiện thông báo chờ ảnh |
| `public/images/categories/`, `brands/` | – | Chưa có | Danh mục dùng icon Lucide |

## Kết quả nghiên cứu Google Business Profile (19/12/2026)
- Hồ sơ chỉ có **1 ảnh Street View (11/2025)**, không có ảnh do chủ cửa hàng tải lên.
- Ảnh Street View / Google Maps **không được tải về** vì điều khoản Google không cho phép sao chép, chỉ dùng bản đồ nhúng chính thức (Maps Embed).
- Không tạo ảnh AI giả mặt tiền hay bên trong cửa hàng.

## Cần chủ cửa hàng cung cấp (ảnh tự chụp, có quyền dùng)
1. Mặt tiền và bảng hiệu (ban ngày, chụp ngang).
2. Bên trong cửa hàng, quầy.
3. Các kệ: dây điện, ống nước, thiết bị vệ sinh, dụng cụ.
4. Ảnh sản phẩm thật (nền trơn) cho các mặt hàng bán chạy.

Cách thêm: chép ảnh vào `public/images/store/`, khai báo trong `src/data/store-photos.js` (`src`, `alt`, `kind`, `credit`), build lại. Gallery và lightbox tự bật.
