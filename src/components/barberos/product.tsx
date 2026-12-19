import { Link } from '@tanstack/react-router';
import { ArrowRight, Check, Clock3, Scissors, Users, Wifi } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { initialQueue, type QueueState } from '@/lib/demo-queue';

export function Brand({ footer = false }: { footer?: boolean }) {
  return <Link to="/" className={`brand ${footer ? 'brand-footer' : ''}`} aria-label="BarberOS početna"><span className="brand-symbol"><Scissors size={19} strokeWidth={1.8} /></span><span>Barber<span className="brand-os">OS</span></span>{!footer && <span className="by-red">by Red.ba</span>}</Link>;
}

export function Onboarding({ children = 'Dodaj svoj salon', className = 'button button-outline' }: { children?: React.ReactNode; className?: string }) {
  return <Dialog><DialogTrigger asChild><button className={className}>{children}<ArrowRight size={17} /></button></DialogTrigger><DialogContent className="onboarding-dialog"><span className="eyebrow">BARBEROS ZA TVOJ SALON</span><DialogTitle className="dialog-title">Manje haosa.<br />Više dobrih frizura.</DialogTitle><DialogDescription>Prijava salona i plaćanje putem Whopa još nisu povezani. U ovoj demo verziji ne naplaćujemo ništa i ne prikupljamo podatke o salonu.</DialogDescription><div className="onboarding-note"><Check size={18} /><span>U međuvremenu, isprobaj red iz ugla klijenta i frizera.</span></div><Link to="/studio-05" className="button button-copper">Otvori demo salona<ArrowRight size={17} /></Link></DialogContent></Dialog>;
}

export function QueueCard({ state = initialQueue, compact = false }: { state?: QueueState; compact?: boolean }) {
  return <div className={`queue-card ${compact ? 'queue-card-compact' : ''}`}>
    <div className="queue-top"><div><span className="queue-kicker">BARBEROS / LIVE RED</span><h3>Studio 05<span>Barbershop</span></h3></div><span className="live-badge"><i />{state.paused ? 'Pauza' : 'Uživo'}<Wifi size={12} /></span></div>
    <div className="barber-row"><span className="barber-avatar">M<span /></span><div><strong>Mirza</strong><span>Tvoj frizer</span></div><span className="open-status"><i />{state.paused ? 'Na pauzi' : 'Otvoren'}</span></div>
    <div className="chair-ticket"><div className="ticket-heading"><span><Scissors size={14} />TRENUTNO NA STOLICI</span><span className="ticket-dots">•••</span></div><div className="ticket-number">#{state.current}<span>Šišanje + brada</span></div><div className="ticket-progress"><span /></div><div className="ticket-bottom"><span>Dobro šišanje se ne požuruje.</span><Clock3 size={14} /></div></div>
    <div className="waiting-heading"><span>SLJEDEĆI U REDU</span><span>{state.waiting.length} klijenta</span></div>
    {state.waiting.slice(0, 3).map((ticket, index) => <div className="waiting-row" key={ticket}><strong>#{ticket}</strong><div><span>{index === 0 ? 'Sljedeći na redu' : 'U redu čekanja'}</span><small>{index === 0 ? 'Šišanje' : 'Šišanje + brada'}</small></div><span className="waiting-time">~{10 + index * 15} min</span></div>)}
    {state.waiting.length === 0 && <div className="empty-queue">Nema klijenata u redu.</div>}
    <div className="queue-footer"><span><Users size={15} />Procijenjeno čekanje</span><strong>~{state.waiting.length * 12 + (state.waiting.length ? 1 : 0)} min</strong></div>
    <div className="queue-powered"><span className="tiny-dot" />Red se ažurira uživo<span>powered by BarberOS</span></div>
  </div>;
}
