import { createFileRoute, useNavigate, Link } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { ArrowRight, Users, Timer, ShieldCheck, Gamepad2, ArrowLeft, Check } from 'lucide-react';
import { Header, Footer } from '@/components/quest-brand';
import { supabase } from '@/integrations/supabase/client';
import { sessionSchema, saveSession } from '@/lib/quest';
export const Route = createFileRoute('/host')({ head:()=>({meta:[{title:'Host a game — SHE QUEST 2027'},{name:'description',content:'Create a live SHE QUEST room for your engineering team.'},{property:'og:title',content:'Host SHE QUEST 2027'},{property:'og:description',content:'Bring your team into the future.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}), component:Host });
function Host() {
  const navigate=useNavigate();
  const create=useMutation({mutationFn:async()=>{const {data,error}=await supabase.rpc('quest_create_room');if(error)throw new Error(error.message);return sessionSchema.parse(data);},onSuccess:s=>{saveSession(s);void navigate({to:'/room/$roomId',params:{roomId:s.room_id}});}});
  return <div className="page-container"><Header simple/><main className="host-create"><Link to="/" className="back-link"><ArrowLeft size={16}/> Back to the quest</Link><span className="large-mission-icon violet"><Gamepad2 size={38}/></span><span className="eyebrow">MISSION CONTROL</span><h1>Great futures<br/>start <span>together.</span></h1><p>Create your room. Invite your crew.<br/>Lead an unforgettable career adventure.</p><div className="host-create-card"><h2>You’re in control.</h2><div className="host-features"><span><Users size={19}/> Up to 50 individual players</span><span><Timer size={19}/> Shared clock with pause & resume</span><span><ShieldCheck size={19}/> Server-verified answers and XP</span><span><Check size={19}/> Live leaderboard & results export</span></div><button className="button-primary full-button" onClick={()=>create.mutate()} disabled={create.isPending}>{create.isPending?'Creating your room…':'Create game room'}<ArrowRight size={18}/></button>{create.error&&<p className="error-message" role="alert">{create.error.message}</p>}<p className="host-key-note">Your host access stays on this browser. Share the join link, not your browser access. No account needed.</p></div></main><Footer/></div>;
}
