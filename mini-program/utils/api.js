const app = getApp();

// 初始数据（API 不通时使用）
const FALLBACK = {
  articles: [
    { id:'1', title_cn:'每一滴水，都曾翻越群山', title_en:'The journey of a single drop from cloud to glass', tags:'["SOURCE"]', read_time:6, featured:1, body:'水是地球上最常见的物质之一，但每一滴水的旅程，都足以写成一部史诗。从云层凝结，到落在高山之巅；从渗透岩层，到汇入地下暗河；从被人取用，到最终回归大海——这段旅程可能长达数千年。', author:'水库编辑团队', published_at:'2026-05-27' },
    { id:'2', title_cn:'长白山：一座火山如何成为亚洲水塔', title_en:'The volcano that became Asia\'s water tower', tags:'["SOURCE"]', read_time:8, featured:0, body:'长白山是一座活火山。但鲜为人知的是，这座火山的玄武岩层构成了亚洲最优质的水源涵养区。', author:'水库编辑团队', published_at:'2026-05-26' },
    { id:'3', title_cn:'TDS 值越低越好吗？', title_en:'Debunking the purity myth', tags:'["QUALITY"]', read_time:6, featured:0, body:'TDS 代表水中的溶解性固体总量。很多人认为 TDS 越低水越好，但事实并非如此。', author:'水库编辑团队', published_at:'2026-05-25' },
    { id:'4', title_cn:'京都的水，东京的茶', title_en:'How water shapes the taste of a city', tags:'["CULTURE"]', read_time:7, featured:0, body:'日本茶道中"一水二炭三茶器"的说法，把水排在第一位。', author:'水库编辑团队', published_at:'2026-05-24' },
    { id:'5', title_cn:'身体缺水时，大脑最先知道', title_en:'The brain\'s quiet alarm before thirst sets in', tags:'["HEALTH"]', read_time:5, featured:0, body:'在感到口渴之前，你的大脑已经在发出警告信号了。', author:'水库编辑团队', published_at:'2026-05-23' },
    { id:'6', title_cn:'喝水的黄金时间表', title_en:'A circadian rhythm for hydration', tags:'["BODY"]', read_time:4, featured:0, body:'早起第一杯、餐前半小时、睡前两小时——这份时间表不是玄学，是生理学。', author:'水库编辑团队', published_at:'2026-05-22' },
    { id:'7', title_cn:'冰川融水：地球上最古老的水', title_en:'Water older than human civilization', tags:'["SOURCE"]', read_time:9, featured:0, body:'在极地冰川深处，封存着数十万年前的水分子。', author:'水库编辑团队', published_at:'2026-05-21' },
    { id:'8', title_cn:'矿泉水、纯净水、白开水：到底喝哪个？', title_en:'A definitive guide to drinking water types', tags:'["QUALITY"]', read_time:6, featured:0, body:'三种水的本质区别不在于价格，而在于它们在你体内的旅程。', author:'水库编辑团队', published_at:'2026-05-20' }
  ],
  products: [
    { id:'p1', name:'农夫山泉天然水', spec:'5L/桶', price:18, source:'长白山 · 莫涯泉', category:'桶装水' },
    { id:'p2', name:'怡宝纯净水', spec:'4.5L×4/箱', price:28, source:'广东万绿湖', category:'箱装水' },
    { id:'p3', name:'崂山矿泉水', spec:'18.9L/桶', price:25, source:'青岛崂山 · 深层花岗岩裂隙水', category:'桶装水' },
    { id:'p4', name:'恒大冰泉低钠水', spec:'5L/桶', price:18, source:'长白山 · 银龙泉', category:'桶装水' },
    { id:'p5', name:'景田百岁山', spec:'15L/桶', price:22, source:'惠州罗浮山', category:'桶装水' },
    { id:'p6', name:'农夫山泉天然水', spec:'550ml×24/箱', price:36, source:'长白山 · 莫涯泉', category:'瓶装水' }
  ],
  orders: [
    { id:'#SK20260527042', status:'delivering', total_amount:360, driver_name:'张师傅', driver_plate:'鲁A·DK3829', eta:'15:30', user_name:'华润置地', created_at:'2026-05-27 09:15' },
    { id:'#SK20260527043', status:'pending', total_amount:420, driver_name:'', driver_plate:'', eta:'', user_name:'复旦复华科技', created_at:'2026-05-27 09:32' },
    { id:'#SK20260526018', status:'done', total_amount:1250, driver_name:'', driver_plate:'', eta:'', user_name:'山东大学食堂', created_at:'2026-05-26 10:05' },
    { id:'#SK20260525007', status:'done', total_amount:540, driver_name:'', driver_plate:'', eta:'', user_name:'历下区政府', created_at:'2026-05-25 09:48' }
  ],
  addresses: [
    { id:'a1', tag:'家', name:'陈先生', phone:'138****6789', address:'济南市历下区工业南路68号华润置地广场A座 1203室' },
    { id:'a2', tag:'公司', name:'陈总', phone:'0531-8888-8888', address:'济南市高新区浪潮路1036号浪潮科技园 S01楼' },
    { id:'a3', tag:'父母家', name:'陈爸爸', phone:'139****4521', address:'济南市槐荫区经五路324号省立医院家属院 5号楼2单元' }
  ]
};

function request(path, data) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: app.globalData.apiBase + path,
      method: data ? 'POST' : 'GET',
      data: data || {},
      header: { 'Content-Type': 'application/json' },
      success(res) {
        if (res.statusCode === 200) resolve(res.data);
        else reject(res.data);
      },
      fail(err) {
        console.warn('API 不可用，使用本地数据:', path);
        // 自动降级到本地数据
        resolve(fallbackData(path, data));
      }
    });
  });
}

function fallbackData(path, body) {
  // 根据路径返回对应的本地数据
  if (path === '/api/articles') return { articles: FALLBACK.articles };
  if (path === '/api/products') return { products: FALLBACK.products };
  if (path === '/api/orders') return { orders: FALLBACK.orders };
  if (path === '/api/addresses') return { addresses: FALLBACK.addresses };
  if (path === '/api/dashboard') return { stats: { todayOrders:4, todayRevenue:5842, delivering:1, alerts:2 } };
  if (path === '/api/recharge' && body) return { balance: (FALLBACK._balance || 1280) + (body.amount || 0) };
  return {};
}

module.exports = {
  getArticles(tag) {
    let url = '/api/articles';
    if (tag && tag !== '推荐') url += '?tag=' + tag;
    return request(url);
  },
  getProducts(category) {
    let url = '/api/products';
    if (category && category !== '全部') url += '?category=' + category;
    return request(url);
  },
  getOrders(status) {
    let url = '/api/orders';
    if (status && status !== '全部') url += '?status=' + status;
    return request(url);
  },
  getOrderDetail(id) { return request('/api/orders/' + id); },
  createOrder(productId, quantity) { return request('/api/orders', { productId, quantity: quantity || 1 }); },
  updateOrderStatus(id, status, driverName, driverPlate, eta) { return request('/api/orders/' + id, { status, driverName, driverPlate, eta }); },
  getAddresses() { return request('/api/addresses'); },
  recharge(amount) { return request('/api/recharge', { amount }); },
  getDashboard() { return request('/api/dashboard'); },
  getCustomers() { return request('/api/customers'); },
  getInventory() { return request('/api/inventory'); },
  getSettlement() { return request('/api/settlement'); },
  login(username, password) { return request('/api/auth/login', { username, password }); },
  saveArticle(data) { return request('/api/articles', data); }
};
