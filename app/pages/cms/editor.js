import { useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'

const allTags = [
  { en:'SOURCE', cn:'水源' }, { en:'QUALITY', cn:'水质' }, { en:'HEALTH', cn:'饮水健康' },
  { en:'CULTURE', cn:'水与文化' }, { en:'BODY', cn:'身体与水' }, { en:'SEASON', cn:'季节饮水' }
]

export default function CMSEditor() {
  const router = useRouter()
  const [titleCn, setTitleCn] = useState('')
  const [titleEn, setTitleEn] = useState('')
  const [body, setBody] = useState('')
  const [tags, setTags] = useState(new Set())
  const [status, setStatus] = useState('draft')
  const [readTime, setReadTime] = useState(5)
  const [saving, setSaving] = useState(false)

  const toggleTag = (key) => {
    const next = new Set(tags)
    if (next.has(key)) next.delete(key); else next.add(key)
    setTags(next)
  }

  const handleSave = async () => {
    if (!titleCn.trim()) return alert('请输入中文标题')
    setSaving(true)
    const res = await fetch('/api/articles', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ titleCn, titleEn, body, tags:Array.from(tags), readTime, status })
    })
    const data = await res.json()
    setSaving(false)
    if (data.id) { alert('保存成功！'); router.push('/cms') }
    else alert('保存失败')
  }

  return (
    <div style={{display:'flex',height:'100vh'}}>
      <aside style={{width:220,background:'var(--surface)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',flexShrink:0}}>
        <div style={{padding:'18px 18px 14px',borderBottom:'1px solid var(--border)'}}>
          <div style={{fontFamily:'var(--serif)',fontSize:18,fontWeight:600,color:'var(--deep)',display:'flex',alignItems:'center',gap:7}}>
            <span style={{width:8,height:13,background:'linear-gradient(180deg,var(--aqua),var(--deep))',borderRadius:'50% 50% 50% 50%/30% 30% 70% 70%',display:'inline-block'}}></span>水库
          </div>
          <div style={{fontSize:9,color:'var(--text3)',marginTop:2}}>Content Management System</div>
        </div>
        <div style={{padding:8}}>
          <Link href="/cms" style={{textDecoration:'none',display:'flex',alignItems:'center',gap:10,padding:'8px 10px',borderRadius:'var(--r)',fontSize:13,color:'var(--text2)',fontWeight:500,transition:'.25s'}}>
            <span style={{fontSize:15}}>📝</span>文章管理
          </Link>
          <Link href="/cms/editor" style={{textDecoration:'none',display:'flex',alignItems:'center',gap:10,padding:'8px 10px',borderRadius:'var(--r)',fontSize:13,color:'var(--deep)',fontWeight:600,background:'var(--foam)',transition:'.25s'}}>
            <span style={{fontSize:15}}>✏️</span>新建文章
          </Link>
        </div>
      </aside>
      <main style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <header style={{padding:'12px 24px',background:'var(--surface)',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <h2 style={{fontFamily:'var(--serif-en)',fontSize:18,fontWeight:500}}>Editor</h2>
          <div style={{display:'flex',gap:8}}>
            <Link href="/cms" className="btn btn-outline btn-sm">← 返回</Link>
            <button className="btn btn-primary btn-sm" onClick={handleSave} disabled={saving}>{saving?'保存中...':'💾 保存'}</button>
          </div>
        </header>
        <div style={{flex:1,overflowY:'auto',padding:'20px 24px'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:20}}>
            <div>
              {/* Title */}
              <div className="card" style={{marginBottom:16}}>
                <div className="form-group">
                  <label>中文标题 <span style={{fontWeight:400,color:'var(--text3)',fontSize:10}}>· 宋体展示</span></label>
                  <input type="text" value={titleCn} onChange={e=>setTitleCn(e.target.value)}
                    placeholder="输入文章标题..." style={{fontFamily:'var(--serif)',fontSize:22,fontWeight:600,padding:'14px 16px'}}/>
                </div>
                <div className="form-group">
                  <label>英文副题 <span style={{fontWeight:400,color:'var(--text3)',fontSize:10}}>· 衬线 Italic 视觉层次</span></label>
                  <input type="text" value={titleEn} onChange={e=>setTitleEn(e.target.value)}
                    placeholder="English subtitle in italic serif..." style={{fontFamily:'var(--serif-en)',fontSize:15,fontStyle:'italic',color:'var(--text2)',padding:'12px 16px'}}/>
                </div>
              </div>

              {/* Body */}
              <div className="card">
                <h3>正文</h3>
                <div style={{display:'flex',gap:4,padding:'8px 10px',background:'var(--bg)',border:'1px solid var(--border)',borderBottom:'none',borderRadius:'var(--r) var(--r) 0 0'}}>
                  <button style={{width:32,height:28,border:'none',background:'transparent',cursor:'pointer',fontWeight:600,color:'var(--text2)',borderRadius:4}}>B</button>
                  <button style={{width:32,height:28,border:'none',background:'transparent',cursor:'pointer',fontStyle:'italic',color:'var(--text2)',borderRadius:4}}>I</button>
                  <button style={{width:32,height:28,border:'none',background:'transparent',cursor:'pointer',color:'var(--text2)',borderRadius:4}}>H</button>
                  <span style={{width:1,background:'var(--border)',margin:'0 4px'}}></span>
                  <button style={{width:32,height:28,border:'none',background:'transparent',cursor:'pointer',color:'var(--text2)',borderRadius:4}}>❝</button>
                  <button style={{width:32,height:28,border:'none',background:'transparent',cursor:'pointer',color:'var(--text2)',borderRadius:4}}>•</button>
                </div>
                <textarea value={body} onChange={e=>setBody(e.target.value)}
                  placeholder="开始写作..."
                  style={{width:'100%',minHeight:350,padding:16,border:'1px solid var(--border)',borderTop:'none',borderRadius:'0 0 var(--r) var(--r)',fontSize:14,lineHeight:1.8,fontFamily:'var(--sans)',color:'var(--text)',outline:'none',resize:'vertical',background:'var(--surface)'}}/>
              </div>
            </div>

            <div>
              {/* Publish settings */}
              <div className="card" style={{marginBottom:16}}>
                <h3>发布设置</h3>
                <div className="form-group">
                  <label>状态</label>
                  <select value={status} onChange={e=>setStatus(e.target.value)}>
                    <option value="draft">草稿</option>
                    <option value="published">发布</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>阅读时长 (分钟)</label>
                  <input type="number" value={readTime} onChange={e=>setReadTime(parseInt(e.target.value)||5)} min={1} max={30}/>
                </div>
              </div>

              {/* Tags */}
              <div className="card" style={{marginBottom:16}}>
                <h3>分类标签</h3>
                <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
                  {allTags.map(t => (
                    <span key={t.en} onClick={() => toggleTag(t.en)}
                      style={{padding:'6px 14px',borderRadius:16,fontSize:11,fontWeight:500,cursor:'pointer',border:tags.has(t.en)?'1px solid var(--deep)':'1px solid var(--border)',background:tags.has(t.en)?'var(--deep)':'var(--surface)',color:tags.has(t.en)?'#fff':'var(--text2)',transition:'.25s',fontFamily:'var(--sans)'}}>
                      {t.en} · {t.cn}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cover image */}
              <div className="card">
                <h3>封面图片</h3>
                <div style={{border:'2px dashed var(--border)',borderRadius:'var(--r)',padding:'40px 20px',textAlign:'center',cursor:'pointer',background:'var(--bg)'}}>
                  <div style={{fontSize:32,marginBottom:8,color:'var(--text3)'}}>🖼️</div>
                  <div style={{fontSize:12,color:'var(--text2)'}}>点击上传封面图</div>
                  <div style={{fontSize:10,color:'var(--text3)',marginTop:4}}>1200x800px · &lt; 2MB</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
