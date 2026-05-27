const api = require('../../utils/api.js');

Page({
  data: {
    products: [],
    activeCat: '全部',
    categories: ['全部', '桶装水', '瓶装水', '箱装水', '饮水设备']
  },

  onShow() {
    this.loadProducts();
  },

  async loadProducts() {
    wx.showLoading({ title: '加载中' });
    try {
      const res = await api.getProducts(this.data.activeCat);
      const products = (res.products || []).map(p => ({
        ...p,
        unit: (p.spec || '/').split('/')[0]
      }));
      this.setData({ products });
    } catch (e) {
      console.error('加载商品失败', e);
    }
    wx.hideLoading();
  },

  switchCat(e) {
    const cat = e.currentTarget.dataset.cat;
    if (cat === this.data.activeCat) return;
    this.setData({ activeCat: cat });
    this.loadProducts();
  },

  async addToCart(e) {
    const product = e.currentTarget.dataset.product;
    const res = await wx.showModal({
      title: '确认下单',
      content: `${product.name}\n${product.spec}\n金额：¥${product.price}`,
      confirmText: '下单',
      cancelText: '取消'
    });

    if (!res.confirm) return;

    wx.showLoading({ title: '下单中' });
    try {
      const data = await api.createOrder(product.id, 1);
      wx.hideLoading();
      wx.showToast({ title: '下单成功！', icon: 'success' });
    } catch (e) {
      wx.hideLoading();
      wx.showToast({ title: '下单失败', icon: 'error' });
    }
  }
});
