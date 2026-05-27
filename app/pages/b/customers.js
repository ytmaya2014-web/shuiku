import { useState, useEffect } from 'react'
import BLayout from '../../components/BLayout'

export default function BCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => { fetch('/api/customers').then(r=>r.json()).then(d=>{setCustomers(d.customers);setLoading(false)}) }, [])

  if (loading) return <BLayout><div className="loading">💧</div></BLayout>
  const total = customers.length
  return (
    <BLayout actions={<><button className="btn btn-outline btn-sm">📥 导出</button><button className="btn btn-primary btn-sm">＋ 新增客户</button></>}>
      <div className="kpi-row">
        <div className="kpi-card"><div className="kpi-icon teal">👥</div><div><div className="kpi-value">{total}</div><div className="kpi-label">客户总数</div></div></div>
        <div className="kpi-card"><div className="kpi-icon green">🏢</div><div><div className="kpi-value">{Math.floor(total*0.15)}</div><div className="kpi-label">企业客户</div></div></div>
        <div className="kpi-card"><div className="kpi-icon blue">🏠</div><div><div className="kpi-value">{Math.floor(total*0.85)}</div><div className="kpi-label">个人客户</div></div></div>
        <div className="kpi-card"><div className="kpi-icon orange">⭐</div><div><div className="kpi-value">68%</div><div className="kpi-label">复购率</div></div></div>
      </div>
      <table className="data-table">
        <thead><tr><th>客户名称</th><th>电话</th><th>累计订单</th><th>累计消费</th><th>最近下单</th><th>操作</th></tr></thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id}><td><strong>{c.name}</strong></td><td>{c.phone}</td><td>{c.total_orders}</td><td>¥{c.total_spent?.toLocaleString()}</td><td>{c.last_order}</td><td><a style={{color:'var(--teal)',cursor:'pointer',fontSize:12}}>详情</a> · <a style={{color:'var(--teal)',cursor:'pointer',fontSize:12}}>下单</a></td></tr>
          ))}
        </tbody>
      </table>
    </BLayout>
  )
}
