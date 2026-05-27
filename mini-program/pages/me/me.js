const api = require('../../utils/api.js');

Page({
  data: {
    userName: '陈先生',
    balance: 1280,
    addresses: [],
    recentOrders: [],
    showAddresses: false,
    rechargeOptions: [100, 200, 500, 1000]
  },

  onShow() {
    this.loadData();
  },

  async loadData() {
    try {
      const [addrRes, orderRes] = await Promise.all([
        api.getAddresses(),
        api.getOrders()
      ]);
      const statusLabels = { pending: '待发货', delivering: '配送中', done: '已完成' };
      this.setData({
        addresses: addrRes.addresses || [],
        recentOrders: (orderRes.orders || []).slice(0, 3).map(o => ({
          ...o,
          statusLabel: statusLabels[o.status] || o.status
        }))
      });
    } catch (e) {
      console.error('加载数据失败', e);
    }
  },

  async handleRecharge(e) {
    const amount = e.currentTarget.dataset.amount;
    wx.showLoading({ title: '充值中' });
    try {
      const res = await api.recharge(amount);
      wx.hideLoading();
      this.setData({ balance: res.balance });
      wx.showToast({ title: '充值成功！+¥' + amount, icon: 'success' });
    } catch (e) {
      wx.hideLoading();
      wx.showToast({ title: '充值失败', icon: 'error' });
    }
  },

  toggleAddresses() {
    this.setData({ showAddresses: !this.data.showAddresses });
  }
});
