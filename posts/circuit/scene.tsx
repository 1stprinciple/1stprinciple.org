import { Circle, Line, Polyline } from 'mafs';
import { useState } from 'preact/hooks';
import { Scene } from '../../src/experiments/scene';

export default function Circuit() {
  const [closed, setClosed] = useState(false);
  const toggle = () => setClosed(value => !value);
  const controls = <>
    <output id="state">{closed ? 'Lamp on' : 'Lamp off'}</output>
    <button onClick={toggle}>{closed ? 'Open switch' : 'Close switch'}</button>
  </>;

  return (
    <Scene title="A cell, switch and lamp connected in series" tint="#f8eed8" accent="#76471d" controls={controls}>
      <Polyline points={[[148, -68], [72, -68], [72, -124]]} />
      <Polyline points={[[72, -136], [72, -190], [285, -190], [285, -157]]} />
      <Polyline points={[[285, -103], [285, -68], [212, -68]]} />
      <Circle radius={27} center={[285, -130]} color={closed ? '#ffce47' : '#fffaf0'}
        fillOpacity={1} svgEllipseProps={{ style: { stroke: 'currentColor' } }} />
      <Line.Segment point1={[266, -111]} point2={[304, -149]} />
      <Line.Segment point1={[266, -149]} point2={[304, -111]} />
      <g class="line">
        <path d="M47 124H97 M60 136H84" />
        <path d="M60 136H84" stroke-width="5" />
        <g id="switch" onClick={toggle} style={{ cursor: 'pointer' }}>
          <path d="M148 68H212" stroke-width="3.5" class="rotate"
            style={{ transformOrigin: '148px 68px', transform: closed ? 'none' : 'rotate(-30deg)' }} />
          <circle cx="148" cy="68" r="4" fill="white" />
          <circle cx="212" cy="68" r="4" fill="white" />
          <rect x="128" y="23" width="104" height="78" fill="transparent" stroke="none" />
        </g>
        {closed && <path stroke="#c6810a" stroke-width="3"
          d="M248 130h-12 M322 130h12 M259 104l-9 -9 M311 104l9 -9 M259 156l-9 9 M311 156l9 9" />}
      </g>
      <text x="180" y="98">Switch</text><text x="113" y="135">Cell</text>
      <text x="209" y="135">Lamp</text>
      <text x="48" y="115">+</text><text x="48" y="153">−</text>
    </Scene>
  );
}
