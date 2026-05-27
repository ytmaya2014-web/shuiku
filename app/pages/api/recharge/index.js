import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { userId, amount } = req.body
    const newBalance = dbHelpers.recharge(userId, amount)
    return res.json({ balance: newBalance })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
