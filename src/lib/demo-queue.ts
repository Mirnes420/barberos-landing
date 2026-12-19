export type QueueState = { current: number; waiting: number[]; paused: boolean; myTicket: number | null };
export const initialQueue: QueueState = { current: 14, waiting: [15, 16], paused: false, myTicket: null };
const storageKey = 'barberos-demo-queue-v1';
export function joinQueue(state: QueueState): QueueState {
  if (state.paused || state.myTicket !== null) return state;
  const ticket = Math.max(state.current, ...state.waiting) + 1;
  return { ...state, waiting: [...state.waiting, ticket], myTicket: ticket };
}
export function nextClient(state: QueueState): QueueState {
  const next = state.waiting[0];
  if (state.paused || next === undefined) return state;
  return { ...state, current: next, waiting: state.waiting.slice(1) };
}
export function readQueue(): QueueState {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return initialQueue;
    const data: unknown = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return initialQueue;
    const value = data as Record<string, unknown>;
    if (Number.isInteger(value['current']) && Array.isArray(value['waiting']) && value['waiting'].every((n: unknown) => Number.isInteger(n)) && typeof value['paused'] === 'boolean' && (value['myTicket'] === null || Number.isInteger(value['myTicket']))) return data as QueueState;
  } catch { /* The demo still works when storage is unavailable. */ }
  return initialQueue;
}
export function saveQueue(state: QueueState) {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Storage can be disabled. */ }
}
