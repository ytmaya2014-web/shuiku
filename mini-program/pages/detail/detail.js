const api = require('../../utils/api.js');

Page({
  data: {
    article: null,
    tagName: '',
    articleBody: ''
  },

  onLoad(options) {
    if (options.data) {
      try {
        const article = JSON.parse(decodeURIComponent(options.data));
        const tags = JSON.parse(article.tags || '[]');
        const body = (article.body || '')
          .replace(/<[^>]*>/g, '')
          .replace(/&nbsp;/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"');
        this.setData({
          article,
          tagName: tags[0] || 'SOURCE',
          articleBody: body
        });
      } catch (e) {
        console.error('解析文章数据失败', e);
      }
    }
  }
});
