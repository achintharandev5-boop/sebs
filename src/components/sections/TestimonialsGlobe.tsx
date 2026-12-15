'use client';

import { useEffect, useRef } from 'react';

type Point = readonly [number, number];
const radians = Math.PI / 180;

// Generalized outlines are enough to identify the continents at this dot spacing.
const continents: readonly (readonly Point[])[] = [
  [[-168, 66], [-145, 70], [-125, 73], [-100, 76], [-79, 69], [-59, 54], [-67, 45], [-81, 26], [-96, 18], [-87, 15], [-81, 8], [-88, 10], [-106, 24], [-119, 33], [-126, 51], [-144, 59], [-160, 58]],
  [[-81, 10], [-68, 12], [-53, 5], [-35, -7], [-45, -23], [-57, -39], [-67, -55], [-75, -40], [-72, -19], [-81, -5]],
  [[-74, 77], [-55, 83], [-26, 79], [-19, 70], [-42, 59], [-55, 62]],
  [[-10, 36], [-8, 44], [3, 51], [-4, 58], [8, 60], [17, 69], [39, 71], [62, 69], [88, 77], [125, 74], [165, 68], [180, 62], [160, 55], [145, 47], [137, 38], [124, 29], [108, 10], [99, 5], [91, 23], [82, 8], [70, 22], [57, 27], [49, 14], [41, 16], [35, 29], [27, 38], [15, 39], [2, 44]],
  [[-17, 14], [-12, 28], [1, 35], [19, 32], [32, 31], [44, 12], [51, 11], [41, -10], [34, -23], [19, -35], [9, -23], [12, -7], [1, 5], [-10, 5]],
  [[112, -23], [121, -15], [136, -12], [143, -11], [153, -24], [150, -37], [134, -34], [116, -35]],
  [[96, 5], [107, 2], [119, 7], [130, -1], [144, -4], [150, -9], [126, -9], [111, -8], [99, -4]],
  [[48, -13], [51, -16], [46, -26], [43, -22]],
];

function contains(x: number, y: number, outline: readonly Point[]) {
  let inside = false;

  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [ax, ay] = outline[i];
    const [bx, by] = outline[j];
    if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) {
      inside = !inside;
    }
  }

  return inside;
}

function createLandDots() {
  const dots = [];

  for (let lat = -54; lat <= 82; lat += 3) {
    const phi = lat * radians;
    const longitudeStep = 3 / Math.cos(phi);

    for (let lon = -180; lon < 180; lon += longitudeStep) {
      if (!continents.some(outline => contains(lon, lat, outline))) continue;
      const theta = lon * radians;
      dots.push({
        x: Math.cos(phi) * Math.sin(theta),
        y: Math.sin(phi),
        z: Math.cos(phi) * Math.cos(theta),
      });
    }
  }

  return dots;
}

const landDots = createLandDots();
const tilt = 14 * radians;

export function TestimonialsGlobe({ inView, reducedMotion }: { inView: boolean; reducedMotion: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(15 * radians);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;

    function paint() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const radius = Math.min(width, height) * 0.465;
      const dotRadius = Math.max(0.7, radius * 0.0048);
      const sin = Math.sin(rotation.current);
      const cos = Math.cos(rotation.current);
      const sinTilt = Math.sin(tilt);
      const cosTilt = Math.cos(tilt);

      for (let i = 0; i < landDots.length; i++) {
        const dot = landDots[i];
        const x = dot.x * cos - dot.z * sin;
        const z = dot.x * sin + dot.z * cos;
        const depth = z * cosTilt + dot.y * sinTilt;
        if (depth <= 0) continue;
        const y = dot.y * cosTilt - z * sinTilt;

        context.globalAlpha = Math.min(1, depth * 2) * 0.75;
        context.fillStyle = i % 3 === 0 ? '#ad85d9' : '#eee8f7';
        context.beginPath();
        context.arc(width / 2 + x * radius, height / 2 - y * radius, dotRadius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    }

    function resize() {
      if (!canvas || !context) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    }

    function animate(time: number) {
      if (!lastFrame) lastFrame = time;
      const elapsed = time - lastFrame;
      if (elapsed >= 40) {
        rotation.current += Math.min(elapsed, 80) * 0.00013;
        lastFrame = time;
        paint();
      }
      frame = requestAnimationFrame(animate);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    function syncAnimation() {
      cancelAnimationFrame(frame);
      lastFrame = 0;
      if (inView && !reducedMotion && !document.hidden) frame = requestAnimationFrame(animate);
    }
    syncAnimation();
    document.addEventListener('visibilitychange', syncAnimation);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', syncAnimation);
    };
  }, [inView, reducedMotion]);

  return <canvas className="testimonials__globe" ref={ref} aria-hidden="true" />;
}
