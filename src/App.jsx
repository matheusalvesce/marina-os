import {useState,useEffect} from 'react'
import {personalization as P} from './config/personalization.js'
import {profile,notifs,calls,threads,trips,searches,results,bank,tinderMsgs} from './data/content.js'

const Av=({src,name,size=44,color})=>{
  const [bad,setBad]=useState(false)
  return src&&!bad
    ?<img className="av" style={{width:size,height:size}} src={src} alt="" onError={()=>setBad(true)}/>
    :<div className="av ph" style={{width:size,height:size,fontSize:size*.42,background:color}}>{(name||"?")[0]}</div>
}
const Back=({onClick,label="Voltar"})=><button className="back" onClick={onClick}>‹ {label}</button>
const Bar=({title,left})=><div className="nav">{left}<b>{title}</b></div>

function Phone(){return <div className="page"><Bar title="Recentes"/>
  {calls.map((c,i)=><div className="row" key={i}>
    <span className="ic">{c.type==="Recebida"?"↙":"↗"}</span>
    <div className="grow"><b>EBS</b><small>{c.type} · {c.dur}</small></div>
    <small>{c.d}, {c.h}<br/>{c.date}</small></div>)}</div>}

function Tinder(){
  const [k,setK]=useState(0),[msg,setMsg]=useState(""),[out,setOut]=useState(false)
  const like=()=>{setMsg(tinderMsgs[Math.floor(Math.random()*tinderMsgs.length)]);setTimeout(()=>setMsg(""),1800)}
  const nope=()=>{setOut(true);setTimeout(()=>{setOut(false);setK(k+1)},350)}
  return <div className="page tinder"><div className="tnav">🔥 <small>📍 Israel · Procurando por homens circuncidados</small></div>
    <div className={"card "+(out?"out":"in")} key={k}>
      {P.contacts.ebs?<img src={P.contacts.ebs} alt=""/>:<div className="ph big">E</div>}
      <div className="cap"><h2>{profile.name}, {profile.age}</h2><p>{profile.job}</p><p>{profile.city} · {profile.dist}</p><p>{profile.bio}</p></div></div>
    {msg&&<div className="toast">{msg}</div>}
    <div className="btns"><button className="x" onClick={nope}>✕</button><button className="h" onClick={like}>♥</button></div></div>}

function Trips(){
  const [o,setO]=useState(null)
  return <div className="page"><Bar title="Viagens"/><p className="sec">Pesquisas recentes</p>
  {trips.map((t,i)=><div key={i} className="box" onClick={()=>setO(o===i?null:i)}>
    <div className="between"><b>{t.from.split(" ")[0]} → {t.to}</b><small>{t.when}</small></div>
    <small>{t.from} · {t.dates}</small>
    {o===i&&t.fl.map((f,j)=><div className="fl" key={j}><span>✈️ {f[0]}<small>{f[1]} · {f[3]}</small></span><b>{f[2]}</b></div>)}</div>)}</div>}

function Search(){
  const [q,setQ]=useState(null)
  if(q)return <div className="page"><div className="nav"><Back onClick={()=>setQ(null)} label=""/><div className="sbar">{q}</div></div>
    {(results[q]||[]).map((r,i)=><div className="res" key={i}><small>https://www.exemplo.com</small><a>{r}</a><p>Resultado simulado. Nada aqui é real.</p></div>)}</div>
  return <div className="page"><div className="glogo"><span style={{color:"#4285f4"}}>G</span><span style={{color:"#ea4335"}}>o</span><span style={{color:"#fbbc05"}}>o</span><span style={{color:"#4285f4"}}>g</span><span style={{color:"#34a853"}}>l</span><span style={{color:"#ea4335"}}>e</span></div>
  <div className="sbar mid">Pesquisar</div><p className="sec">Pesquisas recentes</p>
  {searches.map(s=><div className="row" key={s.q} onClick={()=>setQ(s.q)}><span className="ic">🕘</span><div className="grow"><b>{s.q}</b><small>{s.when}</small></div></div>)}</div>}

function Photos(){
  const [i,setI]=useState(null),g=P.gallery
  const img=n=>g[n]?<img src={g[n]} alt=""/>:<div className="ph sq">{n+1}</div>
  if(i!==null)return <div className="page dark"><div className="nav"><Back onClick={()=>setI(null)} label="Fotos"/><b>{i+1} de 6</b></div>
    <div className="full">{img(i)}</div><div className="between pad"><button className="pill" disabled={i===0} onClick={()=>setI(i-1)}>‹</button><button className="pill" disabled={i===5} onClick={()=>setI(i+1)}>›</button></div></div>
  return <div className="page"><Bar title="Fotos"/><div className="grid">{g.map((_,n)=><div key={n} className="cell" onClick={()=>setI(n)}>{img(n)}</div>)}</div><p className="center"><small>6 fotos</small></p></div>}

function Bank(){return <div className="page"><Bar title="Banco"/>
  <div className="bal"><small>Saldo disponível</small><h1>{bank.balance}</h1></div><p className="sec">Extrato</p>
  {bank.tx.map((t,i)=><div className="row" key={i}><span className="ic">🚌</span><div className="grow"><b>{t.title}</b><small>{t.when}</small></div><b className="neg">{t.amt}</b></div>)}</div>}

function Messages(){
  const [id,setId]=useState(null),t=threads.find(x=>x.id===id)
  const photo=k=>P.contacts[k]
  if(t)return <div className="page chat"><div className="nav"><Back onClick={()=>setId(null)} label=""/><div className="who"><Av src={photo(t.photo)} name={t.name} size={34}/><small>{t.name}</small></div></div>
    <div className="msgs">{t.items.length===0&&<p className="center"><small>Grupo criado. Nenhuma mensagem.</small></p>}
    {t.items.map((m,i)=>{
      if(m.t==="sys")return <div className="sys" key={i}>{m.text}{m.time&&<small> · {m.time}</small>}</div>
      if(m.t==="call"||m.t==="missed")return <div className={"callb "+(m.t==="missed"?"miss":"")} key={i}>{m.t==="missed"?"📵":"📞"} {m.text}<small>{m.sub?m.sub+" · ":""}{m.time}</small></div>
      if(m.t==="notice")return <div className="notice" key={i}><b>🏫 COMUNICADO INSTITUCIONAL</b><p>{m.text}</p><small>{m.time}</small></div>
      return <div className={"b "+m.from} key={i}>{m.name&&<em>{m.name}</em>}<span>{m.text}</span><small>{m.time}</small></div>})}</div></div>
  return <div className="page"><Bar title="Mensagens"/>{threads.map(x=>{const last=x.items[x.items.length-1]
    return <div className="row" key={x.id} onClick={()=>setId(x.id)}><Av src={photo(x.photo)} name={x.name}/>
    <div className="grow"><b>{x.name}</b><small className="ell">{last?(last.text||""):"Sem mensagens"}</small></div><small>{x.time}</small></div>})}</div>}

const apps=[
 {id:"phone",l:"Telefone",e:"📞",c:"#34c759",C:Phone},{id:"tinder",l:"Tinder",e:"🔥",c:"linear-gradient(#fd5564,#ff7854)",C:Tinder},
 {id:"trips",l:"Viagens",e:"✈️",c:"#0a84ff",C:Trips},{id:"search",l:"Pesquisas",e:"🔍",c:"#fff",C:Search},
 {id:"photos",l:"Fotos",e:"🌸",c:"#fff",C:Photos},{id:"bank",l:"Banco",e:"💳",c:"#8a2be2",C:Bank},
 {id:"msgs",l:"Mensagens",e:"💬",c:"#34c759",C:Messages}]
const dock=["phone","msgs","search","photos"]

function Lock({onOpen}){
  const [v,setV]=useState(""),[bad,setBad]=useState(false),[ask,setAsk]=useState(false),[go,setGo]=useState(false)
  const now=new Date(),hh=now.toTimeString().slice(0,5)
  const date=now.toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})
  const submit=e=>{e.preventDefault()
    if(v.trim().toLowerCase()===P.unlockCode.toLowerCase()){setGo(true);setTimeout(onOpen,600)}
    else{setBad(true);setV("");setTimeout(()=>setBad(false),500)}}
  return <div className={"lock "+(go?"go":"")}><div className="time"><small>{date}</small><h1>{hh}</h1></div>
   <div className="nots">{notifs.map((n,i)=><div className="not" key={i}><small>{n.app.toUpperCase()} · {n.time}</small><b>{n.title}</b><span>{n.text}</span></div>)}</div>
   {!ask?<button className="swipe" onClick={()=>setAsk(true)}>Toque para desbloquear</button>
   :<form className={"pass "+(bad?"shake":"")} onSubmit={submit}><small>Digite a senha</small>
     <input autoFocus type="password" value={v} onChange={e=>setV(e.target.value)} placeholder="••••"/><small className="hint">(senha de brincadeira)</small></form>}</div>}

export default function App(){
  const [locked,setLocked]=useState(true),[open,setOpen]=useState(null),[t,setT]=useState(new Date())
  useEffect(()=>{const i=setInterval(()=>setT(new Date()),30000);return()=>clearInterval(i)},[])
  const cur=apps.find(a=>a.id===open)
  const bg=P.wallpaper?{backgroundImage:`url(${P.wallpaper})`}:{}
  const Icon=({a})=><button className="icon" onClick={()=>setOpen(a.id)}><span style={{background:a.c}}>{a.e}</span>{a.l&&<small>{a.l}</small>}</button>
  return <div className="stage"><div className="phone"><div className="screen" style={bg}>
    <div className="status"><b>{t.toTimeString().slice(0,5)}</b><i className="island"/><span>5G ▂▄▆ 🔋</span></div>
    {locked?<Lock onOpen={()=>setLocked(false)}/>:<>
      <div className="home"><div className="icons">{apps.map(a=><Icon key={a.id} a={a}/>)}</div>
        <div className="dock">{dock.map(id=>{const a=apps.find(x=>x.id===id);return <Icon key={id} a={{...a,l:""}}/>})}</div></div>
      {cur&&<div className="app" key={cur.id}><cur.C/></div>}
      <button className="bar" aria-label="Início" onClick={()=>setOpen(null)}/></>}
  </div></div></div>}
