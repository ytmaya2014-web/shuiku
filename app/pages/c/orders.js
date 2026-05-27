import { useState, useEffect } from 'react'
import Link from 'next/link'

const statusLabels = { pending:'待发货', dispatched:'已分配', delivering:'配送中', done:'已完成', cancelled:'已取消' }
const statusClasses = { delivering:'tag teal', pending:'tag orange', done:'tag green', dispatched:'tag teal', cancelled:'tag gray' }

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('全部')
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch(`/api/orders?status=${filter === '全部' ? '' : filter}`)
      .then(r => r.json()).then(d => { setOrders(d.orders); setLoading(false) })
  }, [filter])

  const filters = ['全部','pending','delivering','done']

  return (
    <div style={{maxWidth:430,margin:'0 auto',background:'var(--bg)',minHeight:'100vh',paddingBottom:80}}>
      <header style={{position:'sticky',top:0,zIndex:100,padding:'12px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',background:'rgba(244,249,250,.85)',backdropFilter:'blur(20px)'}}>
        <div style={{fontFamily:'var(--serif)',fontSize:19,fontWeight:600,color:'var(--deep)',display:'flex',alignItems:'center',gap:7}}>
          <span style={{width:10,height:15,background:'linear-gradient(180deg,var(--aqua),var(--deep))',borderRadius:'50% 50% 50% 50%/30% 30% 70% 70%',display:'inline-block'}}></span>
          水库
        </div>
      </header>

      <div style={{padding:'0 16px',marginBottom:16,display:'flex',gap:0,borderBottom:'1px solid var(--border)'}}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{padding:'10px 16px',fontSize:12,fontWeight:filter===f?600:500,cursor:'pointer',color:filter===f?'var(--deep)':'var(--text3)',borderBottom:filter===f?'2px solid var(--deep)':'2px solid transparent',marginBottom:-1,background:'none',borderTop:'none',borderLeft:'none',borderRight:'none',fontFamily:'var(--sans)'}}>
            {f === '全部' ? '全部' : statusLabels[f]}
          </button>
        ))}
      </div>

      {loading ? <div className="loading">💧 正在加载...</div> : (
        <div style={{padding:'0 16px'}}>
          {orders.length === 0 && <div style={{textAlign:'center',padding:60,color:'var(--text3)'}}>暂无订单</div>}
          {orders.map(order => {
            const exp = expandedId === order.id
            const progressMap = { pending:15, dispatched:30, delivering:65, done:100, cancelled:0 }
            return (
              <div key={order.id} style={{background:'var(--surface)',borderRadius:'var(--r)',padding:16,marginBottom:12,border:'1px solid var(--border)',cursor:'pointer'}} onClick={() => setExpandedId(exp ? null : order.id)}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
                  <span style={{fontSize:11,color:'var(--text3)',letterSpacing:'.04em',fontWeight:500}}>{order.id}</span>
                  <span className={statusClasses[order.status] || 'tag gray'}>{statusLabels[order.status]}</span>
                </div>
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div style={{width:48,height:48,borderRadius:10,background:'linear-gradient(135deg,var(--teal),var(--aqua))',flexShrink:0}}></div>
                  <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600}}>{order.user_name || '客户'}</div><div style={{fontSize:11,color:'var(--text2)'}}>¥{order.total_amount}</div></div>
                  <div style={{fontFamily:'var(--serif-en)',fontSize:15,color:'var(--deep)',fontWeight:600}}>¥{order.total_amount}</div>
                </div>
                <div style={{height:3,background:'var(--foam)',borderRadius:2,marginTop:10,overflow:'hidden'}}>
                  <div style={{height:'100%',borderRadius:2,width:`${progressMap[order.status]||0}%`,background:order.status==='done'?'var(--spring)':order.status==='pending'?'var(--warn)':'var(--aqua)',transition:'width .6s'}}></div>
                </div>
                {order.driver_name && <div style={{fontSize:10,color:'var(--text3)',marginTop:6}}>{order.driver_name} · {order.driver_plate} · ETA {order.eta}</div>}
                {order.status === 'done' && <button style={{marginTop:8,padding:'6px 16px',borderRadius:16,border:'1px solid var(--border)',background:'var(--surface)',fontSize:11,color:'var(--deep)',cursor:'pointer',fontWeight:500,fontFamily:'var(--sans)'}}>再来一单</button>}

                {exp && order.tracking && (
                  <div style={{marginTop:14,borderTop:'1px solid var(--foam)',paddingTop:12}}>
                    {order.tracking.map((t, i) => (
                      <div key={t.id} style={{display:'flex',gap:12,paddingBottom:i<order.tracking.length-1?16:0,position:'relative'}}>
                        {i < order.tracking.length-1 && <div style={{position:'absolute',left:11,top:24,bottom:0,width:1,background:'var(--border)'}}></div>}
                        <div style={{width:24,height:24,borderRadius:'50%',background:i===order.tracking.length-1?'var(--aqua)':'var(--spring)',border:`2px solid ${i===order.tracking.length-1?'var(--aqua)':'var(--spring)'}`,flexShrink:0,zIndex:1,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontSize:10}}>{i<order.tracking.length-1?'✓':''}</div>
                        <div style={{flex:1,paddingBottom:4}}>
                          <div style={{fontSize:13,fontWeight:600}}>{t.description || t.step}</div>
                          <div style={{fontSize:10,color:'var(--text3)',marginTop:2}}>{t.updated_at}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      <nav style={{position:'fixed',bottom:0,left:'50%',transform:'translateX(-50%)',width:'100%',maxWidth:430,height:64,background:'rgba(255,255,255,.9)',backdropFilter:'blur(20px)',borderTop:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-around',padding:'0 8px 12px',zIndex:200}}>
        <Link href="/c" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>◈</span>发现</Link>
        <Link href="/c/shop" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>+</span>订水</Link>
        <Link href="/c/orders" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:600,color:'var(--deep)'}}><span style={{fontSize:20}}>☰</span>订单</Link>
        <Link href="/c/me" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>○</span>我的</Link>
      </nav>
    </div>
  )
}
