// verified = true khi nhóm hàng khớp với bảng hiệu thực tế
// ("Chuyên kinh doanh: dụng cụ đồ nghề, hàng sắt, sơn, điện nước dân dụng").
// verified = false: vẫn hiển thị để khách hỏi, kèm ghi chú "hỏi trước tình trạng hàng".

export const categories = [
  { slug: 'day-dien', name: 'Dây điện & cáp', short: 'Dây điện', group: 'thiet-bi-dien', icon: 'cable', verified: true, synonyms: 'day dien cap dien day dan day doi day don day ma', filters: ['Tiết diện', 'Số lõi'], image: 'p0.webp' },
  { slug: 'o-cam-cong-tac', name: 'Ổ cắm & công tắc', short: 'Ổ cắm, công tắc', group: 'thiet-bi-dien', icon: 'plug', verified: true, synonyms: 'o cam cong tac phich cam o dien mat cong tac', filters: ['Kiểu lắp', 'Số ổ'], image: 'p1.webp' },
  { slug: 'aptomat', name: 'Aptomat & đóng cắt', short: 'Aptomat', group: 'thiet-bi-dien', icon: 'power', verified: true, synonyms: 'aptomat cb mcb rcbo elcb cau dao chong giat tu dien attomat', filters: ['Dòng định mức', 'Số cực'], image: 'p2.webp' },
  { slug: 'den-led', name: 'Đèn LED & chiếu sáng', short: 'Đèn LED', group: 'den-led', icon: 'bulb', verified: true, synonyms: 'den led bong den bong led tuyp den chieu sang den am tran den pha', filters: ['Công suất', 'Ánh sáng'], image: 'p3.webp' },
  { slug: 'quat-dien', name: 'Quạt điện', short: 'Quạt', group: 'thiet-bi-dien', icon: 'fan', verified: false, synonyms: 'quat quat dien quat tran quat treo tuong quat hut', filters: ['Kiểu quạt'] },
  { slug: 'may-bom', name: 'Máy bơm nước', short: 'Máy bơm', group: 'may-bom-nuoc', icon: 'waves', verified: false, synonyms: 'may bom bom nuoc bom tang ap bom day cao bom tuoi', filters: ['Công suất', 'Loại bơm'], image: 'p8.webp' },
  { slug: 'ong-pvc', name: 'Ống nước PVC', short: 'Ống PVC', group: 'ong-nuoc-va-phu-kien', icon: 'pipe', verified: true, synonyms: 'ong nuoc ong nhua ong pvc ong phi', filters: ['Đường kính'] },
  { slug: 'ong-ppr', name: 'Ống nước PPR', short: 'Ống PPR', group: 'ong-nuoc-va-phu-kien', icon: 'pipe', verified: false, synonyms: 'ong ppr ong nuoc nong ong han nhiet', filters: ['Đường kính'] },
  { slug: 'van-nuoc', name: 'Van nước', short: 'Van', group: 'ong-nuoc-va-phu-kien', icon: 'settings', verified: true, synonyms: 'van van khoa van bi van mot chieu khoa nuoc', filters: ['Đường kính', 'Chất liệu'], image: 'p5.webp' },
  { slug: 'phu-kien-ong', name: 'Co nối & phụ kiện ống', short: 'Co nối', group: 'ong-nuoc-va-phu-kien', icon: 'boxes', verified: true, synonyms: 'co noi cut te mang xong noi ren phu kien ong keo dan ong', filters: ['Đường kính', 'Kiểu nối'], image: 'p6.webp' },
  { slug: 'voi-nuoc', name: 'Vòi nước', short: 'Vòi nước', group: 'thiet-bi-nuoc', icon: 'droplets', verified: true, synonyms: 'voi voi nuoc voi rua voi rua chen voi rua bat voi lavabo voi ho', filters: ['Kiểu vòi'], image: 'p4.webp' },
  { slug: 'thiet-bi-ve-sinh', name: 'Thiết bị vệ sinh', short: 'Phòng tắm', group: 'thiet-bi-nuoc', icon: 'shower', verified: false, synonyms: 'thiet bi ve sinh sen tam voi sen bon cau lavabo phong tam', filters: ['Kiểu'], image: 'p7.webp' },
  { slug: 'dung-cu', name: 'Dụng cụ đồ nghề', short: 'Dụng cụ', group: 'dung-cu-va-vat-tu', icon: 'wrench', verified: true, synonyms: 'dung cu do nghe kim tua vit bua co le may khoan thuoc do bang keo', filters: ['Loại dụng cụ'] },
  { slug: 'hang-sat-son', name: 'Hàng sắt, sơn & vật tư', short: 'Sắt, sơn', group: 'dung-cu-va-vat-tu', icon: 'paint', verified: true, synonyms: 'hang sat son vat tu xay dung dinh oc vit ke bat sat son nuoc son sat', filters: ['Loại'] },
  { slug: 'gia-dung', name: 'Thiết bị điện gia dụng', short: 'Gia dụng', group: 'thiet-bi-dien', icon: 'pot', verified: false, synonyms: 'gia dung o cam keo dai bep dien am dun', filters: ['Loại'] },
  { slug: 'tuoi-tieu', name: 'Thiết bị tưới tiêu', short: 'Tưới vườn', group: 'may-bom-nuoc', icon: 'sprout', verified: false, synonyms: 'tuoi tieu tuoi vuon bec tuoi ong tuoi day tuoi nho giot ong mem', filters: ['Loại'] },
];

export const groups = {
  'thiet-bi-dien': { name: 'Thiết bị điện', title: 'Thiết bị điện dân dụng tại Gia Lai', icon: 'zap', intro: 'Dây điện, ổ cắm, công tắc, aptomat và phụ kiện điện cho nhà ở, cửa hàng và công trình nhỏ.' },
  'den-led': { name: 'Đèn LED', title: 'Đèn LED và chiếu sáng tại Pleiku', icon: 'bulb', intro: 'Bóng LED, đèn tuýp, đèn âm trần và đèn pha cho từng không gian trong nhà.' },
  'thiet-bi-nuoc': { name: 'Thiết bị nước', title: 'Thiết bị nước và phòng tắm tại Gia Lai', icon: 'droplets', intro: 'Vòi nước, sen tắm và phụ kiện cho bếp, phòng tắm và sân vườn.' },
  'ong-nuoc-va-phu-kien': { name: 'Ống nước & phụ kiện', title: 'Ống nước và phụ kiện tại Pleiku', icon: 'pipe', intro: 'Ống PVC, ống PPR, co nối, van và keo dán cho đường nước sinh hoạt.' },
  'may-bom-nuoc': { name: 'Máy bơm & tưới', title: 'Máy bơm nước và vật tư tưới tại Gia Lai', icon: 'waves', intro: 'Máy bơm đẩy cao, bơm tăng áp và vật tư tưới cho nhà vườn.' },
  'dung-cu-va-vat-tu': { name: 'Dụng cụ & vật tư', title: 'Dụng cụ đồ nghề, hàng sắt và sơn tại Hội Phú', icon: 'wrench', intro: 'Dụng cụ cầm tay, hàng sắt và sơn cho sửa chữa và xây dựng.' },
};

export const catBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
