# Điện Nước Thành Long

[Website Điện Nước Thành Long](https://maynard10.github.io/dien-nuoc-thanh-long/) · 498A Nguyễn Viết Xuân, Hội Phú, Gia Lai · 0905 065 477

Website tĩnh gồm danh mục, chi tiết sản phẩm, tìm kiếm không dấu, giỏ hàng và báo giá (SMS, gọi, sao chép, in PDF), báo giá công trình, combo, công cụ tính, kiến thức và trang SEO địa phương.

## Chạy và cập nhật
```
npm install
npm test
npm run dev      # http://localhost:4321/dien-nuoc-thanh-long/
```
Push lên `main` thì GitHub Actions tự build và đăng lên GitHub Pages.

Chủ cửa hàng sửa giá, ẩn/hiện sản phẩm và khuyến mãi tại `/admin/`, bấm **Xuất JSON** rồi thay file trong `src/data/` trên GitHub.

## Tài liệu
- `PROGRESS.md`: tiến độ và việc còn thiếu
- `PRODUCT_DATA.md`: cấu trúc dữ liệu, nguyên tắc giá
- `IMAGE_SOURCES.md`: nguồn ảnh và ảnh cần bổ sung
- `DESIGN_SYSTEM.md`: màu, chữ, thành phần
- `TEST_REPORT.md`: kết quả kiểm thử

## Đo hiệu quả
Gắn link web vào hồ sơ Google kèm UTM, ví dụ `?utm_source=google&utm_medium=maps&utm_campaign=gbp`. Mã QR tại quầy dùng `utm_source=qr&utm_medium=offline`. Analytics chỉ bật khi điền ID thật trong `src/data/site.js`, và không gửi số điện thoại hay ghi chú của khách.

Font Be Vietnam Pro dùng giấy phép SIL OFL (`public/fonts/OFL.txt`). Ảnh sản phẩm hiện tại là ảnh minh họa.
