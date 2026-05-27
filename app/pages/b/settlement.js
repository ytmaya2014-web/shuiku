import { useState, useEffect } from 'react'
import BLayout from '../../components/BLayout'

export default function BSettlement() {
  const [settlements, setSettlements] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => { fetch('/api/settlement').then(r=>r.json()).then(d=>{setSettlements(d.settlements);setLoading(false)}) }, [])

  if (loading) return <BLayout><div className="loading">💧</div></BLayout>
  const current = settlements[0]

  return (
    <BLayout actions={<><button className="btn btn-outline btn-sm">📥 导出账单</button></>}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:20}}>
        <div className="card">
          <h3>本月结算汇总</h3>
          {current && <>
            <div className="card-row"><span className="label">订单总数</span><span className="value">{current.total_orders} 单</span></div>
            <div className="card-row"><span className="label">总金额</span><span className="value">¥{current.total_amount?.toLocaleString()}</span></div>
            <div className="card-row"><span className="label">平台服务费 (5%)</span><span className="value">¥{current.platform_fee?.toLocaleString()}</span></div>
            <div className="card-row"><span className="label">实结金额</span><span className="value" style={{color:'var(--deep)',fontSize:15,fontFamily:'var(--serif-en)'}}>¥{current.settled_amount?.toLocaleString()}</span></div>
          </>}
        </div>
        <div className="card">
          <h3>结算记录</h3>
          {settlements.map(s => (
            <div key={s.month} className="card-row"><span className="label">{s.month}</span><span className="value">¥{s.settled_amount?.toLocaleString()}</span></div>
          ))}
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
        <div className="card">
          <h3>基础设置</h3>
          <div className="form-group"><label>水站名称</label><input type="text" defaultValue="水库水业管理平台"/></div>
          <div style={{display:'flex',gap:10}}>
            <div className="form-group" style={{flex:1}}><label>电话</label><input type="text" defaultValue="400-021-9756"/></div>
            <div className="form-group" style={{flex:1}}><label>邮箱</label><input type="text" defaultValue="help@shuiku.com"/></div>
          </div>
          <button className="btn btn-primary btn-sm">保存</button>
        </div>
        <div className="card">
          <h3>系统信息</h3>
          <div className="card-row"><span className="label">版本</span><span className="value">v2.1.0</span></div>
          <div className="card-row"><span className="label">AI模型</span><span className="value" style={{color:'var(--spring)'}}>运行正常</span></div>
          <div className="card-row"><span className="label">数据同步</span><span className="value" style={{color:'var(--spring)'}}>实时</span></div>
          <div className="card-row"><span className="label">备份</span><span className="value">2026-05-27 08:00</span></div>
          <div className="card-row"><span className="label">存储</span><span className="value">2.4 GB / 50 GB</span></div>
          <div style={{marginTop:12,display:'flex',gap:8}}>
            <button className="btn btn-outline btn-sm" style={{flex:1,justifyContent:'center'}}>手动同步</button>
            <button className="btn btn-outline btn-sm" style={{flex:1,justifyContent:'center'}}>立即备份</button>
          </div>
        </div>
      </div>
    </BLayout>
  )
}
