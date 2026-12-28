// The exploded bearing unit of the home page. Each part is a separate layer.
// hero.json holds the box of each part in the assembled unit and its shift along the axis.
import { readFileSync } from 'node:fs';

const { parts, axis, o } = JSON.parse(readFileSync(new URL('./assets/hero.json', import.meta.url), 'utf8'));
const VIEW = { x: 200, y: 250, w: 2330, h: 1140 };
const START = 0.3; // part of the final gap that is visible before the unit opens

// Leader lines go from a point on the part to one shelf line, as on an assembly drawing.
// Each shelf names the part and gives what a parts list gives: the material or the standard.
// [x and y of the point, x of the shelf, name, material or standard]
const SHELF = 1330;
const callouts = [
  [430, 1210, 470, 'Полумуфта', 'Сталь 40Х'],
  [790, 1090, 800, 'Крышка', 'Сталь 20'],
  [1000, 930, 1120, 'Подшипник 210', 'ГОСТ 8338-75'],
  [1610, 1040, 1650, 'Корпус', 'СЧ20'],
  [1800, 640, 1880, 'Пружина', 'ГОСТ 3057-90'],
  [2110, 480, 2215, 'Вал', 'Сталь 45'],
];
const pct = (v) => `${+v.toFixed(3)}%`;

export function heroUnit() {
  const layers = parts.map((p) => {
    const dx = p.ex * axis[0];
    const dy = p.ex * axis[1];
    const box = `left:${pct(((p.x + dx - VIEW.x) / VIEW.w) * 100)};top:${pct(((p.y + dy - VIEW.y) / VIEW.h) * 100)};width:${pct((p.w / VIEW.w) * 100)};height:${pct((p.h / VIEW.h) * 100)}`;
    const from = `--fx:${pct((-dx * (1 - START) / p.w) * 100)};--fy:${pct((-dy * (1 - START) / p.h) * 100)}`;
    return `<div class="layer part-${p.n}" style="${box};${from}"></div>`;
  });
  const at = (k) => [o[0] + axis[0] * k - VIEW.x, o[1] + axis[1] * k - VIEW.y].map((v) => v.toFixed(0));
  const [ax, ay] = at(-4000);
  const [bx, by] = at(4000);
  const lines = callouts.map(([x, y, sx]) => `<path d="M${x - VIEW.x} ${y - VIEW.y}L${sx - VIEW.x} ${SHELF - VIEW.y}"/><circle cx="${x - VIEW.x}" cy="${y - VIEW.y}" r="7"/>`).join('');
  const labels = callouts.map(([, , sx, name, spec]) => `<li style="left:${pct(((sx - VIEW.x) / VIEW.w) * 100)}">${name}<span>${spec}</span></li>`).join('');
  return `<div class="unit">
      <svg class="unit-axis" viewBox="0 0 ${VIEW.w} ${VIEW.h}" aria-hidden="true" focusable="false"><path d="M${ax} ${ay}L${bx} ${by}"/></svg>
      <div class="unit-layers" role="img" aria-label="Подшипниковый узел, разобранный по оси: муфта, крышка с винтами, подшипник, корпус, тарельчатые пружины и вал">${layers.join('')}</div>
      <svg class="unit-leaders" viewBox="0 0 ${VIEW.w} ${VIEW.h}" aria-hidden="true" focusable="false">${lines}</svg>
      <ul class="unit-labels" aria-hidden="true">${labels}</ul>
    </div>`;
}
