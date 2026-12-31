import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { ArrowRight, ArrowUpRight, ShieldCheck, Users, Timer, Trophy, ChevronRight, Gamepad2, Check, Radio } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Header, Footer } from '@/components/quest-brand';
import { MissionIcon, AvatarIcon } from '@/components/mission-icon';
import { missions, avatars, sessionSchema, saveSession, readSession } from '@/lib/quest';
import { supabase } from '@/integrations/supabase/client';
import portal from '@/assets/quest-portal.asset.json';
export const Route = createFileRoute('/')({
  validateSearch: (s: Record<string, unknown>): { code?: string } => typeof s['code'] === 'string' ? { code: s['code'] } : {},
  head: () => ({ meta: [{title:'SHE QUEST 2027 — The Future Is Yours to Build'},{name:'description',content:'Five missions. Infinite possibilities. A live career adventure for women engineers.'},{property:'og:title',content:'SHE QUEST 2027'},{property:'og:description',content:'The Future Is Yours to Build. Join the adventure.'},{property:'og:type',content:'website'},{property:'og:image',content:portal.url},{name:'twitter:card',content:'summary_large_image'},{name:'twitter:image',content:portal.url}] }),
  component: Home,
});
function Home() {
  const search = Route.useSearch(); const navigate = useNavigate();
  const [code,setCode] = useState(search.code ?? ''); const [joining,setJoining] = useState(false);
  const [nickname,setNickname] = useState(''); const [avatar,setAvatar] = useState(0); const [selected,setSelected] = useState<number | null>(null);
  const [lastRoom,setLastRoom] = useState<string | null>(null);
  useEffect(() => { const id=localStorage.getItem('quest-last-room'); if(id && readSession(id)) setLastRoom(id); },[]);
  const join = useMutation({ mutationFn: async () => {
    const {data,error}=await supabase.rpc('quest_join_room',{ p_code:code.toUpperCase(),p_nickname:nickname,p_avatar:avatar });
    if(error) throw new Error(error.message); return sessionSchema.parse(data);
  }, onSuccess: session => { saveSession(session); void navigate({to:'/room/$roomId',params:{roomId:session.room_id}}); } });
  const mission=selected === null ? null : missions[selected];
  return <div className="landing"><div className="page-container"><Header/>
    <main>
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="hero-copy"><div className="eyebrow event-pill"><span className="tiny-star">✦</span> A NEW YEAR. A NEW LEVEL. A NEW YOU.</div>
          <h1 id="hero-heading">SHE QUEST<span className="year">2027<span className="year-spark">✦</span></span></h1>
          <h2>The future is <span>yours to build.</span></h2>
          <p className="hero-description">Five missions. Bold decisions. One extraordinary you.<br/>A live career adventure for women engineers ready<br className="desktop-break"/> to level up and shape what comes next.</p>
          <div className="join-panel"><div className="join-panel-heading"><span><Gamepad2 size={18}/> Your quest starts here</span><span className="micro-label">PLAYER ACCESS</span></div>
            <form onSubmit={e => { e.preventDefault(); setJoining(true); }}><label htmlFor="room-code" className="sr-only">Six-character room code</label><input id="room-code" aria-label="Six-character room code" placeholder="ENTER ROOM CODE" maxLength={6} pattern="[A-Za-z0-9]{6}" required value={code} onChange={e => setCode(e.target.value.replace(/[^a-z0-9]/gi,'').toUpperCase())}/><button className="button-primary" type="submit">Join the quest <ArrowRight size={18}/></button></form>
            <p><ShieldCheck size={13}/> No account needed. Just your code and your courage.</p>
          </div>
          {lastRoom && <Link className="reconnect-link" to="/room/$roomId" params={{roomId:lastRoom}}>Reconnect to your last room <ArrowUpRight size={14}/></Link>}
          <div className="hero-meta"><span><Users size={15}/> 30–50 players</span><span><Timer size={15}/> 60-minute adventure</span><span><Radio size={15}/> Live & interactive</span></div>
        </div>
        <div className="hero-art"><img src={portal.url} alt="A luminous crystalline portal surrounded by violet and electric blue light" width={1792} height={1008} fetchPriority="high"/><div className="art-top-label"><span className="line-dot"/> THE NEXT CHAPTER STARTS NOW</div><div className="art-coordinates">SQ / 2027 <span>FUTURE UNLOCKED</span></div><div className="floating-badge"><Trophy size={22}/><div><strong>Built to level you up</strong><span>Discover your professional superpower</span></div><span className="badge-plus">+ XP</span></div></div>
      </section>
      <section id="missions" className="missions-section"><div className="section-heading"><div><span className="eyebrow">YOUR PATH TO WHAT’S NEXT</span><h2>Five missions. <span>Infinite possibilities.</span></h2></div><span className="section-caption">EVERY CHALLENGE UNLOCKS A NEW SIDE OF YOU <ArrowUpRight size={16}/></span></div>
        <div className="mission-grid">{missions.map((m,i) => <button key={m.title} className={`mission-card ${m.color}`} onClick={() => setSelected(i)} aria-label={`Explore mission ${i+1}: ${m.title}`}><div className="mission-card-top"><span className="mission-icon"><MissionIcon index={i}/></span><span className="mission-number">0{i+1}</span></div><span className="micro-label">MISSION 0{i+1}</span><h3>{m.title}</h3><span className="skill-label">{m.skill}</span><p>{m.description}</p><span className="mission-card-bottom">EXPLORE MISSION <ChevronRight size={14}/></span></button>)}</div>
      </section>
      <section id="how-to-play" className="how-section"><div className="how-intro"><span className="eyebrow">LESS SETUP. MORE ADVENTURE.</span><h2>Show up.<br/><span>Step into your future.</span></h2><p>You bring the ambition. We’ll bring the quest.</p></div><div className="steps">{[{icon:Gamepad2,title:'Join your crew',text:'Enter your room code, pick a nickname, and choose your avatar.'},{icon:Timer,title:'Make your move',text:'Take on live, timed challenges. Every decision is a chance to grow.'},{icon:Trophy,title:'Own your superpower',text:'Earn XP, unlock badges, and discover what makes you extraordinary.'}].map((s,i) => <div className="step" key={s.title}><span className="step-icon"><s.icon size={21}/></span><span className="step-number">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p></div>)}</div></section>
      <section className="host-banner"><div><span className="host-banner-icon"><Users size={26}/></span><div><h3>Bring your team into the future.</h3><p>One room. Five missions. A whole new kind of connection.</p></div></div><Link to="/host" className="button-secondary">Host a game <ArrowUpRight size={17}/></Link></section>
    </main><Footer/>
    </div>
    <Dialog open={joining} onOpenChange={setJoining}><DialogContent className="quest-dialog"><span className="eyebrow">YOUR PLAYER IDENTITY</span><DialogTitle>Make an entrance.</DialogTitle><DialogDescription>Choose your nickname and avatar for room {code.toUpperCase()}.</DialogDescription><form onSubmit={e => { e.preventDefault(); join.mutate(); }}><label htmlFor="nickname">Gamer nickname</label><input id="nickname" autoComplete="off" required minLength={2} maxLength={20} placeholder="e.g. QuantumQueen" value={nickname} onChange={e=>setNickname(e.target.value)}/><label>Choose your avatar</label><div className="avatar-picker">{avatars.map((a,i)=><button type="button" key={a} aria-label={a} aria-pressed={avatar===i} className={`avatar-choice ${avatar===i?'chosen':''}`} onClick={()=>setAvatar(i)}><AvatarIcon index={i}/>{avatar===i&&<Check size={11}/>}</button>)}</div>{join.error&&<p className="error-message" role="alert">{join.error.message}</p>}<button className="button-primary full-button" disabled={join.isPending}>{join.isPending?'Joining…':'Enter the room'}<ArrowRight size={17}/></button></form></DialogContent></Dialog>
    <Dialog open={selected!==null} onOpenChange={open=>{if(!open)setSelected(null);}}><DialogContent className="quest-dialog">{mission&&<><span className={`large-mission-icon ${mission.color}`}><MissionIcon index={selected??0} size={36}/></span><span className="eyebrow">MISSION 0{(selected??0)+1} · {mission.skill.toUpperCase()}</span><DialogTitle>{mission.title}</DialogTitle><DialogDescription>{mission.description}</DialogDescription><div className="mission-detail"><span><Timer size={17}/> Three timed challenges</span><span><Trophy size={17}/> Unlock the {mission.badge} badge</span><p>Your host will guide you through this mission. Join a room to take your first step.</p></div><button className="button-primary" onClick={()=>{setSelected(null);document.getElementById('room-code')?.focus();}}>Ready for the quest <ArrowRight size={17}/></button></>}</DialogContent></Dialog>
  </div>;
}
