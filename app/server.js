const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'shuiku.json');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// ═══════════════ JSON Database ═══════════════
let db = { users:[], stations:[], editors:[], products:[], orders:[], orderItems:[], addresses:[], articles:[], deliveryTracking:[], inventory:[], settlements:[], recharges:[], contentTags:[] };
if (fs.existsSync(DB_FILE)) { try { db = JSON.parse(fs.readFileSync(DB_FILE,'utf-8')); } catch(e) {} }

function save() { fs.writeFileSync(DB_FILE, JSON.stringify(db,null,2), 'utf-8'); }
function uid() { return crypto.randomUUID(); }
function now() { return new Date().toISOString().replace('T',' ').substring(0,19); }
function hash(s) { return crypto.createHash('sha256').update(s+'shuiku').digest('hex'); }

// ═══════════════ Seed ═══════════════
if (db.users.length === 0) {
  console.log('🌱 写入初始数据...');
  const userId = uid();
  const stationId = uid();

  // Users & addresses
  db.users.push({ id:userId, name:'陈先生', phone:'138****6789', balance:1280, created_at:now() });
  db.addresses.push(
    { id:uid(), user_id:userId, tag:'家', name:'陈先生', phone:'138****6789', address:'济南市历下区工业南路68号华润置地广场A座', is_default:true },
    { id:uid(), user_id:userId, tag:'公司', name:'陈总', phone:'0531-8888-8888', address:'济南市高新区浪潮路1036号浪潮科技园', is_default:false },
    { id:uid(), user_id:userId, tag:'父母家', name:'陈爸爸', phone:'139****4521', address:'济南市槐荫区经五路324号省立医院家属院', is_default:false }
  );

  // Station
  db.stations.push({ id:stationId, name:'水库水业管理平台', phone:'400-021-9756', selected_tags:'["SOURCE","QUALITY","HEALTH","BODY"]', created_at:now() });

  // Editor
  db.editors.push({ id:uid(), username:'admin', password_hash:hash('admin123'), role:'admin' });

  // Products
  const prods = [
    ['农夫山泉天然水','5L/桶',18,'长白山 · 莫涯泉','桶装水'],
    ['怡宝纯净水','4.5L×4/箱',28,'广东万绿湖','箱装水'],
    ['崂山矿泉水','18.9L/桶',25,'青岛崂山 · 深层花岗岩裂隙水','桶装水'],
    ['恒大冰泉低钠水','5L/桶',18,'长白山 · 银龙泉','桶装水'],
    ['景田百岁山','15L/桶',22,'惠州罗浮山','桶装水'],
    ['农夫山泉天然水','550ml×24/箱',36,'长白山 · 莫涯泉','瓶装水']
  ];
  prods.forEach(p => db.products.push({ id:uid(), name:p[0], spec:p[1], price:p[2], source:p[3], category:p[4], status:'active', created_at:now() }));
  const pids = db.products.map(p => p.id);

  // Inventory
  [[pids[0],'NF20241101',8,10,'农夫山泉济南经销','合格'],[pids[1],'YB20241105',34,15,'怡宝济南总代','合格'],[pids[2],'LS20241103',56,20,'崂山矿泉山东分公司','合格'],[pids[3],'HD20241028',5,10,'恒大冰泉山东代理','合格'],[pids[4],'JT20241020',42,15,'景田山东代理','合格'],[pids[5],'NF20241015',120,50,'农夫山泉济南经销','合格']]
    .forEach(i => db.inventory.push({ id:uid(), product_id:i[0], batch_no:i[1], quantity:i[2], safety_stock:i[3], supplier:i[4], quality_status:i[5], received_at:now() }));

  // Orders
  [['#SK20260527042','delivering',360,'张师傅','鲁A·DK3829','15:30'],['#SK20260527043','pending',420,'','',''],['#SK20260526018','done',1250,'王师傅','鲁A·CM7412',''],['#SK20260525007','done',540,'李师傅','鲁A·FH3821','']]
    .forEach(o => { db.orders.push({ id:o[0], user_id:userId, station_id:stationId, status:o[1], total_amount:o[2], driver_name:o[3], driver_plate:o[4], eta:o[5], created_at:now(), updated_at:now() }); db.orderItems.push({ id:uid(), order_id:o[0], product_id:pids[0], quantity:Math.floor(o[2]/18), unit_price:18 }); });

  // Delivery tracking
  [{ o:'#SK20260527042', s:'confirmed', d:'订单已确认' },{ o:'#SK20260527042', s:'picked_up', d:'配送员已取货' },{ o:'#SK20260527042', s:'delivering', d:'配送中' },{ o:'#SK20260526018', s:'confirmed', d:'订单已确认' },{ o:'#SK20260526018', s:'delivered', d:'已签收' },{ o:'#SK20260525007', s:'confirmed', d:'订单已确认' },{ o:'#SK20260525007', s:'delivered', d:'已签收' }]
    .forEach(t => db.deliveryTracking.push({ id:uid(), order_id:t.o, step:t.s, description:t.d, updated_at:now() }));

  // Articles
  [['每一滴水，都曾翻越群山','The journey of a single drop from cloud to glass','["SOURCE"]',6,1],['长白山：一座火山如何成为亚洲水塔','The volcano that became Asia\'s water tower','["SOURCE"]',8,1],['TDS 值越低越好吗？','Debunking the purity myth','["QUALITY"]',6,0],['京都的水，东京的茶','How water shapes the taste of a city','["CULTURE"]',7,0],['身体缺水时，大脑最先知道','The brain\'s quiet alarm','["HEALTH"]',5,0],['喝水的黄金时间表','A circadian rhythm for hydration','["BODY"]',4,0],['矿泉水、纯净水、白开水','A definitive guide','["QUALITY"]',6,0],['中国五大名泉，你去过几个？','China\'s five legendary springs','["CULTURE"]',7,0]]
    .forEach((a,i) => db.articles.push({ id:uid(), title_cn:a[0], title_en:a[1], tags:a[2], read_time:a[3], featured:a[4], body:'正文内容。关于水的科学与文化。', status:i===6?'draft':'published', published_at:i===6?null:now(), author:'水库编辑团队', cover_image:'', created_at:now(), updated_at:now() }));

  // Settlements
  [['2026-01',21200],['2026-02',24510],['2026-03',28730],['2026-04',32150],['2026-05',38420]].forEach(([m,amt]) => db.settlements.push({ id:uid(), station_id:stationId, month:m, total_orders:~~(amt/134), total_amount:amt, platform_fee:~~(amt*0.05), settled_amount:amt-~~(amt*0.05), status:'done' }));

  save();
  console.log('✅ 初始数据写入完成');
}

// ═══════════════ API Routes ═══════════════
function apiRoutes(url, body, res) {
  const json = (data, code=200) => { res.writeHead(code,{'Content-Type':'application/json;charset=utf-8'}); res.end(JSON.stringify(data)); };
  const userId = db.users[0]?.id;
  const stationId = db.stations[0]?.id;

  try {
    // ═══════ POST/PUT routes (MUST come before GET for same URLs) ═══════
    if (url === '/api/auth/login' && body) {
      const { username, password } = body;
      const e = db.editors.find(e=>e.username===username);
      if (!e || hash(password)!==e.password_hash) return json({ error:'账号或密码错误' },401);
      return json({ editor:{ id:e.id, username:e.username, role:e.role } });
    }
    if (url === '/api/articles' && body) {
      const a = { id:uid(), title_cn:body.titleCn, title_en:body.titleEn||'', body:body.body||'', tags:JSON.stringify(body.tags||[]), read_time:body.readTime||5, status:body.status||'draft', featured:0, author:'水库编辑团队', cover_image:'', published_at:body.status==='published'?now():null, created_at:now(), updated_at:now() };
      db.articles.push(a); save();
      return json({ id:a.id });
    }
    if (url === '/api/recharge') {
      const amount = (body&&body.amount) || 0;
      if (amount > 0) {
        db.users[0].balance = (db.users[0].balance||0) + amount;
        db.recharges.push({ id:uid(), user_id:db.users[0].id, amount, created_at:now() });
        save();
      }
      return json({ balance: db.users[0].balance });
    }
    // Upload image
    if (url === '/api/upload' && body && body.image) {
      const matches = body.image.match(/^data:image\/([\w]+);base64,(.+)$/);
      if (!matches) return json({ error:'Invalid image format' }, 400);
      const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
      const filename = 'cover_' + Date.now() + '.' + ext;
      const uploadDir = path.join(__dirname, 'public', 'uploads');
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
      fs.writeFileSync(path.join(uploadDir, filename), Buffer.from(matches[2], 'base64'));
      return json({ url: '/uploads/' + filename });
    }
    if (url === '/api/orders' && body && body.productId) {
      const product = db.products.find(p=>p.id===body.productId);
      if (!product) return json({error:'商品不存在'},400);
      const qty = body.quantity||1;
      const total = product.price * qty;
      const orderId = '#SK'+Date.now().toString().substring(5)+Math.floor(Math.random()*100).toString().padStart(2,'0');
      const order = { id:orderId, user_id:db.users[0].id, station_id:db.stations[0]?.id, status:'pending', total_amount:total, driver_name:'', driver_plate:'', eta:'', created_at:now(), updated_at:now() };
      db.orders.push(order);
      db.orderItems.push({ id:uid(), order_id:orderId, product_id:product.id, quantity:qty, unit_price:product.price });
      db.deliveryTracking.push({ id:uid(), order_id:orderId, step:'confirmed', description:'订单已确认', updated_at:now() });
      save();
      return json({ order });
    }
    // Update order status
    if (url.startsWith('/api/orders/') && body && body.status) {
      const oid = url.split('?')[0].split('/').pop();
      const order = db.orders.find(o=>o.id===oid);
      if (!order) return json({error:'订单不存在'},404);
      order.status = body.status;
      order.driver_name = body.driverName||order.driver_name;
      order.driver_plate = body.driverPlate||order.driver_plate;
      order.eta = body.eta||order.eta;
      order.updated_at = now();
      db.deliveryTracking.push({ id:uid(), order_id:oid, step:body.status, description:body.description||('订单状态更新为'+body.status), updated_at:now() });
      save();
      return json({ ok:true });
    }
    // Update article
    if (url.startsWith('/api/articles/') && body && Object.keys(body).length > 0) {
      const aid = url.split('?')[0].split('/').pop();
      const a = db.articles.find(a=>a.id===aid);
      if (a) { Object.entries(body).forEach(([k,v])=>{ const col=k.replace(/([A-Z])/g,'_$1').toLowerCase(); if(col==='tags'&&Array.isArray(v))a[col]=JSON.stringify(v);else a[col]=v; }); a.updated_at=now(); save(); }
      return json({ ok:true });
    }

    // ═══════ GET routes ═══════
    const baseUrl = url.split('?')[0];
    const queryUrl = 'http://localhost'+url;

    if (baseUrl === '/api/products') return json({ products: db.products.filter(p=>p.status==='active') });
    if (baseUrl === '/api/dashboard') {
      const today = new Date().toISOString().substring(0,10);
      const to = db.orders.filter(o=>o.created_at&&o.created_at.startsWith(today));
      return json({ stats: { todayOrders:to.length, todayRevenue:to.reduce((s,o)=>s+o.total_amount,0), delivering:db.orders.filter(o=>o.status==='delivering').length, alerts:db.inventory.filter(i=>i.quantity<i.safety_stock).length }});
    }
    if (baseUrl === '/api/orders') {
      const u = new URL(queryUrl); const s = u.searchParams.get('status');
      let list = db.orders.map(o => ({...o, user_name:db.users.find(u=>u.id===o.user_id)?.name, tracking:db.deliveryTracking.filter(t=>t.order_id===o.id)}));
      if (s) list = list.filter(o => o.status === s);
      return json({ orders: list });
    }
    if (baseUrl.startsWith('/api/orders/')) {
      const id = baseUrl.split('/').pop();
      const o = db.orders.find(o=>o.id===id);
      if (!o) return json({error:'Not found'},404);
      return json({ ...o, user_name:db.users.find(u=>u.id===o.user_id)?.name, items:db.orderItems.filter(i=>i.order_id===id).map(i=>({...i,product_name:db.products.find(p=>p.id===i.product_id)?.name})), tracking:db.deliveryTracking.filter(t=>t.order_id===id) });
    }
    if (baseUrl === '/api/inventory') return json({ inventory: db.inventory.map(i=>({...i, product_name:db.products.find(p=>p.id===i.product_id)?.name, spec:db.products.find(p=>p.id===i.product_id)?.spec})).sort((a,b)=>a.quantity-b.quantity) });
    if (baseUrl === '/api/customers') return json({ customers: db.users.map(u=>{const os=db.orders.filter(o=>o.user_id===u.id);return{...u,total_orders:os.length,total_spent:os.reduce((s,o)=>s+o.total_amount,0),last_order:os.length?os.sort((a,b)=>b.created_at?.localeCompare(a.created_at||''))[0].created_at:null}}) });
    if (baseUrl === '/api/addresses') return json({ addresses: db.addresses.filter(a=>a.user_id===userId) });
    if (baseUrl === '/api/settlement') return json({ settlements: db.settlements.filter(s=>s.station_id===stationId).sort((a,b)=>b.month.localeCompare(a.month)) });

    // Articles (GET)
    if (baseUrl === '/api/articles') {
      const u = new URL(queryUrl); const tag = u.searchParams.get('tag'); const status = u.searchParams.get('status');
      let list = [...db.articles];
      if (status === 'all') { /* show all */ }
      else if (tag && tag !== '推荐') list = list.filter(a=>a.status==='published'&&a.tags&&a.tags.includes(tag));
      else list = list.filter(a=>a.status==='published');
      return json({ articles: list.sort((a,b)=>(b.featured||0)-(a.featured||0)) });
    }
    if (baseUrl.startsWith('/api/articles/')) {
      const aid = baseUrl.split('/').pop();
      return json({ article: db.articles.find(a=>a.id===aid) || null });
    }

    json({ error:'Not found' }, 404);
  } catch(e) {
    json({ error:e.message }, 500);
  }
}

// ═══════════════ HTML Pages ═══════════════
function servePage(res, page) {
  res.writeHead(200, {'Content-Type':'text/html;charset=utf-8'});
  res.end(page);
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;
  cookieHeader.split(';').forEach(c => {
    const [key, ...rest] = c.trim().split('=');
    if (key) cookies[key] = rest.join('=');
  });
  return cookies;
}

function isAuthenticated(req) {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies.shuiku_token;
  if (!token) return false;
  // Verify token matches an editor
  return db.editors.some(e => e.id === token);
}

// ═══════════════ Server ═══════════════
const server = http.createServer((req, res) => {
  // CORS
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(200); res.end(); return; }

  const url = req.url.split('?')[0];

  // API routes
  if (url.startsWith('/api/')) {
    let bodyRaw = '';
    req.on('data', c => bodyRaw += c);
    req.on('end', () => {
      let body = null;
      try { body = JSON.parse(bodyRaw); } catch(e) {}
      apiRoutes(req.url, body, res);
    });
    return;
  }

  // Serve HTML pages from public/
  let filePath = url === '/' ? '/index.html' : url;
  if (!filePath.includes('.')) filePath += '.html';
  const fullPath = path.join(__dirname, 'public', filePath);

  // CMS auth check
  if ((url === '/cms' || url === '/cms.html' || url.startsWith('/cms/')) && !isAuthenticated(req)) {
    res.writeHead(302, {'Location':'/login'});
    res.end();
    return;
  }

  if (fs.existsSync(fullPath)) {
    const ext = path.extname(fullPath);
    const mime = { '.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon' };
    res.writeHead(200, {'Content-Type': mime[ext]||'text/plain;charset=utf-8'});
    res.end(fs.readFileSync(fullPath));
  } else {
    res.writeHead(302, {'Location':'/'});
    res.end();
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('  ═══════════════════════════════════');
  console.log('  💧 水库 已启动');
  console.log(`  📱 C端：http://localhost:${PORT}/c`);
  console.log(`  🏢 B端：http://localhost:${PORT}/b`);
  console.log(`  ✏️ CMS：http://localhost:${PORT}/cms`);
  console.log('  🔑 CMS账号：admin / admin123');
  console.log('  ⚠️  Ctrl+C 停止');
  console.log('  ═══════════════════════════════════');
  console.log('');
});
