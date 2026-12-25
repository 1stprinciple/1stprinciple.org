import { Plot, Point } from 'mafs';
import { useState } from 'preact/hooks';
import { Scene, Slider } from '../../src/experiments/scene';
import { useTimeline } from '../../src/experiments/animation';

export default function Projectile() {
  const [angle, setAngle] = useState(45);
  const radians = angle * Math.PI / 180;
  const gravity = 9.81;
  const speed = 10;
  const flight = 2 * speed * Math.sin(radians) / gravity;
  const distance = speed * Math.cos(radians) * flight;
  const clock = useTimeline(flight);
  const position = (t: number): [number, number] => [
    28 + 29 * speed * Math.cos(radians) * t,
    -184 + 29 * gravity * t * (flight - t) / 2,
  ];
  const [x, y] = position(clock.time);
  const controls = <>
    <Slider id="angle" label="Angle" min={10} max={80} step={5} unit="°" value={angle}
      onChange={value => { setAngle(value); clock.restart(false); }} />
    <button onClick={() => clock.restart(true)}>{clock.running ? 'Restart' : 'Launch'}</button>
  </>;

  return (
    <Scene title="Flight path and distance in metres" tint="#e4eaf8" accent="#244da9" controls={controls}>
      <text id="range" class="highlight" x="180" y="26">Range: {distance.toFixed(2)} m</text>
      <path class="line" d="M28 184H338 M28 184V40" style={{ strokeWidth: 1.6 }} />
      {[0, 2, 4, 6, 8, 10].map(metres =>
        <g key={metres} transform={`translate(${28 + metres * 29} 184)`}>
          <path class="line" d="M0 0V6" />
          <text y="27">{metres}{metres === 10 && ' m'}</text>
        </g>)}
      <Plot.Parametric xy={position} domain={[0, flight]} color="var(--accent)"
        weight={2.5} style="dashed" minSamplingDepth={5} />
      <path d="M28 184h50l-9 -5m9 5l-9 5" class="line" transform={`rotate(${-angle} 28 184)`} />
      <Point x={x} y={y} color="var(--accent)" svgCircleProps={{ id: 'ball', r: 8 }} />
    </Scene>
  );
}
