import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    const { category } = req.query
    const products = dbHelpers.getAllProducts(category)
    return res.json({ products })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
