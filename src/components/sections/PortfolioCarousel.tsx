'use client';

import { useEffect, useId, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';

type Drag = { id: number; startX: number; startScroll: number; moved: boolean };

function snapPoints(track: HTMLUListElement) {
  const padding = parseFloat(getComputedStyle(track).paddingLeft);
  const end = track.scrollWidth - track.clientWidth;

  return [...new Set([
    ...Array.from(track.children, (slide) => (
      Math.min(end, Math.max(0, Math.round((slide as HTMLElement).offsetLeft - padding)))
    )),
    end,
  ])];
}

export function PortfolioCarousel({ children, count }: { children: ReactNode; count: number }) {
  const trackId = useId();
  const trackRef = useRef<HTMLUListElement>(null);
  const progressRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<Drag | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    const input = progressRef.current;
    if (!track || !input) return;

    function update() {
      if (!track || !input) return;
      const max = track.scrollWidth - track.clientWidth;
      const percent = max > 0 ? Math.max(0, Math.min(100, 100 * track.scrollLeft / max)) : 0;
      input.value = String(percent);
      input.disabled = max <= 0;
      input.style.setProperty('--portfolio-progress', `${percent}%`);
    }

    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener('scroll', update, { passive: true });
    update();

    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', update);
    };
  }, []);

  function snapTo(left: number) {
    const track = trackRef.current;
    if (!track) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left, behavior: reduced ? 'instant' : 'smooth' });
  }

  function snapNearest() {
    const track = trackRef.current;
    if (!track) return;

    const offset = track.scrollLeft;
    const points = snapPoints(track);
    snapTo(points.reduce((nearest, point) => (
      Math.abs(point - offset) < Math.abs(nearest - offset) ? point : nearest
    ), 0));
  }

  function handleKeyboard(event: KeyboardEvent<HTMLElement>) {
    if (event.target !== event.currentTarget) return;
    const track = trackRef.current;
    if (!track) return;

    const points = snapPoints(track);
    const left = track.scrollLeft;
    let destination: number | undefined;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        destination = points.find((point) => point > left + 2);
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        destination = points.findLast((point) => point < left - 2);
        break;
      case 'Home':
        destination = 0;
        break;
      case 'End':
        destination = points.at(-1);
        break;
      default:
        return;
    }

    if (event.currentTarget === track && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) return;
    event.preventDefault();
    if (destination !== undefined) snapTo(destination);
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    suppressClick.current = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    dragRef.current = {
      id: event.pointerId,
      startX: event.clientX,
      startScroll: event.currentTarget.scrollLeft,
      moved: false,
    };
  }

  function moveDrag(event: PointerEvent<HTMLUListElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.id) return;

    const distance = drag.startX - event.clientX;
    const track = event.currentTarget;
    if (!drag.moved) {
      if (Math.abs(distance) < 6) return;
      track.setPointerCapture(event.pointerId);
      track.dataset.dragging = 'true';
      drag.moved = true;
      suppressClick.current = true;
    }

    event.preventDefault();
    track.scrollLeft = drag.startScroll + distance;
  }

  function endDrag(event: PointerEvent<HTMLUListElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.id) return;

    dragRef.current = null;
    if (drag.moved) {
      delete event.currentTarget.dataset.dragging;
      snapNearest();
    }
  }

  function finishScrubbing() {
    const track = trackRef.current;
    if (!track || !track.dataset.scrubbing) return;

    delete track.dataset.scrubbing;
    snapNearest();
  }

  return (
    <>
      <ul
        className="portfolio__track"
        id={trackId}
        ref={trackRef}
        role="list"
        aria-label="Selected projects, horizontally scrollable"
        tabIndex={0}
        data-lenis-prevent-horizontal=""
        onKeyDown={handleKeyboard}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onPointerLeave={(event) => { if (!dragRef.current?.moved) endDrag(event); }}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        {children}
      </ul>
      <div className="enterprise-shell portfolio__progress">
        <input
          ref={progressRef}
          type="range"
          min="0"
          max="100"
          step="any"
          defaultValue="0"
          aria-label="Portfolio scroll position"
          aria-controls={trackId}
          onKeyDown={handleKeyboard}
          onPointerDown={() => {
            if (trackRef.current) trackRef.current.dataset.scrubbing = 'true';
          }}
          onPointerUp={finishScrubbing}
          onPointerCancel={finishScrubbing}
          onLostPointerCapture={finishScrubbing}
          onBlur={finishScrubbing}
          onChange={(event) => {
            const track = trackRef.current;
            if (track) track.scrollLeft = event.currentTarget.valueAsNumber / 100 * (track.scrollWidth - track.clientWidth);
          }}
        />
        <span className="type-small">{count} projects</span>
      </div>
    </>
  );
}
