import { Mafs, Plot, Point, Polyline, type vec } from 'mafs';
import { render, type ComponentChildren, type FunctionComponent, type JSX } from 'preact';
import { useState } from 'preact/hooks';

export function mount(SceneComponent: FunctionComponent) {
  render(<SceneComponent />, document.body);
}

type SceneProps = {
  title: string;
  tint: string;
  accent: string;
  height?: number;
  controls: ComponentChildren;
  children: ComponentChildren;
};

export function Scene({ title, tint, accent, height = 230, controls, children }: SceneProps) {
  return (
    <main style={{ '--tint': tint, '--accent': accent }}>
      <div class="diagram" aria-label={title} role="group">
        {/* Negative y keeps Mafs coordinates aligned with the SVG annotations. */}
        <Mafs width={360} height={height} pan={false} zoom={false}
          viewBox={{ x: [0, 360], y: [-height, 0], padding: 0 }}>
          {children}
        </Mafs>
      </div>
      <div class="controls">{controls}</div>
    </main>
  );
}

type SliderProps = {
  id: string;
  label: string;
  min: number;
  max: number;
  step?: number;
  unit: string;
  value: number;
  onChange: (value: number) => void;
};

export function Slider({ id, label, min, max, step, unit, value, onChange }: SliderProps) {
  return (
    <label>{label} <output for={id}>{value}{unit}</output>
      <input type="range" id={id} aria-label={label} min={min} max={max} step={step} value={value}
        onInput={event => onChange(event.currentTarget.valueAsNumber)} />
    </label>
  );
}

type DragProps = {
  id: string;
  x: number;
  onMove: (x: number) => void;
  onRelease: () => void;
  children: ComponentChildren;
};

export function Draggable({ id, x, onMove, onRelease, children }: DragProps) {
  const [offset, setOffset] = useState<number | null>(null);
  function localX(event: JSX.TargetedPointerEvent<SVGGElement>) {
    const matrix = event.currentTarget.ownerSVGElement!.getScreenCTM()!;
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()).x;
  }
  return (
    <g id={id} class="draggable" transform={`translate(${x} 0)`}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        setOffset(localX(event) - x);
        onMove(x);
      }}
      onPointerMove={event => {
        if (offset !== null && event.currentTarget.hasPointerCapture(event.pointerId)) {
          onMove(localX(event) - offset);
        }
      }}
      onLostPointerCapture={() => {
        setOffset(null);
        onRelease();
      }}>
      {children}
    </g>
  );
}

export function Spring({ from, to, y, coils = 10 }: {
  from: number; to: number; y: number; coils?: number;
}) {
  const peaks = Array.from({ length: coils * 2 }, (_, i): vec.Vector2 => {
    const x = from + 9 + (to - from - 18) * (i + .5) / (2 * coils);
    return [x, -y + (i % 2 ? -13 : 13)];
  });
  return <Polyline color="currentColor" weight={2.4}
    points={[[from, -y], [from + 9, -y], ...peaks, [to - 9, -y], [to, -y]]} />;
}

export function Trace({ time, sample, seconds = 5 }: {
  time: number; sample: (time: number) => number; seconds?: number;
}) {
  const start = Math.max(0, time - seconds);
  const x = (t: number) => 26 + (t - start) * 300 / seconds;
  const y = (t: number) => 155 - sample(t) * 33;

  const ticks = Array.from({ length: seconds + 1 }, (_, i) => Math.ceil(start) + i);
  return (
    <g>
      <path d="M26 117V193 M26 155H335" stroke="currentColor" opacity=".45" />
      <text x="14" y="128" font-style="italic">x</text>
      {ticks.filter(t => t <= start + seconds).map(t =>
        <text key={t} x={x(t)} y="202" style={{ fontSize: 12 }}>{t}</text>)}
      <text x="344" y="202" style={{ fontSize: 13 }}>s</text>
      {time > 0 && <Plot.Parametric domain={[start, time]} xy={t => [x(t), -y(t)]}
        color="var(--accent)" weight={2.5} minSamplingDepth={6} />}
      <Point x={x(time)} y={-y(time)} color="var(--accent)" svgCircleProps={{ r: 4 }} />
    </g>
  );
}
