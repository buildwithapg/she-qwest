import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Sparkles } from 'lucide-react';
export function Brand() { return <Link to="/" className="brand" aria-label="SHE QUEST 2027 home"><span className="brand-symbol"><Sparkles size={23}/></span><span>SHE<span className="brand-quest">QUEST</span><small>2027</small></span></Link>; }
export function Header({ simple = false }: { simple?: boolean }) { return <header className="site-header"><Brand/>{!simple && <nav aria-label="Main navigation"><a href="#missions">The missions</a><a href="#how-to-play">How to play</a><Link to="/host">Host a game <ArrowUpRight size={14}/></Link></nav>}<span className="online"><i/> SYSTEM ONLINE</span></header>; }
export function Footer() { return <footer className="site-footer"><Brand/><span>Built for the women building what’s next.</span><span className="footer-note">YOUR FUTURE. YOUR MOVE.</span></footer>; }
