import { dbHelpers } from '../../../lib/db'

export default function handler(req, res) {
  const { id } = req.query
  if (req.method === 'GET') {
    const article = dbHelpers.getArticle(id)
    if (!article) return res.status(404).json({ error: 'Not found' })
    return res.json({ article })
  }
  if (req.method === 'PUT') {
    dbHelpers.updateArticle(id, req.body)
    return res.json({ success: true })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
