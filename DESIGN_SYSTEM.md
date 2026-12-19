# Design system – Điện Nước Thành Long

Phong cách: Premium Hardware Store, industrial, mobile-first, tập trung chuyển đổi. Token nằm ở đầu `src/styles/main.css`.

## Màu
| Token | Hex | Dùng cho |
|---|---|---|
| `--navy` | #072653 | Header tối, tiêu đề, nền section đậm |
| `--blue` | #0756C9 | Link, nút phụ (Gọi điện), focus |
| `--orange` | #FF7900 | CTA chính (Thêm vào giỏ, Gửi yêu cầu). Chữ trên cam dùng navy-3 để đạt tương phản |
| `--red` | #D92828 | Giảm giá, khuyến mãi |
| `--red-sign` | #C8231F | Chữ "THÀNH LONG" theo bảng hiệu thật |
| `--green` | #16834C | Trạng thái đang mở cửa, thành công |
| `--bg` | #F5F7FA | Nền trang |
| `--ink` | #15233B | Chữ chính |

Màu đỏ bảng hiệu và dải xanh lấy từ bảng hiệu thật của cửa hàng (ảnh Street View 11/2025, chỉ dùng để tham chiếu màu, không sao chép ảnh).

## Chữ
Be Vietnam Pro 400/600/800 (tự host, subset tiếng Việt + Latin, `font-display:swap`). Body 16px, line-height 1.6. Tiêu đề dùng `clamp()`.

## Thành phần
- Nút: `.btn` + `btn-cta` (cam) / `btn-blue` / `btn-ghost` / `btn-soft`; cỡ `btn-sm`, `btn-lg`. Vùng chạm ≥ 44px.
- Product card: ảnh (hoặc icon danh mục nếu chưa có ảnh), nhãn "Ảnh minh họa", mã, thông số chính, giá hoặc "Liên hệ báo giá", đơn vị, yêu thích / xem nhanh / thêm giỏ / hỏi giá.
- Icon: Lucide (SVG inline qua `icon()`), không dùng emoji.
- Drawer (giỏ hàng, menu) và modal (xem nhanh) dùng `<dialog>`, trả focus khi đóng.
- Bottom nav mobile: Trang chủ / Danh mục / Giỏ hàng / Khuyến mãi / Liên hệ.

## Chuyển động
140/220/420ms, `cubic-bezier(.2,.7,.2,1)`. Có reveal khi cuộn, bay vào giỏ, tick số lượng, toast. Tắt hết khi `prefers-reduced-motion: reduce`.

## Breakpoint
380 · 767 · 900 · 1024 · 1180 · 1360 · 1600. Đã kiểm tra không tràn ngang ở 320–1920.
