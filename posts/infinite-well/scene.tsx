import { Plot, Polygon, type vec } from 'mafs';
import { useState } from 'preact/hooks';
import { Scene, Slider } from '../../src/experiments/scene';
import { useTimeline } from '../../src/experiments/animation';

const blue = '#234f9d';
const red = '#b54c32';
const teal = '#147563';
const levels = [1, 2, 3, 4];
const intervals = 200;
const left = 34;
const right = 256;
const middle = (left + right) / 2;

function mode(n: number, x: number) {
  if (x === left || x === right) return 0;
  return Math.SQRT2 * Math.sin(n * Math.PI * (x - left) / (right - left));
}

function superposition(n: number, p: number, time: number) {
  const phase = 2 * Math.PI * (time % 12) / 12;
  const a = Math.sqrt(1 - p);
  const b = Math.sqrt(p);
  const first = n ** 2 * phase;
  const second = (n + 1) ** 2 * phase;
  const realA = a * Math.cos(first);
  const imagA = -a * Math.sin(first);
  const realB = b * Math.cos(second);
  const imagB = -b * Math.sin(second);
  const real = (x: number) => realA * mode(n, x) + realB * mode(n + 1, x);
  const imaginary = (x: number) => imagA * mode(n, x) + imagB * mode(n + 1, x);
  const density: vec.Vector2[] = [];
  let probability = 0;

  for (let i = 0; i <= intervals; i++) {
    const x = left + (right - left) * i / intervals;
    const rho = real(x) ** 2 + imaginary(x) ** 2;
    density.push([x, 19 * rho - 235]);
    // Trapezoidal integral from 0 to L/2. The wall value is zero.
    if (i < intervals / 2) probability += rho;
    if (i === intervals / 2) probability += rho / 2;
  }
  return {
    real: (x: number) => 23 * real(x) - 77,
    imaginary: (x: number) => 23 * imaginary(x) - 77,
    density,
    leftPercent: Math.round(100 * probability / intervals),
  };
}

function Walls({ top, bottom }: { top: number; bottom: number }) {
  return (
    <g stroke="#414953" stroke-width="1.7">
      {[left, right].map(x => (
        <g key={x}>
          <path d={`M${x} ${top} V${bottom}`} />
          {Array.from({ length: Math.floor((bottom - top) / 8) }, (_, i) =>
            <path key={i} d={`M${x} ${top + 8 * i} l${x === left ? -6 : 6} 6`} stroke-width="1" />)}
        </g>
      ))}
    </g>
  );
}

function EnergyLevels({ n, fraction }: { n: number; fraction: number }) {
  return (
    <g>
      <text x="312" y="19">E / E₁</text>
      {levels.map(level => {
        const weight = level === n ? 1 - fraction : level === n + 1 ? fraction : 0;
        return (
          <g key={level} transform={`translate(0 ${235 - level ** 2 * 12})`}>
            <path d="M286 0H326" stroke="#9fa7b1" stroke-width="2" />
            <path d={`M286 0h${40 * weight}`} stroke={blue} stroke-width="5" />
            <text x="342" y="5" style={{ fontSize: 14 }}>{level ** 2}</text>
          </g>
        );
      })}
    </g>
  );
}

export default function InfiniteWell() {
  const [n, setState] = useState(1);
  const [percent, setPercent] = useState(50);
  const clock = useTimeline(Infinity, true);
  const wave = superposition(n, percent / 100, clock.time);
  const controls = <>
    <Slider id="level" label="State" min={1} max={3} unit="" value={n}
      onChange={value => { setState(value); clock.restart(); }} />
    <Slider id="mix" label={`State ${n + 1}`} min={0} max={100} step={5} unit="%" value={percent}
      onChange={value => { setPercent(value); clock.restart(); }} />
    <button onClick={clock.toggle}>{clock.running ? 'Pause' : 'Play'}</button>
  </>;

  return (
    <Scene title="Wavefunction, probability density and energy levels in an infinite square well"
      tint="#f3f1e9" accent={blue} height={264} controls={controls}>
      <path stroke={blue} stroke-width="2.5" d="M35 14h23" />
      <text x="88" y="19" style={{ fill: blue }}>Re Ψ</text>
      <path stroke={red} stroke-width="2.5" stroke-dasharray="5 3" d="M158 14h23" />
      <text x="210" y="19" style={{ fill: red }}>Im Ψ</text>
      <Walls top={28} bottom={126} />
      <path stroke="#89929e" d={`M${left} 77H${right}`} />
      <Plot.OfX domain={[left, right]} y={wave.real} color={blue} weight={2.6} />
      <Plot.OfX domain={[left, right]} y={wave.imaginary} color={red} weight={2.6} style="dashed" />
      <text x="54" y="148" style={{ fill: teal }}>|Ψ|²</text>
      <text x="198" y="148" style={{ fill: teal }}>Left half: {wave.leftPercent}%</text>
      <Walls top={155} bottom={235} />
      <Polygon points={wave.density} color={teal} weight={2.6} fillOpacity={.12} />
      <Polygon points={[...wave.density.slice(0, intervals / 2 + 1), [middle, -235]]}
        color={teal} fillOpacity={.26} strokeOpacity={0} />
      <path stroke="#414953" d={`M${left} 235H${right}`} />
      <path stroke={teal} stroke-dasharray="3 3" d={`M${middle} 155V235`} />
      <text x={left} y="254">0</text><text x={middle} y="254">L/2</text><text x={right} y="254">L</text>
      <EnergyLevels n={n} fraction={percent / 100} />
    </Scene>
  );
}
