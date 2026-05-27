import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Discover() {
  const [articles, setArticles] = useState([])
  const [activeTag, setActiveTag] = useState('推荐')
  const [loading, setLoading] = useState(true)

  const tags = [
    { en: 'EDITOR\'S PICK', cn: '推荐', key: '推荐' },
    { en: 'SOURCE', cn: '水源', key: 'SOURCE' },
    { en: 'QUALITY', cn: '水质', key: 'QUALITY' },
    { en: 'HEALTH', cn: '健康', key: 'HEALTH' },
    { en: 'CULTURE', cn: '文化', key: 'CULTURE' },
    { en: 'BODY', cn: '身体', key: 'BODY' },
    { en: 'SEASON', cn: '季节', key: 'SEASON' }
  ]

  useEffect(() => {
    fetch(`/api/articles?tag=${activeTag === '推荐' ? '' : activeTag}`)
      .then(r => r.json()).then(d => { setArticles(d.articles); setLoading(false) })
  }, [activeTag])

  const featuredArticle = articles.find(a => a.featured)
  const regularArticles = articles.filter(a => !a.featured)

  return (
    <div style={{maxWidth:430,margin:'0 auto',background:'var(--bg)',minHeight:'100vh',paddingBottom:80}}>
      {/* Header */}
      <header style={{position:'sticky',top:0,zIndex:100,padding:'12px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',background:'rgba(244,249,250,.85)',backdropFilter:'blur(20px)'}}>
        <div style={{fontFamily:'var(--serif)',fontSize:19,fontWeight:600,color:'var(--deep)',display:'flex',alignItems:'center',gap:7}}>
          <span style={{width:10,height:15,background:'linear-gradient(180deg,var(--aqua),var(--deep))',borderRadius:'50% 50% 50% 50%/30% 30% 70% 70%',display:'inline-block'}}></span>
          水库
        </div>
        <span style={{fontSize:20,opacity:.5,cursor:'pointer'}}>🔍</span>
      </header>

      {loading ? <div className="loading">💧 正在加载...</div> : <>
        {/* Hero */}
        {featuredArticle && (
          <section style={{padding:'0 16px',marginBottom:8}}>
            <div style={{position:'relative',height:360,borderRadius:'var(--r-lg)',overflow:'hidden',cursor:'pointer',background:'linear-gradient(160deg,#0a2a2c,#0B5E61 30%,#14A3B8 60%,#7BC67E)'}}>
              <div style={{position:'absolute',bottom:0,left:0,right:0,padding:'32px 24px 28px',color:'#fff',zIndex:2,background:'linear-gradient(180deg,transparent 0%,rgba(10,33,35,.6) 100%)'}}>
                <div style={{fontSize:10,fontWeight:600,letterSpacing:'.18em',textTransform:'uppercase',color:'rgba(255,255,255,.85)',marginBottom:10}}>
                  {JSON.parse(featuredArticle.tags||'[]')[0] || 'SOURCE'}
                </div>
                <div style={{fontFamily:'var(--serif)',fontSize:23,fontWeight:600,lineHeight:1.25,marginBottom:6}}>{featuredArticle.title_cn}</div>
                <div style={{fontFamily:'var(--serif-en)',fontSize:14,fontStyle:'italic',color:'rgba(255,255,255,.7)',marginBottom:10}}>{featuredArticle.title_en}</div>
                <div style={{fontSize:11,color:'rgba(255,255,255,.5)'}}>EDITOR'S PICK · {featuredArticle.read_time} MIN READ</div>
              </div>
            </div>
          </section>
        )}

        {/* Audio strip */}
        <section style={{margin:'0 16px 20px',padding:'12px 16px',background:'var(--foam)',borderRadius:'var(--r)',display:'flex',alignItems:'center',gap:12,cursor:'pointer'}}>
          <div style={{width:40,height:40,borderRadius:'50%',background:'var(--surface)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 2px 8px rgba(11,94,97,.08)'}}>
            <div style={{width:0,height:0,borderStyle:'solid',borderWidth:'6px 0 6px 10px',borderColor:'transparent transparent transparent var(--deep)',marginLeft:2}}></div>
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:'var(--serif)',fontSize:14,fontWeight:500}}>为什么高山泉水更甜</div>
            <div style={{fontSize:11,color:'var(--text3)'}}>DAILY WATER · 每日水知识</div>
          </div>
          <span style={{fontFamily:'var(--serif-en)',fontSize:13,color:'var(--text3)'}}>60"</span>
        </section>

        {/* Category nav */}
        <nav style={{margin:'0 0 22px',padding:'0 16px',overflowX:'auto',whiteSpace:'nowrap',borderBottom:'1px solid var(--border)'}}>
          {tags.map(t => (
            <span key={t.key} onClick={() => { setActiveTag(t.key); setLoading(true) }}
              style={{display:'inline-flex',flexDirection:'column',alignItems:'center',gap:6,padding:'0 16px 10px',cursor:'pointer',fontSize:10,fontWeight:activeTag===t.key?600:500,letterSpacing:'.06em',color:activeTag===t.key?'var(--deep)':'var(--text3)',textTransform:'uppercase',borderBottom:activeTag===t.key?'2px solid var(--deep)':'2px solid transparent',marginBottom:-1}}>
              {t.en}<span style={{fontSize:12,fontWeight:400,textTransform:'none',color:'inherit'}}>{t.cn}</span>
            </span>
          ))}
        </nav>

        {/* Article directory */}
        <section style={{padding:'0 16px'}}>
          {regularArticles.map((article, i) => {
            const tag = JSON.parse(article.tags||'[]')[0] || 'SOURCE'
            const isCardA = i % 3 === 0

            if (isCardA) {
              return (
                <article key={article.id} style={{marginBottom:38,cursor:'pointer'}}>
                  <div style={{width:'100%',height:230,borderRadius:'var(--r)',overflow:'hidden',position:'relative',background:'linear-gradient(160deg,#1a3b3c,#0B5E61 40%,#14A3B8 70%,#7BC67E)'}}>
                    <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,transparent 30%,rgba(10,33,35,.55))',zIndex:1}}></div>
                    <span style={{position:'absolute',top:14,left:16,zIndex:2,fontSize:9,fontWeight:600,letterSpacing:'.16em',textTransform:'uppercase',color:'#fff',background:'rgba(255,255,255,.2)',backdropFilter:'blur(8px)',padding:'3px 10px',borderRadius:20}}>{tag}</span>
                    <div style={{position:'absolute',bottom:0,left:0,right:0,zIndex:2,padding:'20px 18px',color:'#fff'}}>
                      <div style={{fontFamily:'var(--serif)',fontSize:18,fontWeight:600,lineHeight:1.3,marginBottom:4}}>{article.title_cn}</div>
                      <div style={{fontFamily:'var(--serif-en)',fontSize:12,fontStyle:'italic',color:'rgba(255,255,255,.7)'}}>{article.title_en}</div>
                      <div style={{fontSize:10,color:'rgba(255,255,255,.5)',marginTop:6}}>{article.read_time} MIN READ</div>
                    </div>
                  </div>
                </article>
              )
            }

            return (
              <article key={article.id} style={{display:'flex',gap:14,marginBottom:38,cursor:'pointer',alignItems:'center'}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:9,fontWeight:600,letterSpacing:'.16em',textTransform:'uppercase',color:'var(--deep)',marginBottom:8}}>{tag}</div>
                  <div style={{fontFamily:'var(--serif)',fontSize:16,fontWeight:600,lineHeight:1.35,marginBottom:4}}>{article.title_cn}</div>
                  <div style={{fontFamily:'var(--serif-en)',fontSize:11,fontStyle:'italic',color:'var(--text3)',marginBottom:6}}>{article.title_en}</div>
                  <div style={{fontSize:12,color:'var(--text2)',lineHeight:1.6,overflow:'hidden',textOverflow:'ellipsis',display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',marginBottom:8}}>{article.body?.substring(0,80)}...</div>
                  <div style={{fontSize:10,color:'var(--text3)'}}>{article.read_time} MIN READ</div>
                </div>
                <div style={{width:120,height:120,borderRadius:'var(--r)',flexShrink:0,background:'linear-gradient(160deg,#0B5E61,#14A3B8 50%,#7BC67E)'}}></div>
              </article>
            )
          })}

          <div style={{textAlign:'center',padding:'12px 0 30px'}}>
            <span style={{fontSize:10,color:'var(--text3)',letterSpacing:'.1em',cursor:'pointer',borderBottom:'1px solid var(--border)',paddingBottom:4}}>LOAD MORE</span>
          </div>
        </section>

        {/* Footer */}
        <section style={{margin:'0 16px',padding:'24px 0 8px',textAlign:'center'}}>
          <p style={{fontFamily:'var(--serif)',fontSize:14,color:'var(--text2)',marginBottom:14}}>了解你的水，从源头开始。</p>
          <div style={{display:'inline-flex',alignItems:'center',gap:8,padding:'12px 24px',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--r-lg)',cursor:'pointer',fontFamily:'var(--serif)',fontSize:14,color:'var(--deep)'}}>
            💧 测测你今天该喝多少水
          </div>
        </section>
      </>}

      {/* Tab bar */}
      <nav style={{position:'fixed',bottom:0,left:'50%',transform:'translateX(-50%)',width:'100%',maxWidth:430,height:64,background:'rgba(255,255,255,.9)',backdropFilter:'blur(20px)',borderTop:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-around',padding:'0 8px 12px',zIndex:200}}>
        <Link href="/c" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:600,color:'var(--deep)'}}><span style={{fontSize:20}}>◈</span>发现</Link>
        <Link href="/c/shop" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>+</span>订水</Link>
        <Link href="/c/orders" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>☰</span>订单</Link>
        <Link href="/c/me" style={{textDecoration:'none',display:'flex',flexDirection:'column',alignItems:'center',gap:2,fontSize:10,fontWeight:500,color:'var(--text3)'}}><span style={{fontSize:20}}>○</span>我的</Link>
      </nav>
    </div>
  )
}
