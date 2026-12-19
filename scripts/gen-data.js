// Sinh module JS từ products.json để dùng chung cho Node (build/test) và trình duyệt.
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const list = JSON.parse(readFileSync(new URL('src/data/products.json', root), 'utf8'));
writeFileSync(new URL('src/data/products.gen.js', root), '// File sinh tự động từ products.json. Không sửa tay.\nexport default ' + JSON.stringify(list) + ';\n');
const promos = JSON.parse(readFileSync(new URL('src/data/promotions.json', root), 'utf8'));
writeFileSync(new URL('src/data/promotions.gen.js', root), '// File sinh tự động từ promotions.json. Không sửa tay.\nexport default ' + JSON.stringify(promos) + ';\n');
console.log(`gen-data: ${list.length} sản phẩm, ${promos.length} khuyến mãi`);
