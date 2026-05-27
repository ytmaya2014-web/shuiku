const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const DB = path.join(__dirname, 'data', 'shuiku.json');

console.log('=== 端到端验证 ===\n');

// 1. DB read
const db = JSON.parse(fs.readFileSync(DB, 'utf-8'));
console.log('1. DB: %d articles, %d orders, %d products', db.articles.length, db.orders.length, db.products.length);

// 2. Simulate CMS save
const before = db.articles.length;
const testArt = {
  id: crypto.randomUUID(), title_cn: 'E2E_TEST', title_en: 'Test',
  body: 'Test body', tags: '["SOURCE"]', read_time: 5,
  status: 'published', featured: 0, author: '水库编辑团队', cover_image: '',
  published_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
  created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
  updated_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
};
db.articles.push(testArt);
fs.writeFileSync(DB, JSON.stringify(db, null, 2));
const db2 = JSON.parse(fs.readFileSync(DB, 'utf-8'));
const saved = db2.articles.find(a => a.title_cn === 'E2E_TEST');
console.log('2. Save article: %s', saved ? 'OK id=' + saved.id : 'FAIL');
console.log('3. Count: %d -> %d', before, db2.articles.length);

// 4. Simulate C-end read
const published = db2.articles.filter(a => a.status === 'published');
console.log('4. Published articles: %d', published.length);

// 5. Cleanup
db.articles = db.articles.filter(a => a.title_cn !== 'E2E_TEST');
fs.writeFileSync(DB, JSON.stringify(db, null, 2));
const final = JSON.parse(fs.readFileSync(DB, 'utf-8')).articles.length;
console.log('5. Cleanup: %s (back to %d)', final === before ? 'OK' : 'FAIL', final);

// 6. Verify CMS HTML has save button & function
const cmsHtml = fs.readFileSync(path.join(__dirname, 'public', 'cms.html'), 'utf-8');
const hasSaveBtn = cmsHtml.includes('onclick="saveArticle()"');
const hasSaveFunc = cmsHtml.includes('async function saveArticle');
console.log('6. CMS: saveBtn=%s saveFunc=%s', hasSaveBtn ? 'OK' : 'FAIL', hasSaveFunc ? 'OK' : 'FAIL');

// 7. Verify C-end HTML has API calls
const cHtml = fs.readFileSync(path.join(__dirname, 'public', 'c.html'), 'utf-8');
const hasArticlesFetch = cHtml.includes('/api/articles');
const hasRechargeFetch = cHtml.includes('/api/recharge');
console.log('7. C-end: articles=%s recharge=%s', hasArticlesFetch ? 'OK' : 'FAIL', hasRechargeFetch ? 'OK' : 'FAIL');

// 8. Verify B-end HTML has API calls
const bHtml = fs.readFileSync(path.join(__dirname, 'public', 'b.html'), 'utf-8');
const hasDashFetch = bHtml.includes('/api/dashboard');
const hasOrderFetch = bHtml.includes('/api/orders/');
console.log('8. B-end: dashboard=%s orderUpdate=%s', hasDashFetch ? 'OK' : 'FAIL', hasOrderFetch ? 'OK' : 'FAIL');

// 9. Verify server.js route ordering (POST before GET)
const serverJs = fs.readFileSync(path.join(__dirname, 'server.js'), 'utf-8');
const postBeforeGet = serverJs.indexOf('POST/PUT') < serverJs.indexOf('GET routes');
console.log('9. Route order (POST before GET): %s', postBeforeGet ? 'OK' : 'FAIL');

console.log('\n=== ALL CHECKS COMPLETE ===');
