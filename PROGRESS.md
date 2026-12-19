# Tiến độ

Cập nhật: 19/12/2026. Website đang chạy tại https://maynard10.github.io/dien-nuoc-thanh-long/ (deploy bằng GitHub Actions).

## Đã xong
- P0: trang chủ (top bar có trạng thái mở cửa, header sticky + tìm kiếm, carousel 3 slide, danh mục, mua theo nhu cầu, combo, ghé thăm + bản đồ + đánh giá Google), mobile + bottom nav, giỏ hàng/báo giá (SMS, gọi, sao chép, PDF, CSV, chia sẻ giỏ), hotline và chỉ đường.
- P1: 47 trang sản phẩm, 16 danh mục, 6 trang nhóm SEO, khuyến mãi (chỉ hiện khi có chương trình thật), 5 combo, `/bao-gia-cong-trinh/`, `/dien-nuoc-gia-lai/`, 7 bài kiến thức, schema, sitemap, OG.
- P2: công cụ (điện năng, chiếu sáng, dự toán, so sánh, danh sách công trình), lớp analytics (tắt tới khi có ID), admin cục bộ xuất JSON.
- Lighthouse đạt mục tiêu (xem `TEST_REPORT.md`).

## Cần chủ cửa hàng cung cấp
1. **Ảnh thật**: mặt tiền, bảng hiệu, bên trong, kệ hàng, sản phẩm (xem `IMAGE_SOURCES.md`).
2. **Giá bán** (tối thiểu các mặt hàng hay hỏi) và **thương hiệu** đang bán.
3. Zalo / Facebook chính chủ (Facebook "Điện Nước Thành Long" số 0988228186 có vẻ là cửa hàng khác, chưa dùng).
4. Chương trình khuyến mãi thật nếu có (thời gian, mặt hàng, điều kiện).
5. ID GA4 / Clarity / Search Console nếu muốn đo lường.
6. Nên **xác nhận quyền sở hữu hồ sơ Google** (hiện chưa có chủ) và thêm link website.

## Ghi chú kỹ thuật
- `robots.txt` nằm dưới `/dien-nuoc-thanh-long/` nên công cụ tìm kiếm không đọc; các trang riêng tư đã có `noindex` trong thẻ meta.
- Nếu sau này cần lưu yêu cầu báo giá hay đính kèm file thì cần backend (Supabase…), việc này có thể phát sinh chi phí nên cần hỏi trước.
