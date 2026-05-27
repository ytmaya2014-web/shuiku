import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const navItems = [
  { key:'/cms', label:'文章管理', icon:'📝' },
  { key:'/cms/editor', label:'新建文章', icon:'✏️' },
]

export default function CMSArticles() {
  const router = useRouter()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/articles?status=all').then(r=>r.json()).then(d=>{setArticles(d.articles);setLoading(false)})
  }, [])

  const published = articles.filter(a=>a.status==='published').length
  const drafts = articles.filter(a=>a.status==='draft').length

  return (
    <div style={{display:'flex',height:'100vh'}}>
      <aside style={{width:220,background:'var(--surface)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',flexShrink:0}}>
        <div style={{padding:'18px 18px 14px',borderBottom:'1px solid var(--border)'}}>
          <div style={{fontFamily:'var(--serif)',fontSize:18,fontWeight:600,color:'var(--deep)',display:'flex',alignItems:'center',gap:7}}>
            <span style={{width:8,height:13,background:'linear-gradient(180deg,var(--aqua),var(--deep))',borderRadius:'50% 50% 50% 50%/30% 30% 70% 70%',display:'inline-block'}}></span>水库
          </div>
          <div style={{fontSize:9,color:'var(--text3)',marginTop:2}}>Content Management System</div>
        </div>
        <div style={{flex:1,overflowY:'auto',padding:8}}>
          <div style={{fontSize:9,textTransform:'uppercase',letterSpacing:'.12em',color:'var(--text3)',padding:'8px 10px 6px',fontWeight:600}}>内容管理</div>
          {navItems.map(item => (
            <Link key={item.key} href={item.key} style={{textDecoration:'none',display:'flex',alignItems:'center',gap:10,padding:'8px 10px',borderRadius:'var(--r)',fontSize:13,color:router.pathname===item.key?'var(--deep)':'var(--text2)',fontWeight:router.pathname===item.key?600:500,background:router.pathname===item.key?'var(--foam)':'transparent',transition:'.25s'}}>
              <span style={{fontSize:15,width:20,textAlign:'center'}}>{item.icon}</span>{item.label}
              {item.key==='/cms' && <span style={{marginLeft:'auto',background:'var(--deep)',color:'#fff',fontSize:10,padding:'1px 6px',borderRadius:8}}>{articles.length}</span>}
            </Link>
          ))}
        </div>
        <div style={{padding:'12px 16px',borderTop:'1px solid var(--border)',fontSize:10,color:'var(--text3)',display:'flex',alignItems:'center',gap:6}}>
          <span style={{width:6,height:6,borderRadius:'50%',background:'var(--spring)',display:'inline-block'}}></span>CMS v2.1 · 平台内部
        </div>
      </aside>
      <main style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <header style={{padding:'12px 24px',background:'var(--surface)',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <h2 style={{fontFamily:'var(--serif-en)',fontSize:18,fontWeight:500}}>Articles</h2>
          <Link href="/cms/editor" className="btn btn-primary btn-sm">＋ 新建文章</Link>
        </header>
        <div style={{flex:1,overflowY:'auto',padding:'20px 24px'}}>
          <div className="kpi-row">
            <div className="kpi-card"><div className="kpi-icon teal">📝</div><div><div className="kpi-value">{articles.length}</div><div className="kpi-label">文章总数</div></div></div>
            <div className="kpi-card"><div className="kpi-icon green">✅</div><div><div className="kpi-value">{published}</div><div className="kpi-label">已发布</div></div></div>
            <div className="kpi-card"><div className="kpi-icon blue">📋</div><div><div className="kpi-value">{drafts}</div><div className="kpi-label">草稿</div></div></div>
            <div className="kpi-card"><div className="kpi-icon orange">👁</div><div><div className="kpi-value">12.4k</div><div className="kpi-label">本周阅读量</div></div></div>
          </div>
          {loading ? <div className="loading">💧 加载中...</div> : (
            <table className="data-table">
              <thead><tr><th>标题</th><th>英文副题</th><th>标签</th><th>阅读时长</th><th>状态</th><th>操作</th></tr></thead>
              <tbody>
                {articles.map(a => {
                  const tags = JSON.parse(a.tags||'[]')
                  return (
                    <tr key={a.id} style={{opacity:a.status==='draft'?.5:1}}>
                      <td><strong style={{fontFamily:'var(--serif)'}}>{a.title_cn}</strong></td>
                      <td style={{fontFamily:'var(--serif-en)',fontStyle:'italic',fontSize:11,color:'var(--text3)'}}>{a.title_en}</td>
                      <td>{tags.map(t=><span key={t} className="tag teal" style={{marginRight:4}}>{t}</span>)}</td>
                      <td>{a.read_time} min</td>
                      <td><span className={`tag ${a.status==='published'?'green':'gray'}`}>{a.status==='published'?'已发布':'草稿'}</span></td>
                      <td>
                        <Link href={`/cms/editor?id=${a.id}`} style={{color:'var(--teal)',fontSize:12,textDecoration:'none'}}>编辑</Link>
                        {a.featured===1 && <span className="tag green" style={{marginLeft:6,fontSize:9}}>FEATURED</span>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  )
}
