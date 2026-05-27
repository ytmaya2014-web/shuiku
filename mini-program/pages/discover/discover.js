const api = require('../../utils/api.js');

Page({
  data: {
    featured: null,
    featuredTag: '',
    articles: [],
    activeTag: '推荐',
    categories: [
      { en: 'EDITOR\'S PICK', cn: '推荐', key: '推荐' },
      { en: 'SOURCE', cn: '水源', key: 'SOURCE' },
      { en: 'QUALITY', cn: '水质', key: 'QUALITY' },
      { en: 'HEALTH', cn: '健康', key: 'HEALTH' },
      { en: 'CULTURE', cn: '文化', key: 'CULTURE' },
      { en: 'BODY', cn: '身体', key: 'BODY' },
      { en: 'SEASON', cn: '季节', key: 'SEASON' }
    ]
  },

  onLoad() {
    this.loadArticles();
  },

  async loadArticles() {
    wx.showLoading({ title: '加载中' });
    try {
      const res = await api.getArticles(this.data.activeTag);
      const all = (res.articles || []).map(a => {
        const tags = JSON.parse(a.tags || '[]');
        return {
          ...a,
          tagName: tags[0] || 'SOURCE',
          excerpt: (a.body || '').replace(/<[^>]*>/g, '').substring(0, 80) + '...'
        };
      });

      const featured = all.find(a => a.featured) || all[0] || null;
      const articles = all.filter(a => !a.featured);

      this.setData({
        featured,
        featuredTag: featured ? (JSON.parse(featured.tags || '[]')[0] || 'SOURCE') : '',
        articles
      });
    } catch (e) {
      console.error('加载文章失败', e);
    }
    wx.hideLoading();
  },

  switchTag(e) {
    const tag = e.currentTarget.dataset.tag;
    if (tag === this.data.activeTag) return;
    this.setData({ activeTag: tag });
    this.loadArticles();
  },

  openArticle(e) {
    const article = e.currentTarget.dataset.article;
    if (!article) return;
    wx.navigateTo({
      url: '/pages/detail/detail?data=' + encodeURIComponent(JSON.stringify(article))
    });
  }
});
