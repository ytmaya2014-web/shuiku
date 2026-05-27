import { dbHelpers } from '../../lib/db'

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { username, password } = req.body
    const editor = dbHelpers.verifyEditor(username, password)
    if (!editor) return res.status(401).json({ error: '账号或密码错误' })
    return res.json({ editor })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
