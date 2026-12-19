// Nguồn đối chiếu: Google Business Profile (kgmid /g/11c1t541c4), kiểm tra ngày 2026-12-19.
// Chỉ sửa khi hồ sơ Google hoặc chủ cửa hàng cập nhật.
export const store = {
  name: 'Cửa Hàng Điện Nước Thành Long',
  shortName: 'Điện Nước Thành Long',
  street: '498A Nguyễn Viết Xuân',
  locality: 'Hội Phú',
  region: 'Gia Lai',
  postalCode: '600000',
  address: '498A Nguyễn Viết Xuân, Hội Phú, Gia Lai',
  phone: '0905065477',
  phoneDisplay: '0905 065 477',
  phoneIntl: '+84905065477',
  // Tọa độ do Google Maps trả về cho hồ sơ cửa hàng, không tự suy đoán.
  geo: { lat: 13.9598107, lng: 108.0061952 },
  plusCode: 'X254+WF Hội Phú, Gia Lai',
  // Giờ mở cửa theo Google: 07:00–21:00 tất cả các ngày. 0 = Chủ Nhật.
  hours: [0, 1, 2, 3, 4, 5, 6].map((d) => ({ day: d, open: '07:00', close: '21:00' })),
  hoursText: '07:00 – 21:00 hằng ngày',
  signboardTagline: 'Dụng cụ đồ nghề, hàng sắt, sơn, điện nước dân dụng',
  mapsCid: '4084004767379391317',
  googleRating: { value: 5.0, count: 2, checked: '12/2026' },
  // Chưa xác minh: để null thì giao diện tự ẩn nút tương ứng.
  zalo: null,
  facebook: null,
  email: null,
};

export const links = {
  maps: `https://www.google.com/maps?cid=${store.mapsCid}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${store.geo.lat},${store.geo.lng}`,
  embed: `https://maps.google.com/maps?q=${encodeURIComponent(store.name + ', ' + store.address)}&ll=${store.geo.lat},${store.geo.lng}&z=17&hl=vi&output=embed`,
  tel: `tel:${store.phone}`,
  sms: `sms:${store.phone}`,
};

export const site = {
  origin: 'https://maynard10.github.io',
  base: '/dien-nuoc-thanh-long',
};

// Analytics: chỉ bật khi điền ID thật. Để null = không tải script nào.
export const analytics = {
  ga4: null, // 'G-XXXXXXX'
  clarity: null,
  metaPixel: null,
  googleAds: null, // 'AW-XXXXXXX'
  searchConsoleVerification: null,
};
