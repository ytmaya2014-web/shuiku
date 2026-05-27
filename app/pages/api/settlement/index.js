import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    const station = dbHelpers.getFirstStation()
    if (!station) return res.status(404).json({ error: 'No station' })
    const settlements = dbHelpers.getSettlements(station.id)
    return res.json({ settlements })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
