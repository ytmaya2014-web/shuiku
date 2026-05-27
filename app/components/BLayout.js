import Link from 'next/link'
import { useRouter } from 'next/router'

const navItems = [
  { key:'/b', label:'总览', icon:'◈' },
  { key:'/b/orders', label:'订单管理', icon:'📋' },
  { key:'/b/delivery', label:'配送调度', icon:'🚚' },
  { key:'/b/inventory', label:'库存管理', icon:'📦' },
  { key:'/b/customers', label:'客户管理', icon:'👥' },
  { key:'/b/content', label:'内容标签', icon:'🏷️' },
  { key:'/b/settlement', label:'结算 & 设置', icon:'💰' }
]

const pageTitles = {
  '/b':'Dashboard', '/b/orders':'订单管理', '/b/delivery':'配送调度',
  '/b/inventory':'库存管理', '/b/customers':'客户管理',
  '/b/content':'内容标签', '/b/settlement':'结算 & 设置'
}

export default function BLayout({ children, actions }) {
  const router = useRouter()
  return (
    <div style={{display:'flex',height:'100vh'}}>
      <aside style={{width:220,background:'var(--surface)',borderRight:'1px solid var(--border)',display:'flex',flexDirection:'column',flexShrink:0}}>
        <div style={{padding:'18px 18px 14px',borderBottom:'1px solid var(--border)'}}>
          <div style={{fontFamily:'var(--serif)',fontSize:18,fontWeight:600,color:'var(--deep)',display:'flex',alignItems:'center',gap:7}}>
            <span style={{width:8,height:13,background:'linear-gradient(180deg,var(--aqua),var(--deep))',borderRadius:'50% 50% 50% 50%/30% 30% 70% 70%',display:'inline-block'}}></span>水库
          </div>
          <div style={{fontSize:9,color:'var(--text3)',marginTop:2}}>Water Management System</div>
        </div>
        <div style={{flex:1,overflowY:'auto',padding:8}}>
          <div style={{fontSize:9,textTransform:'uppercase',letterSpacing:'.12em',color:'var(--text3)',padding:'8px 10px 6px',fontWeight:600}}>核心功能</div>
          {navItems.map(item => (
            <Link key={item.key} href={item.key} style={{textDecoration:'none',display:'flex',alignItems:'center',gap:10,padding:'8px 10px',borderRadius:'var(--r)',cursor:'pointer',fontSize:13,color:router.pathname===item.key?'var(--deep)':'var(--text2)',fontWeight:router.pathname===item.key?600:500,background:router.pathname===item.key?'var(--foam)':'transparent',transition:'.25s'}}>
              <span style={{fontSize:15,width:20,textAlign:'center',flexShrink:0}}>{item.icon}</span>{item.label}
            </Link>
          ))}
        </div>
        <div style={{padding:'12px 16px',borderTop:'1px solid var(--border)',fontSize:10,color:'var(--text3)',display:'flex',alignItems:'center',gap:6}}>
          <span style={{width:6,height:6,borderRadius:'50%',background:'var(--spring)',display:'inline-block'}}></span>系统运行中 · v2.1.0
        </div>
      </aside>
      <main style={{flex:1,display:'flex',flexDirection:'column',overflow:'hidden'}}>
        <header style={{padding:'12px 24px',background:'var(--surface)',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between',flexShrink:0}}>
          <h2 style={{fontFamily:'var(--serif-en)',fontSize:18,fontWeight:500}}>{pageTitles[router.pathname] || ''}</h2>
          <div style={{display:'flex',gap:8}}>{actions}</div>
        </header>
        <div style={{flex:1,overflowY:'auto',padding:'20px 24px'}}>
          {children}
        </div>
      </main>
    </div>
  )
}
