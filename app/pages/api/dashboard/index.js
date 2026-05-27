import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    const stats = dbHelpers.getDashboardStats()
    return res.json({ stats })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
