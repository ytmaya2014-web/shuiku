import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'GET') {
    const { status } = req.query
    const orders = dbHelpers.getAllOrders(status)
    return res.json({ orders })
  }
  if (req.method === 'POST') {
    const { userId, stationId, totalAmount, addressId, items } = req.body
    const orderId = dbHelpers.createOrder(userId, stationId, totalAmount, addressId, items)
    return res.json({ orderId })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
