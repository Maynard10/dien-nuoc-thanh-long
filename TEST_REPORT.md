# Báo cáo kiểm thử – 19/12/2026

## Lighthouse 12 (production, https://maynard10.github.io/dien-nuoc-thanh-long/)
| Trang | Thiết bị | Perf | A11y | BP | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Trang chủ | mobile | 98 | 100 | 100 | 100 | 1.6 s | 120 ms | 0 |
| Chi tiết sản phẩm | mobile | 99 | 97 | 100 | 100 | 1.5 s | 0 ms | 0 |
| Trang chủ | desktop | 92 | 97 | 100 | 100 | 1.1 s | 80 ms | 0.024 |
| Chi tiết sản phẩm | desktop | 96 | 97 | 100 | 100 | 0.6 s | 150 ms | 0.003 |

Lần đo đầu (trước khi sửa) trang chủ mobile: Perf 90, A11y 93. Đã sửa nhãn ARIA và cho chỉ mục tìm kiếm dựng khi cần.

## Tự động (`npm test`, 23/23 đạt)
- Tìm kiếm: day dien, ong 21, cb, bong 9w, voi rua chen, may bom tang ap, không trả kết quả lạc đề, từ vô nghĩa thì không có kết quả.
- Dữ liệu: không có giá bịa, slug duy nhất, danh mục hợp lệ.
- Giỏ hàng: số nguyên VND, số lượng thập phân cho mét/kg ("2,5"), số lớn, hàng chưa giá không tính 0đ, mẫu tin nhắn báo giá, mã hóa chia sẻ giỏ.
- Khuyến mãi: draft không hiện, hết hạn tự ẩn, giảm tối đa.
- Giờ mở cửa theo giờ Việt Nam.

## Kiểm tra build
- 92 trang, 88 trong sitemap (admin, giỏ hàng, yêu thích, 404 để noindex).
- 0 link nội bộ hỏng, JSON-LD hợp lệ trên mọi trang, không trùng title, đủ canonical và description.

## Thủ công trên trình duyệt (local và production)
- Desktop 1280/1440 và mobile 320/360/390/430, tablet 768/1024: không tràn ngang trên 13 trang chính.
- Thêm giỏ, đổi số lượng thành 100 mét, chọn quy cách: đúng; hiện "3 mặt hàng đang chờ báo giá".
- Báo giá công trình: dán 3 dòng từ Excel (tab) cho ra đúng nội dung tin nhắn.
- Công cụ: 1000W × 2h × 30 ngày = 60 kWh, đơn giá 2.500đ cho ra 150.000đ; chiếu sáng 20 m² × 150 lux cho ra 5.000 lm, tức 7 đèn 800 lm; so sánh sản phẩm; dự toán ghi rõ số dòng chưa có giá.
- Admin hiện 47 sản phẩm, trang để noindex.
- Console: không có lỗi JS.
- **Không** gọi điện, gửi SMS hay gửi yêu cầu thật: chỉ kiểm tra link `sms:` và `tel:` được tạo đúng.

## Chưa kiểm được
- In PDF thật (hộp thoại in của trình duyệt), chưa thử trên iPhone hay Android thật.
- Gallery/lightbox ảnh cửa hàng: chưa có ảnh nên chưa bật.
