import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const navItems = [
  { key:'/b', label:'总览', icon:'◈' },
  { key:'/b/orders', label:'订单管理', icon:'📋', badge:null },
  { key:'/b/delivery', label:'配送调度', icon:'🚚', badge:null },
  { key:'/b/inventory', label:'库存管理', icon:'📦', badge:'!' },
  { key:'/b/customers', label:'客户管理', icon:'👥', badge:null },
  { key:'/b/content', label:'内容标签', icon:'🏷️', badge:null },
  { key:'/b/settlement', label:'结算 & 设置', icon:'💰', badge:null }
]

export default function BDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState(null)
  const [orders, setOrders] = useState([])
  const [inventory, setInventory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/dashboard').then(r => r.json()),
      fetch('/api/orders').then(r => r.json()),
      fetch('/api/inventory').then(r => r.json())
    ]).then(([d, o, inv]) => {
      setStats(d.stats)
      setOrders(o.orders?.slice(0,5) || [])
      setInventory(inv.inventory || [])
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="loading">💧 加载中...</div>

  const hotProducts = inventory.slice(0,5).map((inv, i) => ({ name: inv.product_name, qty: inv.quantity }))

  return (
    <div style={{display:'flex',height:'100vh'}}>
      {/* Sidebar */}
      <aside style={{width:220,background:'var(--surface)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',flexShrink:0}}>
        <div style={{padding:'18px 18px 14px',borderBottom:'1px solid var(--border)'}}>
          <div style={{fontFamily:'var(--serif)',fontSize:18,fontWeight:600,color:'var(--deep)',display:'flex',alignItems:'center',gap:7}}>
            <span style={{width:8,height:13,background:'linear-gradient(180deg,var(--aqua),var(--deep))',borderRadius:'50% 50% 50% 50%/30% 30% 70% 70%'}}></span>水库
          </div>
          <div style={{fontSize:9,color:'var(--text3)',marginTop:2}}>Water Management System</div>
        </div>
        <div style={{flex:1,overflowY:'auto',padding:8}}>
          <div style={{fontSize:9,textTransform:'uppercase',letterSpacing:'.12em',color:'var(--text3)',padding:'8px 10px 6px',fontWeight:600}}>核心功能</div>
          {navItems.map(item => (
            <Link key={item.key} href={item.key}
              style={{textDecoration:'none',display:'flex',alignItems:'center',gap:10,padding:'8px 10px',borderRadius:'var(--r)',fontSize:13,color:router.pathname===item.key?'var(--deep)':'var(--text2)',fontWeight:router.pathname===item.key?600:500,background:router.pathname===item.key?'var(--foam)':'transparent',transition:'.25s'}}>
              <span style={{fontSize:15,width:20,textAlign:'center'}}>{item.icon}</span>
              {item.label}
              {item.badge && <span style={{marginLeft:'auto',background:item.badge==='!'?'var(--warn)':'var(--deep)',color:'#fff',fontSize:10,padding:'1px 6px',borderRadius:8,fontWeight:600}}>{item.badge}</span>}
            </Link>
          ))}
        </div>
        <div style={{padding:'12px 16px',borderTop:'1px solid var(--border)',fontSize:10,color:'var(--text3)',display:'flex',alignItems:'center',gap:6}}>
          <span style={{width:6,height:6,borderRadius:'50%',background:'var(--spring)',animation:'pulse 2s ease-in-out infinite'}}></span>系统运行中 · v2.1.0
        </div>
      </aside>

      {/* Main */}
      <main style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <header style={{padding:'12px 24px',background:'var(--surface)',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <h2 style={{fontFamily:'var(--serif-en)',fontSize:18,fontWeight:500}}>Dashboard</h2>
          <div style={{display:'flex',gap:8}}>
            <button className="btn btn-outline btn-sm">📥 导出报表</button>
            <button className="btn btn-primary btn-sm">＋ 新建</button>
          </div>
        </header>
        <div style={{flex:1,overflowY:'auto',padding:'20px 24px'}}>
          {/* KPI Cards */}
          <div className="kpi-row">
            <div className="kpi-card"><div className="kpi-icon teal">📋</div><div><div className="kpi-value">{stats.todayOrders}</div><div className="kpi-label">今日订单</div></div></div>
            <div className="kpi-card"><div className="kpi-icon blue">💰</div><div><div className="kpi-value">¥{stats.todayRevenue.toLocaleString()}</div><div className="kpi-label">今日营收</div></div></div>
            <div className="kpi-card"><div className="kpi-icon green">🚚</div><div><div className="kpi-value">{stats.delivering}</div><div className="kpi-label">配送中</div></div></div>
            <div className="kpi-card"><div className="kpi-icon orange">⚠️</div><div><div className="kpi-value" style={{color:'var(--warn)'}}>{stats.alerts}</div><div className="kpi-label">待处理预警</div></div></div>
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 300px',gap:20}}>
            <div>
              <h3 style={{fontFamily:'var(--serif-en)',fontSize:15,marginBottom:12,fontWeight:500}}>最新订单</h3>
              <table className="data-table">
                <thead><tr><th>订单号</th><th>客户</th><th>金额</th><th>状态</th></tr></thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}>
                      <td className="mono">{o.id}</td>
                      <td>{o.user_name}</td>
                      <td>¥{o.total_amount}</td>
                      <td><span className={`tag ${o.status==='delivering'?'teal':o.status==='done'?'green':o.status==='pending'?'orange':'gray'}`}>{o.status==='delivering'?'配送中':o.status==='done'?'已完成':o.status==='pending'?'待发货':o.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <div className="card" style={{marginBottom:16}}>
                <h3>实时预警</h3>
                {inventory.filter(i=>i.quantity<i.safety_stock).map(i => (
                  <div key={i.id} style={{padding:'6px 0',fontSize:12,color:'var(--warn)'}}>⚠ {i.product_name} 仅剩 {i.quantity} {i.spec}</div>
                ))}
              </div>
              <div className="card">
                <h3>热销排行</h3>
                {hotProducts.map((p,i) => (
                  <div key={i} className="card-row"><span className="label">#{i+1} {p.name}</span><span className="value">{p.qty}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
