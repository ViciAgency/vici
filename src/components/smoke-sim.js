// A small smoke simulation (Jos Stam's "stable fluids"). The flow is worked out
// on a coarse grid, one speed every `cell` px, and it carries the smoke on a
// finer one with a value for every dot that gets drawn. Positions are in px and
// speeds in px per second. A step only works on the part that has smoke in it
// and the air just around that, so a short trail costs very little.
//
// rise    how fast smoke speeds up on its way up
// swirl   how strongly small swirls are kept alive
// drift   how strongly the air wanders on its own
// slow    how quickly the air comes to rest
// fade    how quickly thick smoke thins out
// thin    how quickly the last haze disappears
export function makeSmoke(w, h, { dot, cell, rise, swirl, drift, slow, fade, thin }) {
  // The flow, with a border of still air around it.
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const W = cols + 2;
  const make = () => new Float32Array(W * (rows + 2));
  let u = make();
  let v = make();
  let u2 = make();
  let v2 = make();
  const press = make();
  const div = make();
  const curl = make();
  const weight = make(); // how much smoke there is in each cell

  // The smoke, one value for every dot.
  const across = Math.floor(w / dot);
  const down = Math.floor(h / dot);
  const left = (w - (across - 1) * dot) / 2;
  const top = (h - (down - 1) * dot) / 2;
  let smoke = new Float32Array(across * down);
  let smoke2 = new Float32Array(across * down);
  const share = (dot * dot) / (cell * cell);

  // For every column and row of dots: the cell before it, and how far past it.
  const spread = (count, start) => {
    const at = Float32Array.from({ length: count }, (_, k) => (start + k * dot) / cell + 0.5);
    return [Int32Array.from(at, Math.floor), at.map((n) => n % 1)];
  };
  const [colCell, colPart] = spread(across, left);
  const [rowCell, rowPart] = spread(down, top);

  // The part with smoke, in columns and rows of dots. Empty while c0 > c1.
  let c0, c1, r0, r1;
  const nothing = () => {
    c0 = across;
    c1 = -1;
    r0 = down;
    r1 = -1;
  };
  nothing();

  // The same part in cells, with some air around it.
  let x0, x1, y0, y1;
  const AIR = 4;

  // The flow carries itself along.
  const carryFlow = (dt) => {
    const f = dt / cell;
    const maxX = cols + 0.99;
    const maxY = rows + 0.99;
    u2.fill(0);
    v2.fill(0);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const k = x + y * W;
        let fx = x - f * u[k];
        let fy = y - f * v[k];
        fx = fx < 0 ? 0 : fx > maxX ? maxX : fx;
        fy = fy < 0 ? 0 : fy > maxY ? maxY : fy;
        const cx = fx | 0;
        const cy = fy | 0;
        const sx = fx - cx;
        const sy = fy - cy;
        const a = cx + cy * W;
        const p = (1 - sx) * (1 - sy);
        const q = sx * (1 - sy);
        const r = (1 - sx) * sy;
        const s = sx * sy;
        u2[k] = p * u[a] + q * u[a + 1] + r * u[a + W] + s * u[a + W + 1];
        v2[k] = p * v[a] + q * v[a + 1] + r * v[a + W] + s * v[a + W + 1];
      }
    }
    [u, u2, v, v2] = [u2, u, v2, v];
  };

  // Swirls, rising smoke, and air that wanders a little on its own.
  const push = (dt, t) => {
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const k = x + y * W;
        curl[k] = 0.5 * (v[k + 1] - v[k - 1] - u[k + W] + u[k - W]);
      }
    }
    const keep = Math.exp(-slow * dt);
    const a = (6.2832 / 520) * cell;
    const b = (6.2832 / 210) * cell;
    const go = drift * dt;
    for (let x = x0; x <= x1; x++) {
      const sx1 = Math.sin(x * a + t * 0.33) * go;
      const cx1 = Math.cos(x * a + t * 0.33) * go;
      const sx2 = Math.sin(x * b - t * 0.6 + 2) * go * 0.8;
      const cx2 = Math.cos(x * b - t * 0.6 + 2) * go * 0.8;
      wanderX.set([sx1, cx1, sx2, cx2], x * 4);
    }
    for (let y = y0; y <= y1; y++) {
      const sy1 = Math.sin(y * a + t * 0.21);
      const cy1 = Math.cos(y * a + t * 0.21);
      const sy2 = Math.sin(y * b + t * 0.52 + 1);
      const cy2 = Math.cos(y * b + t * 0.52 + 1);
      for (let x = x0; x <= x1; x++) {
        const k = x + y * W;
        const gx = Math.abs(curl[k + 1]) - Math.abs(curl[k - 1]);
        const gy = Math.abs(curl[k + W]) - Math.abs(curl[k - W]);
        const c = (curl[k] * swirl * dt) / (Math.sqrt(gx * gx + gy * gy) + 1e-3);
        const n = x * 4;
        u[k] = u[k] * keep + gy * c + wanderX[n] * cy1 + wanderX[n + 2] * cy2;
        v[k] =
          v[k] * keep -
          gx * c -
          weight[k] * rise * dt -
          wanderX[n + 1] * sy1 -
          wanderX[n + 3] * sy2;
      }
    }
  };
  const wanderX = new Float32Array(W * 4);

  // Even out the pressure, so the flow swirls instead of piling up. It starts
  // from the last answer, so a few rounds are enough. Returns the top speed.
  const evenOut = () => {
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const k = x + y * W;
        div[k] = -0.5 * (u[k + 1] - u[k - 1] + v[k + W] - v[k - W]);
      }
    }
    for (let n = 0; n < 7; n++) {
      for (let y = y0; y <= y1; y++) {
        let k = x0 + y * W;
        let before = press[k - 1];
        for (const end = x1 + y * W; k <= end; k++) {
          before = (div[k] + before + press[k + 1] + press[k - W] + press[k + W]) * 0.25;
          press[k] = before;
        }
      }
    }
    let fastest = 0;
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const k = x + y * W;
        u[k] -= 0.5 * (press[k + 1] - press[k - 1]);
        v[k] -= 0.5 * (press[k + W] - press[k - W]);
        fastest = Math.max(fastest, Math.abs(u[k]), Math.abs(v[k]));
      }
    }
    return fastest;
  };

  // The flow carries the smoke along, at most `far` dots.
  const carrySmoke = (dt, far) => {
    const keep = Math.exp(-fade * dt);
    const less = thin * dt;
    const f = dt / dot;
    const fromCol = Math.max(0, c0 - far);
    const toCol = Math.min(across - 1, c1 + far);
    const fromRow = Math.max(0, r0 - far);
    const toRow = Math.min(down - 1, r1 + far);
    nothing();
    weight.fill(0);
    smoke2.fill(0);
    for (let row = fromRow; row <= toRow; row++) {
      const line = rowCell[row] * W;
      const sy = rowPart[row];
      for (let col = fromCol; col <= toCol; col++) {
        const a = colCell[col] + line;
        const sx = colPart[col];
        const p = (1 - sx) * (1 - sy);
        const q = sx * (1 - sy);
        const r = (1 - sx) * sy;
        const s = sx * sy;
        const fx = col - f * (p * u[a] + q * u[a + 1] + r * u[a + W] + s * u[a + W + 1]);
        const fy = row - f * (p * v[a] + q * v[a + 1] + r * v[a + W] + s * v[a + W + 1]);
        if (fx < 0 || fy < 0 || fx >= across - 1 || fy >= down - 1) continue;
        const cx = fx | 0;
        const cy = fy | 0;
        const tx = fx - cx;
        const ty = fy - cy;
        const b = cx + cy * across;
        const here =
          (1 - tx) * ((1 - ty) * smoke[b] + ty * smoke[b + across]) +
          tx * ((1 - ty) * smoke[b + 1] + ty * smoke[b + across + 1]);
        const now = here * keep - less;
        if (now <= 0) continue;
        smoke2[col + row * across] = now;
        weight[a + (sx < 0.5 ? 0 : 1) + (sy < 0.5 ? 0 : W)] += now * share;
        if (col < c0) c0 = col;
        if (col > c1) c1 = col;
        if (row < r0) r0 = row;
        r1 = row;
      }
    }
    [smoke, smoke2] = [smoke2, smoke];
  };

  // Calls `add(cell, dx, dy)` for every cell within `reach` of (x, y).
  const around = (x, y, reach, add) => {
    const l = Math.max(1, Math.ceil((x - reach) / cell + 0.5));
    const r = Math.min(cols, Math.floor((x + reach) / cell + 0.5));
    const t = Math.max(1, Math.ceil((y - reach) / cell + 0.5));
    const b = Math.min(rows, Math.floor((y + reach) / cell + 0.5));
    for (let row = t; row <= b; row++) {
      for (let col = l; col <= r; col++) {
        add(col + row * W, (col - 0.5) * cell - x, (row - 0.5) * cell - y);
      }
    }
  };

  // Adds `much(distance)` smoke to every dot within `reach` of (x, y). The more
  // there already is, the less is added, so it never becomes a solid blob.
  const add = (x, y, reach, much) => {
    const l = Math.max(0, Math.ceil((x - reach - left) / dot));
    const r = Math.min(across - 1, Math.floor((x + reach - left) / dot));
    const t = Math.max(0, Math.ceil((y - reach - top) / dot));
    const b = Math.min(down - 1, Math.floor((y + reach - top) / dot));
    if (l > r || t > b) return;
    for (let row = t; row <= b; row++) {
      for (let col = l; col <= r; col++) {
        const k = col + row * across;
        const d = Math.hypot(left + col * dot - x, top + row * dot - y);
        smoke[k] += much(d) * Math.max(0, 1 - smoke[k]);
      }
    }
    c0 = Math.min(c0, l);
    c1 = Math.max(c1, r);
    r0 = Math.min(r0, t);
    r1 = Math.max(r1, b);
  };

  return {
    across,
    down,
    left,
    top,
    // How much smoke each dot has. A new array after every step.
    get dots() {
      return smoke;
    },
    // The first and last row with smoke, or null when there is none.
    get rows() {
      return c0 > c1 ? null : [r0, r1];
    },
    // Add speed (du, dv) and smoke around (x, y).
    puff(x, y, du, dv, amount, radius) {
      const wide = Math.max(radius, cell);
      around(x, y, wide * 2.2, (k, dx, dy) => {
        const g = Math.exp(-(dx * dx + dy * dy) / (wide * wide));
        u[k] += du * g;
        v[k] += dv * g;
      });
      add(x, y, radius * 2.2, (d) => amount * Math.exp(-(d * d) / (radius * radius)));
    },
    // A push outwards from (x, y) in every direction, and a ring of smoke.
    burst(x, y, speed, amount, radius) {
      const ring = (d, soft) => Math.exp(-((d - radius) ** 2) / (radius * radius * soft));
      around(x, y, radius * 3, (k, dx, dy) => {
        const d = Math.hypot(dx, dy) || 1;
        u[k] += (dx / d) * ring(d, 1) * speed;
        v[k] += (dy / d) * ring(d, 1) * speed;
      });
      add(x, y, radius * 2.4, (d) => amount * ring(d, 0.3));
    },
    step(dt, t) {
      if (c0 > c1) return;
      x0 = Math.max(1, colCell[c0] - AIR);
      x1 = Math.min(cols, colCell[c1] + AIR);
      y0 = Math.max(1, rowCell[r0] - AIR);
      y1 = Math.min(rows, rowCell[r1] + AIR);
      carryFlow(dt);
      push(dt, t);
      const fastest = evenOut();
      carrySmoke(dt, Math.ceil((fastest * dt) / dot) + 1);
      // The last smoke is gone: the air comes to rest too.
      if (c0 > c1) for (const all of [u, v, press]) all.fill(0);
    },
  };
}
