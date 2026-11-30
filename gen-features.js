/**
 * 系统应用功能清单生成器
 * 数据：app-features-data.js（按「产品 × 机型」手填，发布会/系统更新只是来源）
 * 机型配图：从 reports/*.html 抽首图
 * 用法：node gen-features.js  → 产出 app-features.html
 */
const fs = require('fs');
const path = require('path');
const { PHONES, BRAND, PRODUCTS, FEATURES } = require('./app-features-data');

const ROOT = __dirname;
const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/&amp;/g, '&').trim();
const pick = (c, re) => { const m = c.match(re); return m ? strip(m[1]) : ''; };

const reportImg = {};
PHONES.forEach(p => {
  const f = path.join(ROOT, 'reports', p.id + '.html');
  if (!fs.existsSync(f)) return;
  const html = fs.readFileSync(f, 'utf8');
  const imgM = html.match(/<img[^>]+src="(?:\.\.\/)?(images\/[^"]+)"/);
  if (imgM) reportImg[p.id] = imgM[1];
});

const productOf = id => PRODUCTS.find(p => p.id === id) || { id, name: id, color: '#64748b' };

const ROWS = FEATURES.map((f, i) => {
  const phones = f.phones
    ? PHONES.filter(p => f.phones.includes(p.id))
    : PHONES.filter(p => (f.brands || []).includes(p.brand));
  const brandId = (f.brands && f.brands[0]) || (phones[0] && phones[0].brand) || 'apple';
  const prod = productOf(f.product);
  return {
    id: 'f' + i,
    name: f.name,
    product: f.product,
    productName: prod.name,
    productColor: prod.color,
    desc: f.desc,
    note: f.note,
    source: f.source || { kind: 'update', label: '', href: '' },
    ext: (f.source && f.source.url) || '',
    brand: brandId,
    brands: [...new Set(phones.map(p => p.brand))],
    phoneIds: phones.map(p => p.id),
    img: 'images/apps/' + (f.product === 'assistant' ? 'assistant' : f.product) + '.svg'
  };
});

const brandOrder = ['apple', 'huawei', 'xiaomi', 'redmi', 'honor', 'oppo', 'vivo', 'iqoo', 'samsung', 'google']
  .filter(id => PHONES.some(p => p.brand === id));

const DATA = JSON.stringify({
  phones: PHONES.map(p => ({ ...p, img: reportImg[p.id] || '' })),
  brand: BRAND,
  brandOrder,
  products: PRODUCTS,
  rows: ROWS
});


const pagePath = path.join(ROOT, 'app-features.html');
let page = fs.readFileSync(pagePath, 'utf8');
const start = page.indexOf('const DATA = ');
const end = page.indexOf('\nconst { phones:', start);
if (start < 0 || end < 0) {
  throw new Error('app-features.html 缺少 const DATA 块，生成器只替换数据，不重写版式');
}
const date = new Date().toISOString().slice(0, 10);
page = page.slice(0, start) + 'const DATA = ' + DATA + ';' + page.slice(end);
page = page.replace(/生成日期 \d{4}-\d{2}-\d{2}/, '生成日期 ' + date);
fs.writeFileSync(pagePath, page, 'utf8');


const byProd = {};
ROWS.forEach(r => { byProd[r.productName] = (byProd[r.productName] || 0) + 1; });
console.log(`✓ app-features.html  · ${ROWS.length} 条功能 · ${PHONES.length} 台手机`);
console.log('  产品分布：', Object.entries(byProd).map(([k, v]) => `${k} ${v}`).join(' · '));
const missing = ROWS.filter(r => !r.phoneIds.length);
if (missing.length) console.warn('  ⚠ 未挂上任何机型：', missing.map(r => r.name).join('、'));
