import { useState } from 'preact/hooks';
import { Draggable, Trace, Scene, Slider, Spring } from '../../src/experiments/scene';
import { dampedMotion, reducedMotion, useTimeline } from '../../src/experiments/animation';

export default function Oscillator() {
  const [mass, setMass] = useState(1);
  const [stiffness, setStiffness] = useState(16);
  const [damped, setDamped] = useState(false);
  const [amplitude, setAmplitude] = useState(.94);
  const decay = damped ? .8 / mass : 0;
  const omegaSquared = stiffness / mass;
  const period = 2 * Math.PI / Math.sqrt(omegaSquared - decay ** 2);
  const clock = useTimeline(damped ? 7 / decay : Infinity, true);
  const displacement = (t: number) => dampedMotion(amplitude, 0, omegaSquared, decay, t).x;
  const center = 190 + 100 * displacement(clock.time);

  function reset() {
    setMass(1);
    setStiffness(16);
    setDamped(false);
    setAmplitude(.94);
    clock.restart(!reducedMotion);
  }

  const controls = <>
    <Slider id="m" label="Mass" min={1} max={4} step={.5} unit=" kg" value={mass}
      onChange={value => { setMass(value); clock.restart(); }} />
    <Slider id="k" label="Stiffness" min={4} max={40} step={2} unit=" N/m" value={stiffness}
      onChange={value => { setStiffness(value); clock.restart(); }} />
    <div class="actions">
      <label><input type="checkbox" id="damping" checked={damped}
        onChange={event => { setDamped(event.currentTarget.checked); clock.restart(); }} /> Damping</label>
      <button id="play" onClick={() => {
        if (!amplitude) setAmplitude(.94);
        clock.toggle();
      }}>{clock.running ? 'Pause' : 'Play'}</button>
      <button id="reset" onClick={reset}>Reset</button>
    </div>
  </>;

  return (
    <Scene title="Spring and sliding mass with displacement over time"
      height={208} tint="#eee8f6" accent="#64458d" controls={controls}>
      <text id="period" x="180" y="21">Period: {period.toFixed(2)} s</text>
      <path class="line" d="M25 37V99H336 M15 48l10 -10 M15 62l10 -10 M15 76l10 -10 M15 90l10 -10" />
      <path d="M190 32V109" stroke="currentColor" stroke-dasharray="4 4" />
      <Spring from={25} to={center - 31} y={72} />
      <Draggable id="mass" x={center} onMove={x => {
        setAmplitude(Math.max(-1, Math.min(1, (x - 190) / 100)));
        clock.restart(false);
      }} onRelease={() => clock.restart(amplitude !== 0)}>
        <rect x="-31" y="47" width="62" height="51" rx="4" fill="var(--accent)" />
        <text class="weight" y="78">{mass} kg</text>
      </Draggable>
      <Trace time={clock.time} sample={displacement} />
    </Scene>
  );
}
