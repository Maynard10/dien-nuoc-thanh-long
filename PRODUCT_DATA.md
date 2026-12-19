# Dữ liệu sản phẩm

- File gốc: `src/data/products.json` (47 sản phẩm), `src/data/categories.js` (16 danh mục), `src/data/combos.js`, `src/data/promotions.json`.
- Sửa bằng trang `/admin/` → Xuất JSON → thay file trong `src/data/` trên GitHub → Actions tự build.

## Trường sản phẩm
`id` (mã nội bộ TL-…), `slug`, `name`, `cat`, `unit`, `altUnits`, `variants`, `specs`, `keywords`, `tags` (featured/home/pro/new), `image`, `desc`, `uses`, `guide`, `price` (số nguyên VND hoặc `null`), `oldPrice`, `stock` (`in`/`low`/`out`/`null`), `brand`, `hidden`.

## Hiện trạng
- **Giá: tất cả `null`.** Chưa có bảng giá thật, nên toàn bộ hiển thị "Liên hệ báo giá". Schema Product chỉ xuất khi có giá.
- **Thương hiệu: để trống.** Chưa xác minh hãng cửa hàng đang bán (biển DUHAL gần cửa hàng không đủ để nhận là đại lý).
- **Tồn kho: không có dữ liệu**, nên không hiển thị bộ lọc tồn kho.
- Thông số chỉ ghi dải quy cách phổ biến trên thị trường (tiết diện, phi ống, công suất), không ghi thông số riêng của hãng.
- Danh mục đã xác minh qua bảng hiệu ("dụng cụ đồ nghề, hàng sắt, sơn, điện nước dân dụng"): dây điện, ổ cắm/công tắc, aptomat, đèn LED, ống PVC, van, co nối, vòi nước, dụng cụ, sắt/sơn. Các nhóm còn lại gắn "Hỏi trước".

## Khuyến mãi
`status`: `draft` | `active` | `paused`. Chỉ `active` và trong khoảng `start`–`end` (giờ +07:00) mới hiện. Hết hạn tự ẩn. Hiện chỉ có 1 bản nháp mẫu.
