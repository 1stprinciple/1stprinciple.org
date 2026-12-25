import { Line, Point, Polygon, Transform } from 'mafs';
import { useState } from 'preact/hooks';
import { Scene, Slider } from '../../src/experiments/scene';
import { useSpring } from '../../src/experiments/animation';

function Weight({ mass, distance, radians }: { mass: number; distance: number; radians: number }) {
  const x = 220 + distance * Math.cos(radians);
  const y = 107 + distance * Math.sin(radians);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path class="line" d="M0 0V21" />
      <rect x="-28" y="21" width="56" height={28 + 3 * mass} rx="4" fill="var(--accent)" />
      <text class="weight" y="42">{mass} kg</text>
    </g>
  );
}

export default function Lever() {
  const [left, setLeft] = useState(2);
  const [right, setRight] = useState(3);
  const difference = right - 2 * left;
  // Compress extreme imbalances to keep the weights in view.
  const angle = useSpring(Math.sign(difference) * 4.2 * Math.sqrt(Math.abs(difference)));
  const radians = angle * Math.PI / 180;
  const controls = <>
    <Slider id="left" label="Left" min={1} max={6} unit=" kg" value={left} onChange={setLeft} />
    <Slider id="right" label="Right" min={1} max={6} unit=" kg" value={right} onChange={setRight} />
  </>;

  return (
    <Scene title="A lever with a two metre left arm and a one metre right arm"
      tint="#e0ebe3" accent="#215747" controls={controls}>
      <text id="status" class="highlight" x="180" y="26">
        {difference === 0 ? 'Balanced' : difference > 0 ? 'Right side down' : 'Left side down'}
      </text>
      <Line.Segment point1={[26, -107]} point2={[338, -107]} style="dashed" opacity={.35} />
      <Polygon points={[[220, -107], [192, -193], [248, -193]]} fillOpacity={1}
        color="#bad2c3" svgPolygonProps={{ style: { stroke: 'currentColor' } }} />
      <Line.Segment point1={[173, -193]} point2={[267, -193]} />
      <Transform rotate={-radians} translate={[220, -107]}>
        <Polygon points={[[-182, 5], [96, 5], [96, -5], [-182, -5]]} fillOpacity={1}
          color="#fffdf4" svgPolygonProps={{ style: { stroke: 'currentColor' } }} />
      </Transform>
      <Point x={220} y={-107} color="currentColor" svgCircleProps={{ r: 5 }} />
      <g id="beam" transform={`rotate(${angle} 220 107)`}>
        <path class="line" d="M50 80V91 M50 85H305 M220 80V91 M305 80V91" style={{ strokeWidth: 1.2 }} />
        <text x="135" y="76">2 m</text><text x="262" y="76">1 m</text>
      </g>
      <Weight mass={left} distance={-170} radians={radians} />
      <Weight mass={right} distance={85} radians={radians} />
    </Scene>
  );
}
