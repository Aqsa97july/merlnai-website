export const LOOM_INPUTS = ['call', 'chat', 'form', 'order'] as const;
export const LOOM_OUTCOMES = ['booked', 'qualified', 'quoted', 'updated'] as const;

export type LoomInput = typeof LOOM_INPUTS[number];
export interface LoomEvent {
  id: number;
  input: LoomInput;
  outcome: number;
  startedAt: number;
  duration: number;
  line: string;
  origin?: { x: number; y: number };
}

export const makeLoomEvent = (id: number, line: string, outcome?: number, now = performance.now(), origin?: { x: number; y: number }): LoomEvent => ({
  id,
  input: LOOM_INPUTS[Math.floor(Math.random() * LOOM_INPUTS.length)],
  outcome: outcome ?? Math.floor(Math.random() * LOOM_OUTCOMES.length),
  startedAt: now,
  duration: 2100,
  line,
  origin,
});

export const eventProgress = (event: LoomEvent, now = performance.now()) => Math.min(1, Math.max(0, (now - event.startedAt) / event.duration));
export const nextEventDelay = () => 4000 + Math.random() * 3000;
export const closestOutcome = (x: number, y: number, points: Array<{ x: number; y: number }>) => {
  let closest = 0, distance = Number.POSITIVE_INFINITY;
  points.forEach((point, index) => {
    const next = Math.hypot(point.x - x, point.y - y);
    if (next < distance) { distance = next; closest = index; }
  });
  return closest;
};

// Seven curves twist together around the AI center, then separate into four deliberate output lanes.
export const ribbonPoint = (ribbon: number, step: number, width: number, height: number, phase = 0) => {
  const t = step;
  const inputY = height * (.28 + (ribbon % 4) * .145);
  const outputY = height * (.3 + (ribbon % 4) * .14);
  const middle = height * (.47 + Math.sin(ribbon * 1.71 + phase) * .13);
  const chaos = Math.sin(t * 10 + ribbon * 2.2 + phase) * (1 - Math.min(1, Math.abs(t - .5) * 2)) * height * .11;
  const x = width * (.22 + .75 * t);
  const y = t < .53
    ? inputY + (middle - inputY) * (t / .53) + chaos
    : middle + (outputY - middle) * ((t - .53) / .47) + chaos * .08;
  return { x, y };
};

export const quadratic = (a: number, b: number, c: number, t: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
