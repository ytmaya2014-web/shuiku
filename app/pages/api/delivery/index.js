import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    const deliveries = dbHelpers.getActiveDeliveries()
    return res.json({ deliveries })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
