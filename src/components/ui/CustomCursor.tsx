'use client';

import { useEffect, useRef } from 'react';
import '@/styles/custom-cursor.css';

const native = 'input, textarea, select, label, [contenteditable], [role="textbox"], iframe, video, dialog, :disabled, [aria-disabled="true"]';
const interactive = 'a[href], button, summary, [role="button"], [role="link"]';
const text = 'p, h1, h2, h3, h4, h5, h6, blockquote, pre, code, small, address, td, th, dt, dd, li';

function translate(x: number, y: number) {
  return `translate3d(${x}px,${y}px,0)`;
}

export function CustomCursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLSpanElement>(null);
  const ripple = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = root.current;
    const point = dot.current;
    const follower = ring.current;
    const wave = ripple.current;
    if (!layer || !point || !follower || !wave || !window.requestAnimationFrame) return;
    if (getComputedStyle(layer).pointerEvents !== 'none') return;

    let target: Element | null = null;
    let x = 0, y = 0, left = 0, top = 0;
    let frame = 0;
    let dirty = false;
    let tracking = false;

    const hide = () => {
      target?.removeAttribute('data-cursor-active');
      target = null;
      layer.hidden = true;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const draw = () => {
      frame = 0;
      if (dirty) {
        dirty = false;
        const hit = document.elementFromPoint(x, y);
        if (!hit || hit.closest(native)) return hide();

        const control = hit.closest('[data-dragging="true"]') ? null : hit.closest(interactive);
        const track = hit.closest('.portfolio__track, .testimonials__track[data-looping="true"]');
        if (!control && !track && hit.closest(text)) return hide();

        const mode = control?.matches('.portfolio-card__open, .portfolio-card a, a.portfolio-card')
          ? 'view' : control ? 'link' : track ? 'drag' : 'default';
        if (layer.dataset.mode !== mode) layer.dataset.mode = mode;
        if (target !== hit) {
          target?.removeAttribute('data-cursor-active');
          target = hit;
        }

        // Only the ring is attracted to controls. The dot stays at the hit point.
        let dx = 0, dy = 0;
        if (control) {
          const box = control.getBoundingClientRect();
          dx = Math.min(6, Math.max(-6, (box.left + box.width / 2 - x) * 0.14));
          dy = Math.min(6, Math.max(-6, (box.top + box.height / 2 - y) * 0.14));
        }
        point.style.transform = translate(x, y);
        follower.style.setProperty('--pull-x', `${dx}px`);
        follower.style.setProperty('--pull-y', `${dy}px`);
        if (layer.hidden) {
          left = x;
          top = y;
          layer.hidden = false;
        }
      }
      left += (x - left) * 0.32;
      top += (y - top) * 0.32;
      follower.style.translate = `${left}px ${top}px`;
      if (Math.abs(x - left) + Math.abs(y - top) > 0.2) frame = requestAnimationFrame(draw);
      target?.toggleAttribute('data-cursor-active', true);
    };

    const refresh = () => {
      if (!tracking) return;
      dirty = true;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      tracking = false;
      hide();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return stop();
      tracking = true;
      x = event.clientX;
      y = event.clientY;
      refresh();
    };
    const press = (event: PointerEvent) => {
      if (event.button !== 0 || event.pointerType !== 'mouse' || layer.hidden || !wave.animate) return;
      wave.style.translate = `${event.clientX}px ${event.clientY}px`;
      wave.animate([{ scale: '0.3', opacity: 0.9 }, { scale: '1.5', opacity: 0 }], { duration: 380, easing: 'ease-out' });
      follower.animate([{ scale: '1' }, { scale: '0.8' }, { scale: '1' }], { duration: 230 });
    };

    const events = new AbortController();
    const options = { capture: true, passive: true, signal: events.signal };
    window.addEventListener('pointermove', move, options);
    window.addEventListener('pointerover', move, options);
    window.addEventListener('pointerdown', press, options);
    window.addEventListener('scroll', refresh, options);
    window.addEventListener('blur', stop, { signal: events.signal });
    window.addEventListener('pointercancel', stop, options);
    document.addEventListener('visibilitychange', stop, options);
    document.documentElement.addEventListener('pointerleave', stop, { signal: events.signal });
    return () => {
      events.abort();
      stop();
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true" hidden ref={root}>
      <span className="custom-cursor__ring" ref={ring} />
      <span className="custom-cursor__dot" ref={dot} />
      <span className="custom-cursor__ripple" ref={ripple} />
    </div>
  );
}
