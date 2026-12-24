// Mozgó pálcikaember: két póz között úszik, így látszik, hogyan megy a gyakorlat.
import { html, useRef, useEffect } from '../vendor/preact-htm.js';

// Ízületek sorrendje: fej, nyak, csípő, térd, boka, lábujj, könyök, kéz (200×140-es vászon, talaj: y = 130)
const POSES = {
  squat: [
    [[101, 18], [100, 34], [100, 70], [102, 99], [98, 128], [110, 128], [104, 53], [107, 71]],
    [[107, 52], [98, 67], [77, 98], [107, 96], [98, 128], [110, 128], [117, 70], [136, 66]],
  ],
  pushup: [
    [[46, 78], [62, 86], [110, 104], [138, 115], [166, 125], [168, 129], [64, 108], [62, 128]],
    [[42, 108], [59, 112], [108, 118], [137, 122], [166, 125], [168, 129], [80, 105], [62, 128]],
  ],
  plank: [
    [[50, 92], [66, 97], [112, 106], [140, 115], [168, 125], [170, 129], [67, 127], [46, 128]],
    [[50, 94], [66, 99], [112, 108], [140, 116], [168, 125], [170, 129], [67, 127], [46, 128]],
  ],
  crunch: [
    [[42, 119], [58, 124], [100, 125], [122, 97], [140, 127], [152, 128], [50, 106], [38, 111]],
    [[59, 94], [68, 107], [100, 125], [122, 97], [140, 127], [152, 128], [72, 86], [57, 86]],
  ],
  legraise: [
    [[34, 119], [50, 124], [94, 125], [123, 124], [152, 122], [156, 115], [68, 127], [86, 128]],
    [[34, 119], [50, 124], [94, 125], [98, 96], [102, 67], [109, 62], [68, 127], [86, 128]],
  ],
};
const SPEED = { squat: 3400, pushup: 3000, plank: 4200, crunch: 3000, legraise: 3600 };
const poseId = (id, plan) => (id === 'abs' ? (plan.legRaise ? 'legraise' : 'crunch') : id);
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const line = pts => 'M' + pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L');
function paths(id, t) {
  const [a, b] = POSES[id];
  const [head, neck, hip, knee, foot, toe, elbow, hand] = a.map((p, i) => p.map((v, j) => v + (b[i][j] - v) * t));
  return { head, body: line([neck, hip, knee, foot, toe]), arm: line([neck, elbow, hand]) };
}

export function Figure({ id, plan, animate = false }) {
  const pose = poseId(id, plan);
  const svg = useRef();
  const p = paths(pose, animate ? 0 : 1);
  useEffect(() => {
    if (!animate || still()) return;
    const [body, arm, head] = svg.current.querySelectorAll('[data-j]');
    const t0 = performance.now();
    let raf = requestAnimationFrame(function frame(now) {
      const t = (1 - Math.cos(((now - t0) / SPEED[pose]) * 2 * Math.PI)) / 2;
      const q = paths(pose, t);
      head.setAttribute('cx', q.head[0]);
      head.setAttribute('cy', q.head[1]);
      body.setAttribute('d', q.body);
      arm.setAttribute('d', q.arm);
      raf = requestAnimationFrame(frame);
    });
    return () => cancelAnimationFrame(raf);
  }, [pose, animate]);
  return html`
    <svg ref=${svg} key=${pose} class="figure" viewBox="20 0 165 138" aria-hidden="true">
      <path class="ground" d="M24 135H181" />
      <path data-j class="body" d=${p.body} />
      <path data-j class="arm" d=${p.arm} />
      <circle data-j class="head" cx=${p.head[0]} cy=${p.head[1]} r="11" />
    </svg>`;
}
