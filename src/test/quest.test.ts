import { describe,it,expect } from 'vitest';
import { earnedBadges, strengthsProfile, csvCell, remainingTime, type Snapshot } from '@/lib/quest';
describe('Quest rules',()=>{
 it('unlocks a badge only after all three mission challenges',()=>{const a=[0,1].map(question_index=>({question_index,option:0,xp:0}));expect(earnedBadges(a)).toEqual([]);expect(earnedBadges([...a,{question_index:2,option:0,xp:0}])).toEqual(['Power Player']);});
 it('does not count a repeated challenge as mission completion',()=>{expect(earnedBadges([0,0,1].map(question_index=>({question_index,option:0,xp:100})))).toEqual([]);});
 it('requires all three discovery answers for a profile',()=>{expect(strengthsProfile([{question_index:12,option:1,xp:100}])).toBeNull();});
 it('reflects the most frequent discovery strength rather than XP',()=>{expect(strengthsProfile([12,13,14].map((question_index,i)=>({question_index,option:i===0?0:2,xp:100})))?.name).toBe('The Strategist');});
 it('freezes the shared timer while paused',()=>{const s={room:{status:'paused',remaining_seconds:20.3}} as Snapshot;expect(remainingTime(s,999999,40)).toBe(21);});
 it('closes the shared timer at the deadline with server offset',()=>{const s={room:{status:'active',deadline:new Date(100000).toISOString()}} as Snapshot;expect(remainingTime(s,80000,5000)).toBe(15);expect(remainingTime(s,110000,5000)).toBe(0);});
 it('prevents nicknames from becoming spreadsheet formulas',()=>{expect(csvCell('=1+1')).toBe('"\'=1+1"');expect(csvCell('Nova')).toBe('"Nova"');});
});
