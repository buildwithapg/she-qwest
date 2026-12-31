import { z } from 'zod';

export const missions = [
  { title: 'The Power Move', skill: 'Leadership instincts', description: 'Lead with confidence. Navigate tough conversations and make the moves that matter.', icon: 'crown', color: 'violet', badge: 'Power Player' },
  { title: 'AI or Never', skill: 'Future readiness', description: 'Meet what’s next. Explore AI, challenge the status quo, and engineer your future.', icon: 'cpu', color: 'cyan', badge: 'Future Ready' },
  { title: 'Break the Pattern', skill: 'Critical thinking', description: 'Look beyond the obvious. Spot hidden biases and turn assumptions into insights.', icon: 'scan', color: 'pink', badge: 'Pattern Breaker' },
  { title: 'The Impossible Choice', skill: 'Decision making', description: 'No easy answers. Balance people, risk, and innovation when the stakes are high.', icon: 'scale', color: 'amber', badge: 'Decision Maker' },
  { title: 'Unlock Your Superpower', skill: 'Personal discovery', description: 'Find your edge. Discover the unique strengths that make you a force for the future.', icon: 'sparkles', color: 'mint', badge: 'Self Explorer' },
] as const;
export const avatars = ['Orbit', 'Nova', 'Pulse', 'Prism', 'Flare', 'Spark'];
export const sessionSchema = z.object({ room_id: z.string().uuid(), token: z.string().uuid(), role: z.enum(['host', 'player']) });
export type Session = z.infer<typeof sessionSchema>;
export const answerSchema = z.object({ question_index: z.number(), option: z.number(), xp: z.number() });
export type Answer = z.infer<typeof answerSchema>;
export const snapshotSchema = z.object({
  room: z.object({ id: z.string(), status: z.enum(['lobby','active','paused','finished']), question_index: z.number(), deadline: z.string().nullable(), remaining_seconds: z.number(), revision: z.number() }),
  code: z.string(), is_host: z.boolean(), server_now: z.string(),
  question: z.object({ prompt: z.string(), options: z.array(z.string()), mission: z.number(), question_index: z.number() }).nullable(),
  players: z.array(z.object({ id: z.string(), nickname: z.string(), avatar: z.number(), xp: z.number(), answered: z.number() })),
  me: z.object({ id: z.string(), nickname: z.string(), avatar: z.number(), xp: z.number(), answers: z.array(answerSchema) }).nullable(),
});
export type Snapshot = z.infer<typeof snapshotSchema>;
export function saveSession(session: Session) {
  localStorage.setItem(`quest-session-${session.room_id}`, JSON.stringify(session));
  localStorage.setItem('quest-last-room', session.room_id);
}
export function readSession(room: string): Session | null {
  try { return sessionSchema.parse(JSON.parse(localStorage.getItem(`quest-session-${room}`) ?? 'null')); } catch { return null; }
}
export function earnedBadges(answers: Answer[]) {
  return missions.filter((_, mission) => new Set(answers.filter(a => Math.floor(a.question_index / 3) === mission).map(a => a.question_index)).size === 3).map(m => m.badge);
}
const profiles = [
  { name: 'The Visionary', line: 'You turn uncertainty into direction.', description: 'Your strength is seeing the bigger picture and helping people move toward it. Give your vision space, invite other perspectives, and turn possibility into a shared plan.' },
  { name: 'The Innovator', line: 'You see what’s next before it arrives.', description: 'Curiosity is your advantage. You explore possibilities and build new approaches. Pair your imagination with small experiments and bring others along for the discovery.' },
  { name: 'The Strategist', line: 'You find the insight that changes everything.', description: 'You look beneath the surface, question assumptions, and connect the evidence. Share your thinking early and use your analytical strength to make complex choices clearer.' },
  { name: 'The Catalyst', line: 'You bring out the extraordinary in others.', description: 'You build trust, connect people, and create momentum through collaboration. Use that strength to make room for different voices while protecting your own energy.' },
];
export function strengthsProfile(answers: Answer[]) {
  const discovery = answers.filter(a => a.question_index >= 12 && a.question_index <= 14);
  if (discovery.length < 3) return null;
  const counts = [0,0,0,0];
  discovery.forEach(a => { if (a.option >= 0 && a.option < 4) counts[a.option] = (counts[a.option] ?? 0) + 1; });
  const index = counts.indexOf(Math.max(...counts));
  return profiles[index] ?? profiles[0]!;
}
export function remainingTime(snapshot: Snapshot, now: number, offset: number) {
  if (snapshot.room.status === 'paused') return Math.ceil(snapshot.room.remaining_seconds);
  if (!snapshot.room.deadline || snapshot.room.status !== 'active') return 0;
  return Math.max(0, Math.ceil((Date.parse(snapshot.room.deadline) - now - offset) / 1000));
}
export function csvCell(value: string | number) {
  const safe = typeof value === 'string' && /^[=+\-@\t\r]/.test(value) ? `'${value}` : String(value);
  return `"${safe.replaceAll('"', '""')}"`;
}
export function exportResults(snapshot: Snapshot) {
  const rows = [['Rank','Nickname','XP','Answered'], ...snapshot.players.map((p,i) => [i+1,p.nickname,p.xp,p.answered])];
  const blob = new Blob(['\ufeff'+rows.map(row => row.map(v => csvCell(v)).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download=`she-quest-${snapshot.code}-results.csv`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url),30000);
}
