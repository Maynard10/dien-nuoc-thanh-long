// Sinh src/lib/icons.gen.js chỉ chứa các icon Lucide được dùng (ISC license).
import { writeFileSync } from 'node:fs';
import * as L from 'lucide-static';
const map = {
  'arrow-right': 'ArrowRight', 'badge-percent': 'BadgePercent', 'book-open': 'BookOpen', boxes: 'Boxes', cable: 'Cable',
  calculator: 'Calculator', check: 'Check', 'chevron-down': 'ChevronDown', 'chevron-left': 'ChevronLeft', 'chevron-right': 'ChevronRight',
  alert: 'CircleAlert', clipboard: 'ClipboardList', clock: 'Clock', copy: 'Copy', download: 'Download', droplets: 'Droplets',
  external: 'ExternalLink', eye: 'Eye', fan: 'Fan', file: 'FileText', filter: 'Filter', compare: 'GitCompare', hammer: 'Hammer',
  'hard-hat': 'HardHat', heart: 'Heart', history: 'History', home: 'House', info: 'Info', grid: 'LayoutGrid', bulb: 'Lightbulb',
  list: 'ListChecks', pin: 'MapPin', menu: 'Menu', sms: 'MessageSquare', minus: 'Minus', nav: 'Navigation', package: 'Package',
  paint: 'PaintRoller', phone: 'Phone', plug: 'Plug', plus: 'Plus', power: 'Power', printer: 'Printer', ruler: 'Ruler', save: 'Save',
  search: 'Search', settings: 'Settings', share: 'Share2', shield: 'ShieldCheck', cart: 'ShoppingCart', shower: 'ShowerHead',
  sliders: 'SlidersHorizontal', pipe: 'Spline', sprout: 'Sprout', star: 'Star', store: 'Store', tag: 'Tag', trash: 'Trash2',
  warn: 'TriangleAlert', truck: 'Truck', upload: 'Upload', waves: 'Waves', wrench: 'Wrench', x: 'X', zap: 'Zap', zoom: 'ZoomIn',
  pot: 'CookingPot', image: 'Image', percent: 'Percent', users: 'Users', 'message-circle': 'MessageCircle', lamp: 'LampCeiling', 'refresh-cw': 'RefreshCw',
};
const out = {};
for (const [k, v] of Object.entries(map)) {
  if (!L[v]) throw new Error('Thiếu icon ' + v);
  out[k] = L[v].replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/ class="[^"]*"/, '').replace(/ width="24" height="24"/, '').replace(/> </g, '><').trim();
}
writeFileSync(new URL('../src/lib/icons.gen.js', import.meta.url), '// Sinh tự động bởi scripts/gen-icons.js (Lucide, ISC).\nexport default ' + JSON.stringify(out) + ';\n');
console.log('gen-icons:', Object.keys(out).length);
