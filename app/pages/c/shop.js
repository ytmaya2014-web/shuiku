import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [activeCat, setActiveCat] = useState('全部')
  const [loading, setLoading] = useState(true)
  const cats = ['全部','桶装水','瓶装水','箱装水','饮水设备']

  useEffect(() => {
    setLoading(true)
    fetch(`/api/products?category=${activeCat === '全部' ? '' : activeCat}`)
      .then(r => r.json()).then(d => { setProducts(d.products); setLoading(false) })
  }, [activeCat])

  return (
    <div style={{maxWidth:430,margin:'0 auto',background:'var(--bg)',minHeight:'100vh',paddingBottom:80}}>
      <header style={{position:'sticky',top:0,zIndex:100,padding:'12px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',background:'rgba(244,249,250,.85)',backdropFilter:'blur(20px)'}}>
        <div style={{fontFamily:'var(--serif)',fontSize:19,fontWeight:600,color:'var(--deep)',display:'flex',alignItems:'center',gap:7}}>
          <span style={{width:10,height:15,background:'linear-gradient(180deg,var(--aqua),var(--deep))',borderRadius:'50% 50% 50% 50%/30% 30% 70% 70%',display:'inline-block'}}></span>
          水库
        </div>
      </header>

      <section style={{padding:16}}>
        <div style={{padding:'24px 20px',background:'linear-gradient(135deg,var(--aqua),var(--teal))',borderRadius:'var(--r-lg)',color:'#fff'}}>
          <h2 style={{fontFamily:'var(--serif)',fontSize:20,fontWeight:600,marginBottom:4}}>每一瓶水，都知道自己的来处</h2>
          <p style={{fontSize:12,opacity:.8}}>水源地直供 · 品质可追溯 · 水卡支付更优惠</p>
        </div>
      </section>

      <div style={{padding:'0 16px',marginBottom:16,display:'flex',gap:8,overflowX:'auto'}}>
        {cats.map(c => (
          <span key={c} onClick={() => setActiveCat(c)}
            style={{padding:'8px 16px',borderRadius:20,fontSize:12,fontWeight:500,whiteSpace:'nowrap',cursor:'pointer',border:activeCat===c?'1px solid var(--aqua)':'1px solid var(--border)',background:activeCat===c?'var(--aqua)':'var(--surface)',color:activeCat===c?'#fff':'var(--text2)',transition:'.25s'}}>{c}</span>
        ))}
      </div>

      {loading ? <div className="loading">💧 正在加载...</div> : (
        <div style={{padding:'0 16px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          {products.map(p => (
            <div key={p.id} style={{background:'var(--surface)',borderRadius:'var(--r)',overflow:'hidden',cursor:'pointer',border:'1px solid var(--border)',transition:'.25s',position:'relative'}}>
              <div style={{height:140,background:'linear-gradient(160deg,var(--teal),var(--aqua) 60%,var(--spring))',position:'relative'}}>
                <span style={{position:'absolute',bottom:8,left:8,fontSize:9,color:'#fff',background:'rgba(0,0,0,.3)',backdropFilter:'blur(6px)',padding:'2px 8px',borderRadius:10}}>{p.source}</span>
              </div>
              <div style={{padding:12}}>
                <div style={{fontFamily:'var(--serif)',fontSize:15,fontWeight:600,marginBottom:2}}>{p.name}</div>
                <div style={{fontSize:11,color:'var(--text3)',marginBottom:8}}>{p.spec}</div>
                <div style={{fontFamily:'var(--serif-en)',fontSize:18,color:'var(--deep)',fontWeight:600}}>¥{p.price}<span style={{fontSize:12,fontWeight:400,color:'var(--text3)'}}>/{p.spec?.split('/')[0]}</span></div>
              </div>
              <div style={{position:'absolute',bottom:12,right:12,width:32,height:32,borderRadius:'50%',background:'var(--aqua)',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,cursor:'pointer',boxShadow:'0 2px 8px rgba(20,163,184,.3)'}}>+</div>
            </div>
          ))}
        </div>
      )}

      <nav style={{position:'fixed',bottom:0,left:'50%',transform:'translateX(-50%)',width:'100%',maxWidth:430,height:64,background:'rgba(255,255,255,.9)',backdropFilter:'blur(20px)',borderTop:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-around',padding:'0 8px 12px',zIndex:200}}>
        <Link href="/c" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>◈</span>发现</Link>
        <Link href="/c/shop" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:600,color:'var(--deep)'}}><span style={{fontSize:20}}>+</span>订水</Link>
        <Link href="/c/orders" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>☰</span>订单</Link>
        <Link href="/c/me" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>○</span>我的</Link>
      </nav>
    </div>
  )
}
