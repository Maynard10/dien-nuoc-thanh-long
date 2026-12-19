
/** Giờ hiện tại theo múi giờ Việt Nam (UTC+7, không có giờ mùa hè). */
export function vnNow(d = new Date()) {
  const t = new Date(d.getTime() + 7 * 3600_000);
  return { day: t.getUTCDay(), minutes: t.getUTCHours() * 60 + t.getUTCMinutes() };
}
const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

export function openStatus(hours, d = new Date()) {
  const { day, minutes } = vnNow(d);
  const today = hours.find((h) => h.day === day);
  if (today && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    const left = toMin(today.close) - minutes;
    return { open: true, label: left <= 60 ? `Đang mở cửa · đóng lúc ${today.close}` : `Đang mở cửa · đến ${today.close}` };
  }
  if (today && minutes < toMin(today.open)) return { open: false, label: `Đã đóng cửa · mở lúc ${today.open}` };
  for (let i = 1; i <= 7; i++) {
    const next = hours.find((h) => h.day === (day + i) % 7);
    if (next) return { open: false, label: `Đã đóng cửa · mở lúc ${next.open}${i === 1 ? ' ngày mai' : ''}` };
  }
  return { open: false, label: 'Đã đóng cửa' };
}
