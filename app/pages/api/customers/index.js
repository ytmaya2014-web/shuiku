import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    const customers = dbHelpers.getCustomers()
    return res.json({ customers })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
