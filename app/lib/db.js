const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'shuiku.json');

// Ensure data directory
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// ═══════════════ JSON Database ═══════════════
let db = {
  users: [],
  stations: [],
  editors: [],
  products: [],
  orders: [],
  orderItems: [],
  addresses: [],
  articles: [],
  articleProducts: [],
  audioClips: [],
  videos: [],
  contentTags: [],
  deliveryTracking: [],
  inventory: [],
  settlements: [],
  recharges: []
};

// Load from disk
if (fs.existsSync(DB_FILE)) {
  try {
    db = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  } catch(e) { console.log('DB file corrupted, starting fresh'); }
}

function save() {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
}

function uid() {
  return crypto.randomUUID();
}

// ═══════════════ Seed Data ═══════════════
function seedIfEmpty() {
  if (db.users.length > 0) return;
  console.log('🌱 写入初始数据...');

  // Content tags
  const tags = ['SOURCE','QUALITY','HEALTH','CULTURE','BODY','SEASON'];
  const tagCN = ['水源','水质','饮水健康','水与文化','身体与水','季节饮水'];
  tags.forEach((en,i) => db.contentTags.push({ id:uid(), name_en:en, name_cn:tagCN[i], status:'active' }));

  // C-end user
  const userId = uid();
  db.users.push({ id:userId, name:'陈先生', phone:'138****6789', balance:1280, created_at:now() });

  // Addresses
  db.addresses.push(
    { id:uid(), user_id:userId, tag:'家', name:'陈先生', phone:'138****6789', address:'山东省济南市历下区工业南路68号华润置地广场A座 1203室', is_default:true },
    { id:uid(), user_id:userId, tag:'公司', name:'陈总', phone:'0531-****-****', address:'山东省济南市高新区浪潮路1036号浪潮科技园 S01楼', is_default:false },
    { id:uid(), user_id:userId, tag:'父母家', name:'陈爸爸', phone:'139****4521', address:'山东省济南市槐荫区经五路324号省立医院家属院 5号楼2单元', is_default:false }
  );

  // B-end station
  const stationId = uid();
  db.stations.push({ id:stationId, name:'水库水业管理平台', phone:'400-021-9756', email:'help@shuiku.com', selected_tags:JSON.stringify(['SOURCE','QUALITY','HEALTH','BODY']), created_at:now() });

  // CMS editor (password: admin123)
  db.editors.push({ id:uid(), username:'admin', password_hash:simpleHash('admin123'), role:'admin' });

  // Products
  const prodData = [
    ['农夫山泉天然水','5L/桶',18,'长白山 · 莫涯泉','桶装水'],
    ['怡宝纯净水','4.5Lx4/箱',28,'广东万绿湖','箱装水'],
    ['崂山矿泉水','18.9L/桶',25,'青岛崂山 · 深层花岗岩裂隙水','桶装水'],
    ['恒大冰泉低钠水','5L/桶',18,'长白山 · 银龙泉','桶装水'],
    ['景田百岁山','15L/桶',22,'惠州罗浮山','桶装水'],
    ['农夫山泉天然水','550mlx24/箱',36,'长白山 · 莫涯泉','瓶装水']
  ];
  prodData.forEach(p => db.products.push({ id:uid(), name:p[0], spec:p[1], price:p[2], source:p[3], category:p[4], status:'active', created_at:now() }));

  // Inventory
  const pid = db.products.map(p => p.id);
  const invData = [
    [pid[0],'NF20241101',8,10,'农夫山泉济南经销','合格'],
    [pid[1],'YB20241105',34,15,'怡宝济南总代','合格'],
    [pid[2],'LS20241103',56,20,'崂山矿泉山东分公司','合格'],
    [pid[3],'HD20241028',5,10,'恒大冰泉山东代理','合格'],
    [pid[4],'JT20241020',42,15,'景田山东代理','合格'],
    [pid[5],'NF20241015',120,50,'农夫山泉济南经销','合格']
  ];
  invData.forEach(inv => db.inventory.push({ id:uid(), product_id:inv[0], batch_no:inv[1], quantity:inv[2], safety_stock:inv[3], supplier:inv[4], quality_status:inv[5], received_at:now() }));

  // Orders
  const orders = [
    ['#SK20260527042','delivering',360,'张师傅','鲁A·DK3829','15:30'],
    ['#SK20260527043','pending',420,'','','14:00-16:00'],
    ['#SK20260526018','done',1250,'王师傅','鲁A·CM7412',''],
    ['#SK20260525007','done',540,'李师傅','鲁A·FH3821','']
  ];
  orders.forEach(o => {
    db.orders.push({ id:o[0], user_id:userId, station_id:stationId, status:o[1], total_amount:o[2], driver_name:o[3], driver_plate:o[4], eta:o[5], created_at:now(), updated_at:now() });
    db.orderItems.push({ id:uid(), order_id:o[0], product_id:pid[0], quantity:Math.floor(o[2]/18), unit_price:18 });
  });

  // Delivery tracking
  db.deliveryTracking.push(
    { id:uid(), order_id:'#SK20260527042', step:'confirmed', description:'订单已确认', updated_at:now() },
    { id:uid(), order_id:'#SK20260527042', step:'picked_up', description:'配送员已取货', updated_at:now() },
    { id:uid(), order_id:'#SK20260527042', step:'delivering', description:'配送中 · 距您2.3km', updated_at:now() },
    { id:uid(), order_id:'#SK20260526018', step:'confirmed', description:'订单已确认', updated_at:now() },
    { id:uid(), order_id:'#SK20260526018', step:'delivered', description:'已签收', updated_at:now() },
    { id:uid(), order_id:'#SK20260525007', step:'confirmed', description:'订单已确认', updated_at:now() },
    { id:uid(), order_id:'#SK20260525007', step:'delivered', description:'已签收', updated_at:now() }
  );

  // Articles
  const arts = [
    ['每一滴水，都曾翻越群山','The journey of a single drop from cloud to glass','["SOURCE"]',6,1],
    ['长白山：一座火山如何成为亚洲水塔','The volcano that became Asia\'s water tower','["SOURCE"]',8,1],
    ['TDS 值越低越好吗？','Debunking the purity myth','["QUALITY"]',6,0],
    ['京都的水，东京的茶','How water shapes the taste of a city','["CULTURE"]',7,0],
    ['身体缺水时，大脑最先知道','The brain\'s quiet alarm before thirst sets in','["HEALTH"]',5,0],
    ['喝水的黄金时间表','A circadian rhythm for hydration','["BODY"]',4,0],
    ['矿泉水、纯净水、白开水：到底喝哪个？','A definitive guide to drinking water types','["QUALITY"]',6,0],
    ['中国五大名泉，你去过几个？','China\'s five legendary springs','["CULTURE"]',7,0]
  ];
  arts.forEach((a,i) => db.articles.push({
    id:uid(), title_cn:a[0], title_en:a[1], tags:a[2], read_time:a[3], featured:a[4],
    body:`${a[0]}的正文内容。这篇文章探讨了关于水的科学知识与文化背景。`,
    cover_image:'', author:'水库编辑团队',
    status: i===6?'draft':'published', published_at: i===6?null:now(),
    created_at:now(), updated_at:now()
  }));

  // Audio
  ['为什么高山泉水更甜','冰水真的对身体不好吗','TDS 值到底是什么','每天八杯水是伪科学吗','水的味道从哪里来'].forEach(title => {
    db.audioClips.push({ id:uid(), title, audio_url:'', duration:60, play_count:~~(Math.random()*500+300), completion_rate:~~(Math.random()*15+78), status:'published', published_at:now(), created_at:now() });
  });
  db.audioClips.push({ id:uid(), title:'矿泉水里有虫子吗', audio_url:'', duration:60, play_count:0, completion_rate:0, status:'draft', created_at:now() });

  // Settlements
  [['2026-01',21200],['2026-02',24510],['2026-03',28730],['2026-04',32150],['2026-05',38420]].forEach(([m,amt]) => {
    db.settlements.push({ id:uid(), station_id:stationId, month:m, total_orders:~~(amt/134), total_amount:amt, platform_fee:~~(amt*0.05), settled_amount:amt-~~(amt*0.05), status:'done', created_at:now() });
  });

  save();
  console.log('✅ 初始数据写入完成');
}

function now() {
  return new Date().toISOString().replace('T',' ').substring(0,19);
}

function simpleHash(str) {
  return crypto.createHash('sha256').update(str + 'shuiku-salt').digest('hex');
}

// ═══════════════ Initialize ═══════════════
console.log('🔧 初始化数据库...');
seedIfEmpty();
console.log('✅ 数据库就绪');

// ═══════════════ Query Helpers ═══════════════
const dbh = {
  // Users
  getUser: (id) => db.users.find(u => u.id === id),
  getUserByPhone: (phone) => db.users.find(u => u.phone === phone),
  updateBalance: (userId, amount) => {
    const u = db.users.find(u => u.id === userId);
    if (u) { u.balance += amount; u.updated_at = now(); save(); }
    return u?.balance;
  },

  // Products
  getAllProducts: (category) => {
    let list = db.products.filter(p => p.status === 'active');
    if (category && category !== '全部') list = list.filter(p => p.category === category);
    return list;
  },
  getProduct: (id) => db.products.find(p => p.id === id),

  // Orders
  getUserOrders: (userId, status) => {
    let list = db.orders.filter(o => o.user_id === userId);
    if (status && status !== '全部') list = list.filter(o => o.status === status);
    list.sort((a,b) => b.created_at?.localeCompare(a.created_at||''));
    return list.map(o => ({ ...o, user_name: db.users.find(u=>u.id===o.user_id)?.name, tracking: db.deliveryTracking.filter(t=>t.order_id===o.id).sort((a,b)=>a.updated_at?.localeCompare(b.updated_at||'')) }));
  },
  getAllOrders: (status) => {
    let list = [...db.orders];
    if (status && status !== '全部状态') list = list.filter(o => o.status === status);
    list.sort((a,b) => b.created_at?.localeCompare(a.created_at||''));
    return list.slice(0,50).map(o => ({ ...o, user_name: db.users.find(u=>u.id===o.user_id)?.name, tracking: db.deliveryTracking.filter(t=>t.order_id===o.id) }));
  },
  getOrderDetail: (id) => {
    const order = db.orders.find(o => o.id === id);
    if (!order) return null;
    const items = db.orderItems.filter(i => i.order_id === id).map(i => ({ ...i, product_name: db.products.find(p=>p.id===i.product_id)?.name, spec: db.products.find(p=>p.id===i.product_id)?.spec, source: db.products.find(p=>p.id===i.product_id)?.source }));
    const tracking = db.deliveryTracking.filter(t => t.order_id === id).sort((a,b) => a.updated_at?.localeCompare(b.updated_at||''));
    return { ...order, user_name: db.users.find(u=>u.id===order.user_id)?.name, items, tracking };
  },

  // Addresses
  getUserAddresses: (userId) => db.addresses.filter(a => a.user_id === userId).sort((a,b) => (b.is_default?1:0)-(a.is_default?1:0)),

  // Articles
  getArticles: (tag, status) => {
    let list = [...db.articles];
    if (tag && tag !== '推荐') list = list.filter(a => a.tags && a.tags.includes(`"${tag}"`));
    if (status) list = list.filter(a => a.status === status);
    list.sort((a,b) => (b.featured||0)-(a.featured||0) || (b.published_at||'').localeCompare(a.published_at||''));
    return list;
  },
  getPublishedArticles: (tag) => dbh.getArticles(tag, 'published'),
  getArticle: (id) => db.articles.find(a => a.id === id),
  createArticle: (data) => {
    const a = { id:uid(), title_cn:data.titleCn, title_en:data.titleEn||'', body:data.body||'', cover_image:data.coverImage||'', tags:JSON.stringify(data.tags||[]), author:data.author||'水库编辑团队', read_time:data.readTime||5, status:data.status||'draft', featured:data.featured||0, published_at:data.status==='published'?now():null, created_at:now(), updated_at:now() };
    db.articles.push(a); save();
    return a.id;
  },
  updateArticle: (id, data) => {
    const a = db.articles.find(a => a.id === id);
    if (!a) return;
    Object.entries(data).forEach(([k,v]) => {
      const col = k.replace(/([A-Z])/g,'_$1').toLowerCase();
      if (col === 'tags' && Array.isArray(v)) a[col] = JSON.stringify(v);
      else a[col] = v;
    });
    a.updated_at = now(); save();
  },

  // Inventory
  getInventory: () => {
    return db.inventory.map(i => ({ ...i, product_name: db.products.find(p=>p.id===i.product_id)?.name, spec: db.products.find(p=>p.id===i.product_id)?.spec })).sort((a,b) => a.quantity - b.quantity);
  },

  // Customers
  getCustomers: () => {
    return db.users.map(u => {
      const orders = db.orders.filter(o => o.user_id === u.id);
      return { ...u, total_orders: orders.length, total_spent: orders.reduce((s,o)=>s+o.total_amount,0), last_order: orders.length?orders.sort((a,b)=>b.created_at?.localeCompare(a.created_at||''))[0].created_at:null };
    });
  },

  // Delivery
  getActiveDeliveries: () => db.orders.filter(o => o.status==='delivering' || o.status==='pending'),

  // Settlement
  getSettlements: (stationId) => db.settlements.filter(s => s.station_id === stationId).sort((a,b) => b.month.localeCompare(a.month)),

  // Stations
  getStation: (id) => db.stations.find(s => s.id === id),
  getFirstStation: () => db.stations[0],
  updateStationTags: (id, tags) => {
    const s = db.stations.find(s => s.id === id);
    if (s) { s.selected_tags = JSON.stringify(tags); save(); }
  },

  // Recharge
  recharge: (userId, amount) => {
    db.recharges.push({ id:uid(), user_id:userId, amount, method:'wechat', created_at:now() });
    const bal = dbh.updateBalance(userId, amount);
    save();
    return bal;
  },

  // Auth
  verifyEditor: (username, password) => {
    const e = db.editors.find(e => e.username === username);
    if (!e) return null;
    if (simpleHash(password) !== e.password_hash) return null;
    return { id:e.id, username:e.username, role:e.role };
  },

  // Dashboard
  getDashboardStats: () => {
    const today = new Date().toISOString().substring(0,10);
    const todayOrders = db.orders.filter(o => o.created_at && o.created_at.startsWith(today));
    const delivering = db.orders.filter(o => o.status === 'delivering');
    const alerts = db.inventory.filter(i => i.quantity < i.safety_stock).length;
    return { todayOrders: todayOrders.length, todayRevenue: todayOrders.reduce((s,o)=>s+o.total_amount,0), delivering: delivering.length, alerts };
  }
};

module.exports = { db: dbh, _raw: db, save };
