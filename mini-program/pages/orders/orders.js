const api = require('../../utils/api.js');

Page({
  data: {
    orders: [],
    expandedId: null,
    activeFilter: '全部',
    filters: [
      { key: '全部', label: '全部' },
      { key: 'pending', label: '待发货' },
      { key: 'delivering', label: '配送中' },
      { key: 'done', label: '已完成' }
    ]
  },

  onShow() {
    this.loadOrders();
  },

  async loadOrders() {
    wx.showLoading({ title: '加载中' });
    try {
      const res = await api.getOrders(this.data.activeFilter);
      const statusLabels = { pending: '待发货', delivering: '配送中', done: '已完成', cancelled: '已取消' };
      const statusClasses = { delivering: 'tag-teal', pending: 'tag-orange', done: 'tag-green', cancelled: 'tag-gray' };
      const progressMap = { pending: 15, delivering: 65, done: 100, cancelled: 0 };
      const progressClasses = { done: 'progress-done', delivering: 'progress-active', pending: 'progress-warn' };

      const orders = (res.orders || []).map(o => ({
        ...o,
        statusLabel: statusLabels[o.status] || o.status,
        statusClass: statusClasses[o.status] || '',
        progress: progressMap[o.status] || 0,
        progressClass: progressClasses[o.status] || ''
      }));

      this.setData({ orders });
    } catch (e) {
      console.error('加载订单失败', e);
    }
    wx.hideLoading();
  },

  switchFilter(e) {
    const filter = e.currentTarget.dataset.filter;
    if (filter === this.data.activeFilter) return;
    this.setData({ activeFilter: filter });
    this.loadOrders();
  },

  toggleDetail(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({ expandedId: this.data.expandedId === id ? null : id });
  },

  reorder(e) {
    wx.showToast({ title: '已加入购物车', icon: 'success' });
  }
});
