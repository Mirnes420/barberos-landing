import { describe, expect, it } from 'vitest';
import { initialQueue, joinQueue, nextClient } from '@/lib/demo-queue';
describe('BarberOS demo queue', () => {
  it('gives a new client the next number and appends them after existing clients', () => {
    const state = joinQueue(initialQueue);
    expect(state.myTicket).toBe(17);
    expect(state.waiting).toEqual([15, 16, 17]);
  });
  it('does not admit a client while paused', () => {
    const paused = { ...initialQueue, paused: true };
    expect(joinQueue(paused)).toEqual(paused);
  });
  it('does not give the same client a second number', () => {
    const joined = joinQueue(initialQueue);
    expect(joinQueue(joined)).toEqual(joined);
  });
  it('calls the first waiting client and removes them from the waiting list', () => {
    expect(nextClient(initialQueue)).toEqual({ ...initialQueue, current: 15, waiting: [16] });
  });
  it('does not advance a paused or empty queue', () => {
    const paused = { ...initialQueue, paused: true };
    const empty = { ...initialQueue, waiting: [] };
    expect(nextClient(paused)).toEqual(paused);
    expect(nextClient(empty)).toEqual(empty);
  });
});
