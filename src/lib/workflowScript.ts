import type { TempoTick } from './tempo';

export const IGNITION_END_STEP = 10;
export const INPUT_OUTPUT = [0, 1, 2, 3] as const;
const ORDER = [2, 0, 3, 1] as const;

export interface WorkflowAction {
  inputs: number[];
  outputs: number[];
  rush: boolean;
  swirl: boolean;
  ignitionComplete: boolean;
}

/** Stable seeded order keeps every render deterministic and every event on a half-beat. */
export function workflowAction(tick: TempoTick): WorkflowAction {
  const { step } = tick;
  if (step <= IGNITION_END_STEP) {
    const inputAt = new Map([[3, 0], [5, 1], [7, 2], [9, 3]]);
    const outputAt = new Map([[4, 0], [6, 1], [8, 2], [10, 3]]);
    return {
      inputs: inputAt.has(step) ? [inputAt.get(step)!] : [],
      outputs: outputAt.has(step) ? [outputAt.get(step)!] : [],
      rush: step === 8,
      swirl: false,
      ignitionComplete: step === IGNITION_END_STEP,
    };
  }

  if (tick.half === 1) return { inputs: [], outputs: [], rush: false, swirl: false, ignitionComplete: false };
  const loopBeat = Math.floor((step - IGNITION_END_STEP) / 2);
  const rush = loopBeat > 0 && loopBeat % 8 === 7;
  const swirl = loopBeat > 0 && loopBeat % 16 === 15;
  const index = ORDER[loopBeat % ORDER.length];
  const outputBeat = loopBeat - 2;
  const outputRush = outputBeat >= 0 && outputBeat % 8 === 7;
  const outputIndex = outputBeat >= 0 ? ORDER[outputBeat % ORDER.length] : -1;
  return {
    inputs: rush ? [...INPUT_OUTPUT] : [index],
    outputs: outputRush ? [...INPUT_OUTPUT] : outputIndex >= 0 ? [outputIndex] : [],
    rush, swirl, ignitionComplete: false,
  };
}

export function seededServiceOrder(length: number, seed = 0x4d45524c) {
  const order = Array.from({ length }, (_, index) => index);
  let state = seed >>> 0;
  const random = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 0x100000000; };
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
