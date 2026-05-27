import { useState, useEffect } from 'react'
import BLayout from '../../components/BLayout'

export default function BDelivery() {
  const [deliveries, setDeliveries] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => { fetch('/api/delivery').then(r=>r.json()).then(d=>{setDeliveries(d.deliveries);setLoading(false)}) }, [])

  const delivering = deliveries.filter(d=>d.status==='delivering')
  const pending = deliveries.filter(d=>d.status==='pending')

  if (loading) return <BLayout><div className="loading">💧</div></BLayout>
  return (
    <BLayout actions={<><button className="btn btn-outline btn-sm">📋 今日排程</button><button className="btn btn-primary btn-sm">＋ 分配任务</button></>}>
      <div className="kpi-row">
        <div className="kpi-card"><div className="kpi-icon teal">🚚</div><div><div className="kpi-value">{delivering.length}</div><div className="kpi-label">在途车辆</div></div></div>
        <div className="kpi-card"><div className="kpi-icon green">📦</div><div><div className="kpi-value">{delivering.length*10}</div><div className="kpi-label">配送中订单</div></div></div>
        <div className="kpi-card"><div className="kpi-icon blue">⏱</div><div><div className="kpi-value">94%</div><div className="kpi-label">准时率</div></div></div>
        <div className="kpi-card"><div className="kpi-icon orange">⚠</div><div><div className="kpi-value" style={{color:'var(--warn)'}}>1</div><div className="kpi-label">超时预警</div></div></div>
      </div>
      <h3 style={{fontFamily:'var(--serif-en)',fontSize:15,marginBottom:12,fontWeight:500}}>配送区域实时状态</h3>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:20}}>
        {delivering.map((d,i) => (
          <div key={d.id} className="card">
            <h3>📍 {i===0?'历下区→高新区':'市中区→槐荫区'} <span className="tag teal">进行中</span></h3>
            <div style={{fontSize:11,color:'var(--text2)'}}>司机：{d.driver_name} · {d.driver_plate}</div>
            <div style={{height:5,background:'var(--foam)',borderRadius:3,margin:'8px 0',overflow:'hidden'}}>
              <div style={{height:'100%',borderRadius:3,width:i===0?'80%':'55%',background:i===0?'var(--aqua)':'var(--warn)'}}></div>
            </div>
            <div style={{fontSize:10,color:'var(--text3)',display:'flex',justifyContent:'space-between'}}>
              <span>{i===0?'12/15':'8/15'} 单已完成</span><span>ETA {d.eta}</span>
            </div>
          </div>
        ))}
      </div>
      <h3 style={{fontFamily:'var(--serif-en)',fontSize:15,marginBottom:12,fontWeight:500}}>待分配订单</h3>
      <table className="data-table">
        <thead><tr><th>订单号</th><th>客户</th><th>金额</th><th>时间</th><th>操作</th></tr></thead>
        <tbody>
          {pending.map(d => (
            <tr key={d.id}><td className="mono">{d.id}</td><td>{d.user_name}</td><td>¥{d.total_amount}</td><td>{d.created_at}</td>
              <td><button className="btn btn-primary btn-sm">分配司机</button></td></tr>
          ))}
        </tbody>
      </table>
    </BLayout>
  )
}
