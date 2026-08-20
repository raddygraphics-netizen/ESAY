export default function Home() {
  return (
    <main style={{minHeight:'100vh',padding:'48px',fontFamily:'system-ui',background:'#0b0b0f',color:'#fff'}}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <p style={{opacity:.6}}>RADDIEH COMMAND OS</p>
        <h1 style={{fontSize:56,margin:'12px 0'}}>Command Center</h1>
        <p style={{fontSize:20,opacity:.75,maxWidth:700}}>Your projects, clients, tasks, finance and developer operations in one system.</p>
        <section style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:16,marginTop:48}}>
          {['Projects','Clients','Tasks','System'].map((x,i)=><div key={x} style={{padding:24,border:'1px solid #292933',borderRadius:16,background:'#121218'}}><div style={{opacity:.6}}>{x}</div><strong style={{fontSize:32}}>{[7,12,24,'ONLINE'][i]}</strong></div>)}
        </section>
      </div>
    </main>
  )
}
