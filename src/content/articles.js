// Bài viết kiến thức. Nội dung trung lập, không hướng dẫn đấu nối điện nguy hiểm.
const B = '/dien-nuoc-thanh-long';
const call = `<div class="callout"><span>Công việc đấu nối điện, lắp tủ điện và sửa đường dây chính nên do thợ điện có kinh nghiệm thực hiện. Luôn ngắt aptomat trước khi thao tác.</span></div>`;

export const articles = [
{
  slug: 'kinh-nghiem-mua-vat-tu-dien-nuoc-khi-xay-nha', tag: 'Xây nhà', date: '2026-12-19',
  title: 'Kinh nghiệm mua vật tư điện nước khi xây nhà',
  description: 'Lên danh sách vật tư điện nước theo từng giai đoạn thi công, tránh thiếu hụt và mua dư khi xây nhà.',
  html: `<p>Vật tư điện nước chiếm phần nhỏ trong chi phí xây nhà nhưng nằm âm trong tường, sàn suốt nhiều năm. Mua đúng ngay từ đầu giúp tránh phải đục phá sửa chữa về sau.</p>
<h2>Chia vật tư theo giai đoạn</h2>
<table><thead><tr><th>Giai đoạn</th><th>Vật tư điện</th><th>Vật tư nước</th></tr></thead><tbody>
<tr><td>Phần thô (đổ sàn, xây tường)</td><td>Ống luồn dây, hộp âm, dây đi âm</td><td>Ống cấp, ống thoát, co, tê, van chờ</td></tr>
<tr><td>Trát, ốp lát</td><td>Kiểm tra lại đường dây, đánh dấu vị trí</td><td>Thử áp lực đường ống trước khi ốp lát</td></tr>
<tr><td>Hoàn thiện</td><td>Tủ điện, aptomat, ổ cắm, công tắc, đèn</td><td>Vòi, sen, lavabo, van góc, dây cấp</td></tr>
</tbody></table>
<h2>Lập danh sách trước khi đi mua</h2>
<ul><li>Lấy bản vẽ điện nước (nếu có) hoặc đếm số ổ cắm, công tắc, đèn theo từng phòng.</li><li>Ghi các thiết bị công suất lớn: máy lạnh, bình nóng lạnh, bếp điện, máy bơm. Thợ điện cần thông tin này để chọn tiết diện dây và aptomat.</li><li>Đo chiều dài đường ống chính, số điểm dùng nước (bếp, phòng tắm, sân).</li></ul>
<p>Bạn có thể nhập danh sách vào trang <a href="${B}/bao-gia-cong-trinh/">Báo giá công trình</a> để gửi cửa hàng một lần.</p>
<h2>Mua dư bao nhiêu là hợp lý?</h2>
<p>Phụ kiện nhỏ như co, tê, nối ren nên dư vài cái mỗi cỡ để không phải dừng thi công. Dây điện và ống nên tính theo chiều dài thực tế cộng phần uốn, nối. Hỏi cửa hàng về việc đổi lại hàng dư còn nguyên trước khi mua.</p>
<h2>Đồng bộ một hệ</h2>
<p>Ổ cắm, công tắc nên cùng một dòng sản phẩm với đế âm để lắp vừa. Ống và phụ kiện nước phải cùng hệ (PVC với PVC, PPR với PPR) và cùng đường kính.</p>${call}`,
},
{
  slug: 'phan-biet-cac-loai-ong-nuoc', tag: 'Ống nước', date: '2026-12-19',
  title: 'Phân biệt các loại ống nước phổ biến: PVC, PPR, HDPE',
  description: 'So sánh ống PVC, PPR và HDPE theo cách nối, khả năng chịu nhiệt và vị trí sử dụng trong nhà.',
  html: `<p>Ba loại ống nhựa thường gặp trong nhà ở là PVC, PPR và HDPE. Mỗi loại có cách nối và phạm vi dùng khác nhau.</p>
<table><thead><tr><th></th><th>PVC</th><th>PPR</th><th>HDPE</th></tr></thead><tbody>
<tr><td>Cách nối</td><td>Dán keo, nối ren</td><td>Hàn nhiệt bằng máy</td><td>Hàn nhiệt hoặc khớp nối cơ khí</td></tr>
<tr><td>Nước nóng</td><td>Không phù hợp</td><td>Dùng được (theo loại chịu nhiệt)</td><td>Thường dùng nước lạnh</td></tr>
<tr><td>Thường dùng</td><td>Cấp nước lạnh, thoát nước</td><td>Đường nước nóng, cấp nước trong nhà</td><td>Đường ống dài ngoài trời, tưới</td></tr>
</tbody></table>
<h2>Đọc kích thước ống</h2>
<p>Ở Việt Nam, ống thường gọi theo đường kính ngoài: phi 21, 27, 34, 42, 49, 60, 90… (mm). Ống thoát nhà vệ sinh thường dùng cỡ lớn như phi 90 hoặc 114. Khi mua phụ kiện, hãy đo đường kính ngoài của ống đang dùng thay vì đoán.</p>
<h2>Độ dày và áp lực</h2>
<p>Cùng đường kính, ống có nhiều độ dày (ghi theo class hoặc PN trên thân ống). Ống cấp nước chịu áp lực cần thành dày hơn ống thoát. Thông tin in trên thân ống là căn cứ chính xác nhất.</p>
<h2>Lưu ý khi thi công</h2>
<ul><li>Không dùng keo PVC cho ống PPR, và ngược lại.</li><li>Ống PVC phơi nắng lâu dễ giòn, nên đi âm hoặc che chắn.</li><li>Thử kín đường ống trước khi trát tường, ốp lát.</li></ul>
<p>Xem các nhóm <a href="${B}/ong-nuoc-va-phu-kien/">ống nước và phụ kiện</a> tại cửa hàng.</p>`,
},
{
  slug: 'kinh-nghiem-chon-bong-den-cho-gia-dinh', tag: 'Chiếu sáng', date: '2026-12-19',
  title: 'Kinh nghiệm lựa chọn bóng đèn LED cho gia đình',
  description: 'Chọn đèn LED theo quang thông, nhiệt độ màu và chỉ số hoàn màu thay vì chỉ nhìn số W.',
  html: `<h2>Nhìn lumen, không chỉ nhìn W</h2>
<p>W (oát) là điện năng tiêu thụ, còn lumen (lm) là lượng ánh sáng phát ra. Hai bóng cùng 9W có thể sáng khác nhau. Hãy so sánh số lumen in trên vỏ hộp.</p>
<h2>Nhiệt độ màu</h2>
<table><thead><tr><th>Nhiệt độ màu</th><th>Cảm nhận</th><th>Gợi ý</th></tr></thead><tbody>
<tr><td>Khoảng 2700–3000K</td><td>Vàng ấm</td><td>Phòng ngủ, phòng khách buổi tối</td></tr>
<tr><td>Khoảng 4000K</td><td>Trung tính</td><td>Phòng khách, bếp</td></tr>
<tr><td>Khoảng 6500K</td><td>Trắng</td><td>Bàn học, nơi làm việc, kho</td></tr>
</tbody></table>
<h2>Chỉ số hoàn màu (CRI)</h2>
<p>CRI cho biết màu sắc đồ vật hiển thị trung thực đến mức nào. Đèn trong nhà nên có CRI từ 80 trở lên, khu vực trang điểm, bếp có thể chọn cao hơn.</p>
<h2>Đui đèn và kiểu lắp</h2>
<ul><li>Bóng tròn thường dùng đui xoáy E27.</li><li>Đèn âm trần cần biết đường kính lỗ khoét.</li><li>Đèn ngoài trời nên có cấp bảo vệ chống nước phù hợp (ví dụ IP65).</li></ul>
<h2>Bao nhiêu đèn là đủ?</h2>
<p>Dùng <a href="${B}/cong-cu/#chieu-sang">công cụ ước tính chiếu sáng</a>: nhập diện tích phòng và quang thông mỗi đèn để biết số đèn tham khảo.</p>`,
},
{
  slug: 'cach-doc-thong-so-tren-thiet-bi-dien', tag: 'Thiết bị điện', date: '2026-12-19',
  title: 'Cách đọc thông số trên thiết bị điện',
  description: 'Hiểu các ký hiệu V, A, W, Hz, IP và dòng định mức trên nhãn thiết bị điện để chọn mua đúng.',
  html: `<p>Nhãn thiết bị điện có nhiều ký hiệu. Hiểu đúng giúp bạn chọn ổ cắm, dây và aptomat phù hợp với thiết bị.</p>
<table><thead><tr><th>Ký hiệu</th><th>Ý nghĩa</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td>V (vôn)</td><td>Điện áp làm việc</td><td>220V – điện sinh hoạt một pha</td></tr>
<tr><td>Hz</td><td>Tần số lưới điện</td><td>50Hz tại Việt Nam</td></tr>
<tr><td>W hoặc kW</td><td>Công suất tiêu thụ</td><td>Bình nóng lạnh 2500W</td></tr>
<tr><td>A (ampe)</td><td>Dòng điện; trên ổ cắm, aptomat là dòng tối đa cho phép</td><td>Ổ cắm 16A, aptomat 20A</td></tr>
<tr><td>IP</td><td>Cấp bảo vệ chống bụi và nước</td><td>IP44 chống nước bắn, IP65 dùng ngoài trời</td></tr>
<tr><td>kA (aptomat)</td><td>Khả năng cắt dòng ngắn mạch</td><td>4.5kA, 6kA</td></tr>
<tr><td>mA (chống giật)</td><td>Ngưỡng dòng rò thiết bị ngắt</td><td>30mA</td></tr>
</tbody></table>
<h2>Ước lượng dòng điện</h2>
<p>Với thiết bị điện trở (bình nóng lạnh, ấm đun), dòng điện xấp xỉ bằng công suất chia điện áp: 2200W ÷ 220V ≈ 10A. Thiết bị có động cơ (máy bơm, máy lạnh) khi khởi động có dòng lớn hơn, cần thợ điện tính toán.</p>
<h2>Nguyên tắc chung khi mua</h2>
<ul><li>Ổ cắm, phích cắm, dây nối phải có dòng định mức không thấp hơn thiết bị.</li><li>Không cắm nhiều thiết bị sinh nhiệt vào cùng một ổ kéo dài.</li><li>Khu vực ẩm ướt nên có thiết bị chống dòng rò.</li></ul>${call}`,
},
{
  slug: 'checklist-vat-tu-khi-sua-chua-nha', tag: 'Sửa nhà', date: '2026-12-19',
  title: 'Checklist vật tư khi sửa chữa nhà',
  description: 'Danh sách kiểm tra vật tư điện, nước, dụng cụ và sơn cần chuẩn bị trước khi sửa chữa nhà.',
  html: `<p>Sửa nhà thường phát sinh nhiều món nhỏ. Dùng danh sách dưới đây để không phải chạy ra cửa hàng nhiều lần.</p>
<h2>Điện</h2>
<ul><li>Ổ cắm, công tắc thay thế (chụp ảnh mặt cũ để chọn cùng kích thước).</li><li>Bóng đèn đúng loại đui, đèn âm trần đúng lỗ khoét.</li><li>Băng keo điện, đầu nối dây, ống luồn nếu đi thêm dây.</li><li>Bút thử điện để kiểm tra trước khi tháo lắp.</li></ul>
<h2>Nước</h2>
<ul><li>Đo đường kính ống trước khi mua co, tê, nối, van.</li><li>Keo dán ống, băng tan quấn ren.</li><li>Dây cấp nước mềm, van góc cho lavabo, bồn cầu.</li><li>Vòi, sen thay thế: kiểm tra khoảng cách đầu chờ.</li></ul>
<h2>Dụng cụ & hoàn thiện</h2>
<ul><li>Tua vít, kìm, thước cuộn.</li><li>Đinh, vít, tắc kê phù hợp loại tường.</li><li>Sơn, cọ, con lăn nếu sơn sửa lại.</li></ul>
<p>Combo <a href="${B}/combo/">sửa đường nước và dụng cụ gia đình</a> giúp bạn chọn nhanh các món phổ biến.</p>${call}`,
},
{
  slug: 'cach-tinh-dien-nang-tieu-thu-moi-thang', tag: 'Tiết kiệm điện', date: '2026-12-19',
  title: 'Cách tính điện năng tiêu thụ mỗi tháng',
  description: 'Công thức tính kWh của từng thiết bị và cách ước tính tiền điện tham khảo cho gia đình.',
  html: `<h2>Công thức</h2>
<p><b>Điện năng (kWh) = Công suất (W) × Số giờ dùng × Số ngày ÷ 1000</b></p>
<p>Ví dụ: một bóng đèn 9W bật 6 giờ mỗi ngày trong 30 ngày tiêu thụ 9 × 6 × 30 ÷ 1000 = 1,62 kWh.</p>
<table><thead><tr><th>Thiết bị (ví dụ)</th><th>Công suất</th><th>Giờ/ngày</th><th>kWh/30 ngày</th></tr></thead><tbody>
<tr><td>Bóng LED</td><td>9W</td><td>6</td><td>1,62</td></tr>
<tr><td>Quạt</td><td>50W</td><td>8</td><td>12</td></tr>
<tr><td>Máy bơm</td><td>750W</td><td>1</td><td>22,5</td></tr>
<tr><td>Bình nóng lạnh</td><td>2500W</td><td>1</td><td>75</td></tr>
</tbody></table>
<p>Công suất trên là ví dụ để minh họa cách tính; hãy dùng số ghi trên nhãn thiết bị của bạn. Thiết bị có rơ-le nhiệt (tủ lạnh, bình nóng lạnh, máy lạnh) không chạy liên tục nên điện năng thực tế thường thấp hơn công suất × thời gian bật.</p>
<h2>Tiền điện</h2>
<p>Giá điện sinh hoạt tính theo bậc thang: dùng càng nhiều, các kWh sau càng đắt. Vì vậy, để ước tính chính xác, hãy lấy đơn giá trung bình từ hóa đơn gần nhất (tổng tiền ÷ tổng kWh).</p>
<p>Thử ngay với <a href="${B}/cong-cu/#dien-nang">công cụ tính điện năng</a>.</p>
<h2>Mẹo giảm điện năng</h2><ul><li>Thay bóng sợi đốt, compact bằng LED.</li><li>Hẹn giờ cho bình nóng lạnh, máy bơm.</li><li>Rút phích các thiết bị chờ không dùng lâu ngày.</li></ul>`,
},
{
  slug: 'chuan-bi-vat-tu-cho-mua-mua', tag: 'Theo mùa', date: '2026-12-19',
  title: 'Kinh nghiệm chuẩn bị vật tư cho mùa mưa ở Tây Nguyên',
  description: 'Kiểm tra mái, ống thoát, ổ cắm ngoài trời và máy bơm trước mùa mưa ở Gia Lai.',
  html: `<p>Mùa mưa ở Tây Nguyên thường kéo dài từ khoảng tháng 5 đến tháng 10. Chuẩn bị trước giúp hạn chế thấm dột và sự cố điện.</p>
<h2>Thoát nước</h2>
<ul><li>Kiểm tra ống thoát mái, máng xối, thay đoạn ống nứt vỡ.</li><li>Chuẩn bị co, nối, keo dán đúng cỡ ống thoát đang dùng.</li><li>Khơi thông rãnh, hố ga quanh nhà.</li></ul>
<h2>Điện ngoài trời</h2>
<ul><li>Ổ cắm, công tắc ngoài trời nên có nắp che hoặc loại chống nước.</li><li>Đèn sân, đèn cổng nên chọn cấp bảo vệ phù hợp ngoài trời.</li><li>Nhà có khu vực ẩm nên có thiết bị chống dòng rò, nhờ thợ điện kiểm tra.</li></ul>
<h2>Máy bơm</h2>
<p>Nếu dùng máy bơm giếng hoặc bơm thoát nước, kiểm tra van một chiều, đường ống hút và chỗ đặt máy tránh ngập.</p>
<h2>Đồ dự phòng</h2>
<ul><li>Bóng đèn, băng keo điện, băng tan.</li><li>Đèn pin hoặc đèn sạc khi mất điện.</li></ul>${call}`,
},
];
