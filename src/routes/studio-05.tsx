import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Check, Pause, Play, RotateCcw, Scissors } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Brand, QueueCard } from '@/components/barberos/product';
import { initialQueue, joinQueue, nextClient, readQueue, saveQueue, type QueueState } from '@/lib/demo-queue';

export const Route = createFileRoute('/studio-05')({ head: () => ({ meta: [
  { title: 'Studio 05 — BarberOS interaktivni demo' },
  { name: 'description', content: 'Isprobaj BarberOS: uzmi demo broj i pozovi sljedećeg klijenta. Bez stvarne rezervacije.' },
  { property: 'og:title', content: 'Studio 05 — BarberOS demo' },
  { property: 'og:description', content: 'Pogledaj kako BarberOS red radi za klijente i frizere.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
] }), component: StudioDemo });
function StudioDemo() {
  const [state, setState] = useState(initialQueue);
  const [ready, setReady] = useState(false);
  useEffect(() => { setState(readQueue()); setReady(true); }, []);
  function update(next: QueueState) { setState(next); saveQueue(next); }
  const position = state.myTicket === null ? -1 : state.waiting.indexOf(state.myTicket);
  return <div className="demo-page"><header className="site-header"><div className="container navbar"><Brand /><Link to="/" className="back-link"><ArrowLeft size={16} />Nazad na BarberOS</Link></div></header><main className="container demo-main" data-testid={ready ? 'demo-ready' : 'demo-loading'}><span className="hero-eyebrow"><span className="tiny-dot" />INTERAKTIVNI DEMO</span><h1>Dobro došao u Studio 05.</h1><p className="demo-intro">Isprobaj obje strane jednog mirnijeg radnog dana.</p><div className="demo-notice">Ovo je demo salon. Brojevi se čuvaju samo u ovom pregledniku — ne rezervišeš stvarno šišanje. Prikaz vremena i usluga je ilustrativan.</div><div className="demo-grid"><QueueCard state={state} compact /><div className="demo-controls"><section className="demo-panel"><span className="eyebrow">01 / IZ UGLA KLIJENTA</span><h2>Uzmi svoj broj.</h2><p>Mirza · Šišanje + brada</p>{state.myTicket === null ? <><div className="demo-service"><Scissors size={20} /><span>Šišanje + brada<small>Demo usluga · 45 min</small></span><Check size={18} /></div><button className="button button-copper" disabled={!ready || state.paused} onClick={() => update(joinQueue(state))}>Uzmi demo broj<ArrowRight size={17} /></button>{state.paused && <p className="demo-status">Red je na pauzi. Frizer ga može ponovo otvoriti ispod.</p>}</> : <div className="my-ticket" role="status"><span>TVOJ DEMO BROJ</span><strong>#{state.myTicket}</strong><p>{state.current === state.myTicket ? 'Ti si na redu! Mirza te čeka.' : position >= 0 ? `Tvoja pozicija u redu: ${position + 1}` : 'Tvoje demo šišanje je završeno.'}</p><small>Bez čekanja u salonu.</small></div>}</section><section className="demo-panel"><span className="eyebrow">02 / IZ UGLA FRIZERA</span><h2>Ti vodiš glavnu riječ.</h2><p>Isprobaj kako izgleda upravljanje redom.</p><button className="button button-copper" disabled={!ready || state.paused || state.waiting.length === 0} onClick={() => update(nextClient(state))}>Pozovi sljedećeg<ArrowRight size={17} /></button><button className="button button-demo-outline" disabled={!ready} onClick={() => update({ ...state, paused: !state.paused })}>{state.paused ? <Play size={15} /> : <Pause size={15} />}{state.paused ? 'Nastavi red' : 'Pauziraj red'}</button></section><button className="reset-demo" disabled={!ready} onClick={() => update({ ...initialQueue, waiting: [...initialQueue.waiting] })}><RotateCcw size={14} />Počni demo ispočetka</button></div></div></main><footer className="demo-footer">BarberOS · Red.ba — Tvoj salon. Red uživo.</footer></div>;
}
