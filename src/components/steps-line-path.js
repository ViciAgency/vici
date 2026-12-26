// The shape of the line in steps-line.js: a tangle that loosens into loops, then waves,
// and runs straight from "Launch" on. It's worked out for the space there is:
// `along` runs past the steps, `across` swings to both sides of the middle, so
// the same line works across the page and down it.

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
// 0 before `from`, 1 after `to`, and a soft S in between.
const ease = (v, from, to) => {
  const t = clamp((v - from) / (to - from));
  return t * t * (3 - 2 * t);
};

// starts: where each step begins, end: where the line stops, swing: the widest
// swing to one side. All in px. Returns [along, across] points.
export function linePoints(starts, end, swing) {
  // 1.5 → halfway through "Quote", in px. The steps can differ in length.
  const px = (step) => {
    const i = clamp(Math.floor(step), 0, starts.length - 2);
    return starts[i] + (starts[i + 1] - starts[i]) * (step - i);
  };
  const first = swing / (starts[1] - starts[0]); // the swing, in steps
  // Turns the pen makes in the tangle before it gets going. Fewer when it's
  // small, or it fills up into a blot.
  const tangle = swing < 50 ? 4.4 : 6.2;
  // Steps per turn after that. On phones the steps are far apart for such a
  // small swing: going slower there keeps the loops round.
  const speed = Math.min(0.74, first * 2.6);
  const points = [];
  let tilt = 0.5;
  let side = 0;
  let open = null; // where in its turn the pen was when the loops opened up
  for (let turn = 0; ; turn += 1 / 20) {
    // Where the pen is among the steps: it hangs around in the tangle, then
    // picks up speed and keeps it.
    const away = Math.log1p(Math.exp((turn - tangle) * 2.2)) / 2.2;
    const step = first + 0.042 * turn + speed * away;
    if (step >= 4) break;
    const wild = 1 - ease(turn, tangle - 2.2, tangle + 0.3);
    const size = swing * ease(turn, -0.5, 0.7) * (1 - ease(step, 0.45, 3.9)) ** 1.1;
    // In the tangle every turn is a flattened circle, tilted another way.
    const flat = 1 - wild * (0.5 + 0.26 * Math.sin(turn * 2.1 + 0.4));
    tilt += (wild * 1.24) / 20;
    const x = Math.cos(turn * TAU);
    const y = Math.sin(turn * TAU) * flat;
    // Past "Quote" the pen only goes up and down, so the loops become waves.
    // It changes over on the side where it's moving forward: on the other side
    // it goes back a little, and stopping halfway there leaves a corner.
    const phase = turn * TAU + tilt;
    const now = Math.sin(phase);
    if (open === null && step > 1.05 && side >= 0 && now < 0) open = phase;
    side = now;
    const loops = open === null ? 1 : 1 - ease(phase, open, open + Math.PI * 1.4);
    points.push([
      px(step) + size * loops * (x * Math.cos(tilt) - y * Math.sin(tilt)),
      size * (x * Math.sin(tilt) + y * Math.cos(tilt)),
    ]);
  }
  // Straight from here to the end.
  const calm = points.at(-1)[0];
  points.push([calm + (end - calm) / 2, 0], [end, 0]);
  return points;
}

// A smooth path through the points (Catmull-Rom, as cubic curves).
// `down` turns the line on its side, for the list on phones.
export function linePath(points, down = false) {
  const n = (v) => Math.round(v * 10) / 10;
  const xy = ([a, c]) => (down ? `${n(c)} ${n(a)}` : `${n(a)} ${n(c)}`);
  let d = `M${xy(points[0])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const [p1, p2] = [points[i], points[i + 1]];
    const p3 = points[Math.min(i + 2, points.length - 1)];
    // Near the long straight end the neighbours are far apart: go straight.
    const k = i >= points.length - 3 ? 0 : 1 / 6;
    d += `C${xy([p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k])} ${xy([p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k])} ${xy(p2)}`;
  }
  return d;
}
