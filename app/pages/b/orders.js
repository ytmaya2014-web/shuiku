import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const navItems = [
  { key:'/b', label:'总览', icon:'◈' },
  { key:'/b/orders', label:'订单管理', icon:'📋' },
  { key:'/b/delivery', label:'配送调度', icon:'🚚' },
  { key:'/b/inventory', label:'库存管理', icon:'📦' },
  { key:'/b/customers', label:'客户管理', icon:'👥' },
  { key:'/b/content', label:'内容标签', icon:'🏷️' },
  { key:'/b/settlement', label:'结算 & 设置', icon:'💰' }
]

export default function BOrders() {
  const router = useRouter()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/orders').then(r => r.json()).then(d => { setOrders(d.orders); setLoading(false) })
  }, [])

  return (
    <div style={{display:'flex',height:'100vh'}}>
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
            <Link key={item.key} href={item.key} style={{textDecoration:'none',display:'flex',alignItems:'center',gap:10,padding:'8px 10px',borderRadius:'var(--r)',fontSize:13,color:router.pathname===item.key?'var(--deep)':'var(--text2)',fontWeight:router.pathname===item.key?600:500,background:router.pathname===item.key?'var(--foam)':'transparent',transition:'.25s'}}>
              <span style={{fontSize:15,width:20,textAlign:'center'}}>{item.icon}</span>{item.label}
            </Link>
          ))}
        </div>
      </aside>
      <main style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <header style={{padding:'12px 24px',background:'var(--surface)',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <h2 style={{fontFamily:'var(--serif-en)',fontSize:18,fontWeight:500}}>订单管理</h2>
          <div><button className="btn btn-outline btn-sm">📥 导出</button><button className="btn btn-primary btn-sm" style={{marginLeft:8}}>＋ 新建订单</button></div>
        </header>
        <div style={{flex:1,overflowY:'auto',padding:'20px 24px'}}>
          {loading ? <div className="loading">💧 加载中...</div> : (
            <table className="data-table">
              <thead><tr><th>订单号</th><th>客户</th><th>金额</th><th>时间</th><th>状态</th><th>操作</th></tr></thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id}>
                    <td className="mono">{o.id}</td><td>{o.user_name}</td><td>¥{o.total_amount}</td>
                    <td>{o.created_at}</td>
                    <td><span className={`tag ${o.status==='delivering'?'teal':o.status==='done'?'green':o.status==='pending'?'orange':'gray'}`}>
                      {o.status==='delivering'?'配送中':o.status==='done'?'已完成':o.status==='pending'?'待发货':o.status}
                    </span></td>
                    <td><a style={{color:'var(--teal)',cursor:'pointer',fontSize:12}}>详情</a> · <a style={{color:'var(--teal)',cursor:'pointer',fontSize:12}}>操作</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  )
}
