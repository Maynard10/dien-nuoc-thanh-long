// Combo là danh sách gợi ý để hỏi giá. Cửa hàng kiểm tra quy cách phù hợp trước khi báo giá.
// alt: các sản phẩm thay thế cùng vai trò.

export const combos = [
  { slug: 'phong-tam', name: 'Thay thiết bị phòng tắm', icon: 'shower', summary: 'Sen tắm, vòi lavabo, van góc và dây cấp cho một phòng tắm.', note: 'Đo khoảng cách đầu chờ nước và cỡ ren trước khi mua.',
    items: [{ id: 'TL-VS-01', qty: 1, alt: [] }, { id: 'TL-VOI-02', qty: 1 }, { id: 'TL-VS-03', qty: 2 }, { id: 'TL-VS-02', qty: 2 }, { id: 'TL-PK-05', qty: 1 }] },
  { slug: 'sua-duong-nuoc', name: 'Sửa đường nước PVC', icon: 'pipe', summary: 'Ống, co, tê, van và keo để thay một đoạn ống bị bể.', note: 'Mang theo đoạn ống cũ hoặc đo đường kính ngoài để chọn đúng cỡ.',
    items: [{ id: 'TL-ONG-01', qty: 1, variant: 'Phi 21' }, { id: 'TL-PK-01', qty: 4, variant: 'Co 90° phi 21' }, { id: 'TL-PK-02', qty: 2, variant: 'Tê đều phi 21' }, { id: 'TL-VAN-02', qty: 1, variant: 'Phi 21', alt: ['TL-VAN-01'] }, { id: 'TL-PK-04', qty: 1 }, { id: 'TL-PK-05', qty: 1 }] },
  { slug: 'chieu-sang-phong-ngu', name: 'Chiếu sáng phòng ngủ', icon: 'bulb', summary: 'Đèn chính, đèn âm trần và công tắc cho một phòng ngủ.', note: 'Dùng Công cụ ước tính chiếu sáng để tính số đèn theo diện tích phòng.',
    items: [{ id: 'TL-LED-03', qty: 4, variant: '9W', alt: ['TL-LED-01'] }, { id: 'TL-LED-01', qty: 1, variant: '9W' }, { id: 'TL-OC-02', qty: 2, variant: '1 chiều' }] },
  { slug: 'nha-bep', name: 'Vật tư khu bếp', icon: 'pot', summary: 'Vòi rửa chén, ổ cắm, đèn tuýp và phụ kiện nước cho bếp.', note: 'Bếp điện, lò vi sóng nên có nhánh điện riêng; hỏi thợ điện khi lắp mới.',
    items: [{ id: 'TL-VOI-01', qty: 1 }, { id: 'TL-OC-01', qty: 2 }, { id: 'TL-LED-02', qty: 1, variant: '1.2 m' }, { id: 'TL-VS-03', qty: 1 }, { id: 'TL-VS-02', qty: 1 }] },
  { slug: 'dung-cu-gia-dinh', name: 'Dụng cụ sửa chữa gia đình', icon: 'wrench', summary: 'Bộ đồ nghề cơ bản cho các việc sửa chữa nhỏ trong nhà.', note: 'Luôn ngắt aptomat trước khi tháo lắp thiết bị điện.',
    items: [{ id: 'TL-DC-01', qty: 1 }, { id: 'TL-DC-02', qty: 1 }, { id: 'TL-DC-03', qty: 1 }, { id: 'TL-DC-04', qty: 1, variant: '5 m' }, { id: 'TL-DC-05', qty: 2 }] },
];

export const needs = [
  { slug: 'xay-nha', label: 'Tôi đang xây nhà', icon: 'home', cats: ['day-dien', 'aptomat', 'o-cam-cong-tac', 'ong-pvc', 'phu-kien-ong', 'van-nuoc'], tip: 'Gửi bản vẽ hoặc danh sách vật tư để cửa hàng báo giá cả công trình.', quote: true },
  { slug: 'sua-nha', label: 'Tôi đang sửa nhà', icon: 'hammer', cats: ['o-cam-cong-tac', 'den-led', 'phu-kien-ong', 'hang-sat-son', 'dung-cu'], tip: 'Chụp ảnh món cần thay và mang theo khi đến cửa hàng để chọn đúng mẫu.' },
  { slug: 'thay-bong-den', label: 'Tôi cần thay bóng đèn', icon: 'bulb', cats: ['den-led'], tip: 'Xem đui đèn (E27, tuýp…) và công suất bóng cũ trước khi mua.' },
  { slug: 'mua-may-bom', label: 'Tôi cần mua máy bơm', icon: 'waves', cats: ['may-bom', 'van-nuoc', 'phu-kien-ong'], tip: 'Chuẩn bị độ sâu nước, chiều cao đẩy và đường kính ống.' },
  { slug: 'sua-duong-nuoc', label: 'Tôi cần sửa đường nước', icon: 'pipe', cats: ['ong-pvc', 'phu-kien-ong', 'van-nuoc'], tip: 'Đo đường kính ngoài của ống (21, 27, 34 mm…) để chọn phụ kiện khớp.' },
  { slug: 'phong-tam', label: 'Tôi cần thiết bị phòng tắm', icon: 'shower', cats: ['thiet-bi-ve-sinh', 'voi-nuoc'], tip: 'Đo khoảng cách các đầu chờ nước trên tường.' },
  { slug: 'tuoi-vuon', label: 'Tôi cần vật tư tưới vườn', icon: 'sprout', cats: ['tuoi-tieu', 'ong-pvc', 'van-nuoc', 'may-bom'], tip: 'Ước lượng diện tích vườn và khoảng cách từ nguồn nước.' },
  { slug: 'tho', label: 'Tôi là thợ điện nước', icon: 'hard-hat', cats: ['day-dien', 'aptomat', 'phu-kien-ong', 'dung-cu'], tip: 'Lập danh sách vật tư theo từng công trình và gửi một lần để được báo giá theo số lượng.', quote: true },
  { slug: 'bao-gia', label: 'Tôi cần báo giá công trình', icon: 'clipboard', cats: [], tip: 'Dán danh sách từ Excel hoặc nhập từng dòng tại trang Báo giá công trình.', quote: true },
];
