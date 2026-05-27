import { useState } from 'react'
import BLayout from '../../components/BLayout'

const allTags = [
  { en:'QUALITY', cn:'水质' }, { en:'SOURCE', cn:'水源' }, { en:'HEALTH', cn:'饮水健康' },
  { en:'CULTURE', cn:'水与文化' }, { en:'BODY', cn:'身体与水' }, { en:'SEASON', cn:'季节饮水' },
  { en:'TEA', cn:'茶与水' }, { en:'TEST', cn:'水质检测' }, { en:'TRAVEL', cn:'水源地探访' }, { en:'DEVICE', cn:'饮水设备' }
]

export default function BContent() {
  const [selected, setSelected] = useState(new Set(['QUALITY','SOURCE','HEALTH','BODY','TEA','TEST','TRAVEL','DEVICE']))

  const toggle = (key) => {
    const next = new Set(selected)
    if (next.has(key)) next.delete(key); else next.add(key)
    setSelected(next)
  }

  return (
    <BLayout actions={<button className="btn btn-primary btn-sm">💾 保存标签</button>}>
      <p style={{fontSize:12,color:'var(--text2)',marginBottom:16}}>选择标签后，系统自动从水库知识库调取相关内容，展示在你的小程序首页。</p>
      <div style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:20}}>
        {allTags.map(t => (
          <span key={t.en} onClick={() => toggle(t.en)}
            style={{padding:'8px 16px',borderRadius:20,fontSize:12,fontWeight:500,cursor:'pointer',border:selected.has(t.en)?'1px solid var(--deep)':'1px solid var(--border)',background:selected.has(t.en)?'var(--deep)':'var(--surface)',color:selected.has(t.en)?'#fff':'var(--text2)',transition:'.25s',fontFamily:'var(--sans)'}}>
            {t.en} · {t.cn}
          </span>
        ))}
      </div>
      <div className="card">
        <h3>已选标签</h3>
        <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
          {Array.from(selected).map(k => {
            const t = allTags.find(x => x.en === k)
            return <span key={k} className="tag teal" style={{fontSize:11}}>{t.en} · {t.cn}</span>
          })}
        </div>
        <div style={{marginTop:14,fontSize:11,color:'var(--text3)'}}>你的小程序首页将展示以上标签对应的 48 篇内容</div>
      </div>
    </BLayout>
  )
}
