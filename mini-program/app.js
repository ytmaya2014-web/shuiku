App({
  onLaunch() {
    console.log('水库小程序启动');
    // 获取系统信息
    const sys = wx.getSystemInfoSync();
    this.globalData.systemInfo = sys;
  },
  globalData: {
    userInfo: null,
    balance: 1280,
    apiBase: 'http://127.0.0.1:3000'
  }
});
