import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    const inventory = dbHelpers.getInventory()
    return res.json({ inventory })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
