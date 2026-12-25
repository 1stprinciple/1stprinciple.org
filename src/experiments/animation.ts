import { useLayoutEffect, useRef, useState } from 'preact/hooks';

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Time only advances while the embedded scene is visible.
function useFrames(active: boolean, advance: (dt: number) => void) {
  const callback = useRef(advance);
  callback.current = advance;
  useLayoutEffect(() => {
    if (!active) return;
    let visible = false;
    let last = 0;
    let frame = 0;
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      callback.current(Math.max(0, now - last) / 1000);
      last = now;
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(document.body);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [active]);
}

export function useTimeline(duration: number, autoplay = false) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(autoplay && !reducedMotion);
  const running = playing && time < duration;
  useFrames(running, dt => setTime(t => Math.min(duration, t + dt)));
  function restart(play = running) {
    setTime(0);
    setPlaying(play);
  }
  function toggle() {
    if (time >= duration) setTime(0);
    setPlaying(!running);
  }
  return { time, running, restart, toggle };
}

// Exact underdamped solution, with velocity preserved when the target moves.
export function useSpring(target: number) {
  const [position, setPosition] = useState(reducedMotion ? target : 0);
  const velocity = useRef(0);
  useLayoutEffect(() => {
    if (reducedMotion) setPosition(target);
  }, [target]);
  useFrames(!reducedMotion && (position !== target || velocity.current !== 0), dt => {
    const state = dampedMotion(position - target, velocity.current, 115, 6, dt);
    if (Math.abs(state.x) < .01 && Math.abs(state.v) < .1) {
      velocity.current = 0;
      setPosition(target);
    } else {
      velocity.current = state.v;
      setPosition(target + state.x);
    }
  });
  return position;
}

// x'' + 2 decay x' + omegaSquared x = 0
export function dampedMotion(x0: number, v0: number, omegaSquared: number, decay: number, t: number) {
  const frequency = Math.sqrt(omegaSquared - decay ** 2);
  const cosine = Math.cos(frequency * t);
  const sine = Math.sin(frequency * t) / frequency;
  const envelope = Math.exp(-decay * t);
  return {
    x: envelope * (x0 * cosine + (v0 + decay * x0) * sine),
    v: envelope * (v0 * cosine - (omegaSquared * x0 + decay * v0) * sine),
  };
}
