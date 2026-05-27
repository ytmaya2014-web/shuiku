import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    const { tag, status } = req.query
    const articles = status === 'all'
      ? dbHelpers.getArticles(tag)
      : dbHelpers.getPublishedArticles(tag)
    return res.json({ articles })
  }
  if (req.method === 'POST') {
    const id = dbHelpers.createArticle(req.body)
    return res.json({ id })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
