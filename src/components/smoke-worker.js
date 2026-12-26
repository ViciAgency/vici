// Works out and draws the smoke behind the hero in a thread of its own, so
// scrolling and clicking never wait for it. hero-smoke.js sends it the canvas,
// where the text is, and what the cursor does.
import { makeSmoke } from "./smoke-sim";

// From a thin haze to thick smoke, and the settings explained in smoke-sim.js.
const SHADES = [0x2b1b06, 0x472c06, 0x6b4005, 0x945606, 0xc47106, 0xff9505, 0xffad3b, 0xffc97a];
const FLOW = { rise: 450, drift: 45, swirl: 10, slow: 0.9, fade: 0.4, thin: 0.025 };

// The graphics chip draws every dot as a point: the more smoke, the bigger.
const VERTEX = `
  attribute vec3 spot; // where it is, and how big it may get
  attribute float amount; // how much smoke it has
  uniform float biggest;
  uniform float smallest;
  uniform vec3 shades[8];
  varying float radius;
  varying vec3 shade;
  void main() {
    float thick = sqrt(clamp(amount, 0.0, 1.0));
    radius = biggest * thick * spot.z;
    gl_Position = vec4(radius < smallest ? vec2(2.0) : spot.xy, 0.0, 1.0);
    gl_PointSize = 2.0 * radius + 2.0;
    shade = shades[int(min(7.0, thick * 7.4))];
  }`;
const FRAGMENT = `
  precision mediump float;
  varying float radius;
  varying vec3 shade;
  void main() {
    float away = length(gl_PointCoord - 0.5) * (2.0 * radius + 2.0);
    float cover = clamp(radius + 0.5 - away, 0.0, 1.0);
    gl_FragColor = vec4(shade * cover, cover);
  }`;

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);

let canvas = null;
let gl = null;
let biggest, smallest, spots, amounts;
let smoke = null;
let unit = 1; // sizes and speeds are for a wide screen, and scale with this

// Tells the page to take the smoke away again.
const quit = () => self.postMessage("quit");

// What the page can ask for.
const jobs = {
  open(target) {
    canvas = target;
    // No context means no proper graphics chip: then there's no smoke at all.
    gl = canvas.getContext("webgl", {
      antialias: false,
      depth: false,
      powerPreference: "low-power",
      failIfMajorPerformanceCaveat: true,
    });
    if (!gl) return quit();
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl = null;
      return quit();
    }
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const rgb = SHADES.flatMap((c) => [c >> 16, (c >> 8) & 255, c & 255].map((n) => n / 255));
    gl.uniform3fv(gl.getUniformLocation(program, "shades"), rgb);
    biggest = gl.getUniformLocation(program, "biggest");
    smallest = gl.getUniformLocation(program, "smallest");
    const list = (name, parts) => {
      const buffer = gl.createBuffer();
      const at = gl.getAttribLocation(program, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, parts, gl.FLOAT, false, 0, 0);
      return buffer;
    };
    spots = list("spot", 3);
    amounts = list("amount", 1);
  },

  // The size of the hero, and the boxes around its text and buttons.
  lay({ w, h, scale, text, buttons }) {
    unit = w < 600 ? 0.75 : Math.max(1, w / 2200);
    const dot = 10 * unit;
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    smoke = makeSmoke(w, h, {
      ...FLOW,
      rise: FLOW.rise * unit,
      drift: FLOW.drift * unit,
      dot,
      cell: 24 * unit,
    });
    const places = new Float32Array(smoke.dots.length * 3);
    const far = (x, y, [l, t, r, b]) =>
      Math.hypot(Math.max(l - x, 0, x - r), Math.max(t - y, 0, y - b));
    for (let k = 0; k < smoke.dots.length; k++) {
      const x = smoke.left + (k % smoke.across) * dot;
      const y = smoke.top + Math.floor(k / smoke.across) * dot;
      // Smaller towards the header above, and none behind text or buttons.
      let room = clamp((y - 4) / 110);
      for (const box of text) room = Math.min(room, clamp((far(x, y, box) - 8) / 40));
      for (const box of buttons) room = Math.min(room, clamp((far(x, y, box) - 5) / 12));
      places[k * 3] = (x / w) * 2 - 1;
      places[k * 3 + 1] = 1 - (y / h) * 2;
      places[k * 3 + 2] = room < 0.12 ? 0 : room;
    }
    gl.uniform1f(biggest, dot * 0.46 * scale);
    gl.uniform1f(smallest, 0.45 * scale);
    gl.bindBuffer(gl.ARRAY_BUFFER, spots);
    gl.bufferData(gl.ARRAY_BUFFER, places, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, amounts);
    gl.bufferData(gl.ARRAY_BUFFER, smoke.dots.byteLength, gl.DYNAMIC_DRAW);
  },

  // The cursor went from one spot to another: smoke all along the way.
  move([from, to]) {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const far = Math.hypot(dx, dy);
    const n = Math.ceil(far / 14);
    for (let k = 1; k <= n; k++) {
      const x = from[0] + (dx * k) / n;
      const y = from[1] + (dy * k) / n;
      smoke.puff(x, y, (dx * 12) / n, (dy * 12) / n, (0.22 * far) / n / 14, 34 * unit);
    }
  },

  burst(at) {
    smoke.burst(...at, 620 * unit, 0.8, 44 * unit);
  },
};

let running = false;
let last = 0;
let behind = 0;

const draw = () => {
  gl.clear(gl.COLOR_BUFFER_BIT);
  if (!smoke.rows) return;
  // Only the rows with smoke in them.
  const start = smoke.rows[0] * smoke.across;
  const end = (smoke.rows[1] + 1) * smoke.across;
  gl.bufferSubData(gl.ARRAY_BUFFER, start * 4, smoke.dots.subarray(start, end));
  gl.drawArrays(gl.POINTS, start, end - start);
};

const frame = (now) => {
  const gap = last ? now - last : 16;
  if (gap < 12) return requestAnimationFrame(frame); // no more than about 80 a second
  // A computer that can't keep up gets no smoke, rather than a slow page.
  behind = Math.max(0, behind + (gap > 25 ? 1 : -0.5));
  if (behind > 20) return quit();
  last = now;
  smoke.step(Math.min(gap / 1000, 0.033), now / 1000);
  draw();
  // It stops by itself once the last smoke is gone.
  if (smoke.rows) requestAnimationFrame(frame);
  else running = false;
};

self.onmessage = ({ data }) => {
  for (const job in data) if (gl || job === "open") jobs[job](data[job]);
  if (running || !smoke?.rows) return;
  running = true;
  last = 0;
  requestAnimationFrame(frame);
};
