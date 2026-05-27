import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Me() {
  const [user, setUser] = useState(null)
  const [addresses, setAddresses] = useState([])
  const [showAddrs, setShowAddrs] = useState(false)
  const [rechargeAmt, setRechargeAmt] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/addresses').then(r => r.json()),
    ]).then(([addrData]) => {
      setAddresses(addrData.addresses || [])
      setUser({ name:'陈先生', id:'SK2024003872', balance:1280 })
      setLoading(false)
    })
  }, [])

  const handleRecharge = async (amount) => {
    setRechargeAmt(amount)
    // In production: call /api/recharge with real userId
    setTimeout(() => {
      setUser(prev => ({ ...prev, balance: prev.balance + amount }))
      setRechargeAmt(null)
    }, 500)
  }

  if (loading) return <div className="loading">💧</div>

  return (
    <div style={{maxWidth:430,margin:'0 auto',background:'var(--bg)',minHeight:'100vh',paddingBottom:80}}>
      <header style={{position:'sticky',top:0,zIndex:100,padding:'12px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',background:'rgba(244,249,250,.85)',backdropFilter:'blur(20px)'}}>
        <div style={{fontFamily:'var(--serif)',fontSize:19,fontWeight:600,color:'var(--deep)',display:'flex',alignItems:'center',gap:7}}>
          <span style={{width:10,height:15,background:'linear-gradient(180deg,var(--aqua),var(--deep))',borderRadius:'50% 50% 50% 50%/30% 30% 70% 70%',display:'inline-block'}}></span>
          水库
        </div>
      </header>

      <div style={{padding:'24px 20px 20px',textAlign:'center'}}>
        <div style={{width:64,height:64,borderRadius:'50%',background:'linear-gradient(135deg,var(--spring),var(--teal))',margin:'0 auto 12px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28,color:'#fff'}}>陈</div>
        <div style={{fontFamily:'var(--serif)',fontSize:18,fontWeight:600}}>{user.name}</div>
        <div style={{fontSize:11,color:'var(--text3)',marginTop:2}}>ID: {user.id}</div>
      </div>

      {/* Balance card */}
      <div style={{margin:'0 16px 20px',padding:20,background:'linear-gradient(135deg,var(--teal),var(--deep))',borderRadius:'var(--r-lg)',color:'#fff',position:'relative',overflow:'hidden'}}>
        <div style={{fontSize:11,opacity:.7,letterSpacing:'.06em',marginBottom:4}}>水卡余额</div>
        <div style={{fontFamily:'var(--serif-en)',fontSize:40,fontWeight:600,lineHeight:1}}>
          <span style={{fontSize:18,marginRight:2}}>¥</span>{user.balance.toLocaleString()}
        </div>
        <div style={{display:'flex',gap:8,marginTop:14}}>
          {rechargeAmt ? (
            <span style={{padding:'8px 20px',borderRadius:20,fontSize:12,fontWeight:600,background:'rgba(255,255,255,.2)',color:'#fff'}}>充值成功 +¥{rechargeAmt}</span>
          ) : (
            <>
              {[100,200,500].map(amt => (
                <button key={amt} onClick={() => handleRecharge(amt)} style={{padding:'8px 20px',borderRadius:20,fontSize:12,fontWeight:600,cursor:'pointer',background:'rgba(255,255,255,.2)',color:'#fff',border:'1px solid rgba(255,255,255,.3)',fontFamily:'var(--sans)'}}>¥{amt}</button>
              ))}
              <button onClick={() => handleRecharge(1000)} style={{padding:'8px 20px',borderRadius:20,fontSize:12,fontWeight:600,cursor:'pointer',background:'#fff',color:'var(--deep)',border:'none',fontFamily:'var(--sans)'}}>¥1000</button>
            </>
          )}
        </div>
      </div>

      {/* Quick menu */}
      <div style={{padding:'0 16px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:20}}>
        <div onClick={() => setShowAddrs(!showAddrs)} style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--r)',padding:16,cursor:'pointer',textAlign:'center',display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
          <span style={{fontSize:22}}>📍</span><span style={{fontSize:12,fontWeight:500}}>地址管理</span><span style={{fontSize:10,color:'var(--text3)'}}>{addresses.length} 个地址</span>
        </div>
        <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--r)',padding:16,cursor:'pointer',textAlign:'center',display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
          <span style={{fontSize:22}}>❤️</span><span style={{fontSize:12,fontWeight:500}}>我的收藏</span><span style={{fontSize:10,color:'var(--text3)'}}>12 篇文章</span>
        </div>
        <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--r)',padding:16,cursor:'pointer',textAlign:'center',display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
          <span style={{fontSize:22}}>🔔</span><span style={{fontSize:12,fontWeight:500}}>消息通知</span><span style={{fontSize:10,color:'var(--text3)'}}>3 条未读</span>
        </div>
        <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--r)',padding:16,cursor:'pointer',textAlign:'center',display:'flex',flexDirection:'column',alignItems:'center',gap:6}}>
          <span style={{fontSize:22}}>💬</span><span style={{fontSize:12,fontWeight:500}}>联系客服</span><span style={{fontSize:10,color:'var(--text3)'}}>在线客服</span>
        </div>
      </div>

      {/* Addresses */}
      {showAddrs && addresses.map(a => (
        <div key={a.id} style={{margin:'0 16px 10px',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--r)',padding:14}}>
          <span style={{display:'inline-block',padding:'1px 8px',borderRadius:8,fontSize:9,fontWeight:600,marginBottom:6,background:'var(--foam)',color:'var(--teal)'}}>{a.tag}</span>
          <div style={{fontSize:13,fontWeight:600}}>{a.name}</div>
          <div style={{fontSize:11,color:'var(--text2)'}}>{a.phone}</div>
          <div style={{fontSize:12,color:'var(--text2)',marginTop:4}}>{a.address}</div>
        </div>
      ))}

      <nav style={{position:'fixed',bottom:0,left:'50%',transform:'translateX(-50%)',width:'100%',maxWidth:430,height:64,background:'rgba(255,255,255,.9)',backdropFilter:'blur(20px)',borderTop:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-around',padding:'0 8px 12px',zIndex:200}}>
        <Link href="/c" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>◈</span>发现</Link>
        <Link href="/c/shop" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>+</span>订水</Link>
        <Link href="/c/orders" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>☰</span>订单</Link>
        <Link href="/c/me" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:600,color:'var(--deep)'}}><span style={{fontSize:20}}>○</span>我的</Link>
      </nav>
    </div>
  )
}
