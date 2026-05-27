import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  const userId = 'demo-user' // Simplified - in production would get from session
  if (req.method === 'GET') {
    const user = dbHelpers.getUserByPhone('138****6789')
    if (!user) return res.status(404).json({ error: 'Not found' })
    const addresses = dbHelpers.getUserAddresses(user.id)
    return res.json({ addresses })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
