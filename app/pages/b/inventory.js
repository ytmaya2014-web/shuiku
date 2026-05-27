import { useState, useEffect } from 'react'
import BLayout from '../../components/BLayout'

export default function BInventory() {
  const [inventory, setInventory] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => { fetch('/api/inventory').then(r=>r.json()).then(d=>{setInventory(d.inventory);setLoading(false)}) }, [])

  if (loading) return <BLayout actions={<><button className="btn btn-outline btn-sm">📥 导出</button><button className="btn btn-primary btn-sm">＋ 入库登记</button></>}><div className="loading">💧 加载中...</div></BLayout>

  const totalSku = inventory.length
  const normal = inventory.filter(i=>i.quantity>=i.safety_stock).length
  const low = inventory.filter(i=>i.quantity<i.safety_stock).length
  const totalValue = inventory.reduce((s,i)=>s+i.quantity,0)

  return (
    <BLayout actions={<><button className="btn btn-outline btn-sm">📥 导出</button><button className="btn btn-warn btn-sm">⚠ 生成采购单</button><button className="btn btn-primary btn-sm">＋ 入库登记</button></>}>
      <div className="kpi-row">
        <div className="kpi-card"><div className="kpi-icon teal">📦</div><div><div className="kpi-value">{totalSku}</div><div className="kpi-label">SKU总数</div></div></div>
        <div className="kpi-card"><div className="kpi-icon green">✅</div><div><div className="kpi-value">{normal}</div><div className="kpi-label">库存正常</div></div></div>
        <div className="kpi-card"><div className="kpi-icon orange">⚠️</div><div><div className="kpi-value" style={{color:'var(--warn)'}}>{low}</div><div className="kpi-label">库存不足</div></div></div>
        <div className="kpi-card"><div className="kpi-icon blue">📊</div><div><div className="kpi-value">{totalValue}</div><div className="kpi-label">总库存量</div></div></div>
      </div>
      <h3 style={{fontFamily:'var(--serif-en)',fontSize:15,marginBottom:12,fontWeight:500}}>库存明细</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:14,marginBottom:24}}>
        {inventory.map(inv => {
          const isLow = inv.quantity < inv.safety_stock
          const pct = Math.min(100, (inv.quantity/inv.safety_stock)*100)
          return (
            <div key={inv.id} className="card" style={{textAlign:'center',position:'relative',borderColor:isLow?'#f5d5c5':undefined,background:isLow?'var(--warn-bg)':undefined}}>
              {isLow && <span style={{position:'absolute',top:10,right:10,background:'var(--warn)',color:'#fff',fontSize:9,padding:'2px 8px',borderRadius:8,fontWeight:600}}>库存不足</span>}
              <div style={{fontFamily:'var(--serif-en)',fontSize:36,color:isLow?'var(--warn)':'var(--text)',lineHeight:1}}>{inv.quantity}</div>
              <div style={{fontSize:12,color:'var(--text2)',marginTop:4,fontWeight:500}}>{inv.product_name} {inv.spec}</div>
              <div style={{fontSize:10,color:'var(--text3)',marginTop:4}}>安全库存：{inv.safety_stock} · {inv.batch_no}</div>
              <div style={{height:4,background:'var(--foam)',borderRadius:2,marginTop:8,overflow:'hidden'}}>
                <div style={{height:'100%',borderRadius:2,width:`${pct}%`,background:isLow?'var(--warn)':'var(--spring)'}}></div>
              </div>
              {isLow && <button className="btn btn-warn btn-sm" style={{marginTop:10,width:'100%',justifyContent:'center'}}>立即补货</button>}
            </div>
          )
        })}
      </div>
      <h3 style={{fontFamily:'var(--serif-en)',fontSize:15,marginBottom:12,fontWeight:500}}>批次追踪</h3>
      <table className="data-table">
        <thead><tr><th>批号</th><th>商品</th><th>数量</th><th>供应商</th><th>质检</th><th>操作</th></tr></thead>
        <tbody>
          {inventory.map(inv => (
            <tr key={inv.id} style={inv.quality_status!=='合格'?{background:'var(--warn-bg)'}:{}}>
              <td className="mono">{inv.batch_no}</td><td>{inv.product_name}</td><td>{inv.quantity}</td><td>{inv.supplier}</td>
              <td><span className={`tag ${inv.quality_status==='合格'?'green':'orange'}`}>{inv.quality_status}</span></td>
              <td><a style={{color:inv.quality_status==='合格'?'var(--teal)':'var(--warn)',cursor:'pointer',fontSize:12}}>{inv.quality_status==='合格'?'详情':'暂停发货'}</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </BLayout>
  )
}
