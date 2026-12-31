import { Crown, Cpu, ScanLine, Scale, Sparkles, Orbit, Zap, Diamond, Flame, Radio } from 'lucide-react';
export function MissionIcon({ index, size = 25 }: { index: number; size?: number }) { const icons = [Crown,Cpu,ScanLine,Scale,Sparkles]; const Icon = icons[index] ?? Sparkles; return <Icon size={size} strokeWidth={1.5}/>; }
export function AvatarIcon({ index, size = 24 }: { index: number; size?: number }) { const icons = [Orbit,Sparkles,Radio,Diamond,Flame,Zap]; const Icon = icons[index] ?? Orbit; return <Icon size={size} strokeWidth={1.7}/>; }
