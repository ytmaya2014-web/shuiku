import { dbHelpers } from '../../../lib/db'

export default function handler(req, res) {
  const { id } = req.query
  if (req.method === 'GET') {
    const order = dbHelpers.getOrderDetail(id)
    if (!order) return res.status(404).json({ error: 'Not found' })
    return res.json({ order })
  }
  if (req.method === 'PUT') {
    const { status, driverName, driverPlate, eta } = req.body
    dbHelpers.updateOrderStatus(id, status, driverName, driverPlate, eta)
    return res.json({ success: true })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
