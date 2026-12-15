'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import { UserRound } from 'lucide-react';
import { useInView } from 'motion/react';
import type { ClientTestimonial } from '@/config/testimonials';
import { useAutoplayPause } from '@/hooks/useAutoplayPause';
import { ScrollReveal } from './ScrollReveal';
import { TestimonialsGlobe } from './TestimonialsGlobe';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { entrance } from '@/config/motion';

type Drag = { pointerId: number; startX: number; startScroll: number; slot: number };

function nearestSlot(points: number[], offset: number) {
  return points.reduce((nearest, point, index) => (
    Math.abs(point - offset) < Math.abs(points[nearest] - offset) ? index : nearest
  ), 0);
}

export function TestimonialsCarousel({
  testimonials,
  preview,
}: {
  testimonials: readonly ClientTestimonial[];
  preview: boolean;
}) {
  const count = testimonials.length;
  const looping = count > 1;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const pointsRef = useRef<number[]>([]);
  const slotRef = useRef(looping ? 1 : 0);
  const dragRef = useRef<Drag | null>(null);
  const [active, setActive] = useState(0);
  const { paused, reducedMotion, controls } = useAutoplayPause(looping);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const inView = useInView(sectionRef, { amount: 0.15 });
  const slides = looping
    ? [testimonials[count - 1], ...testimonials, testimonials[0]]
    : testimonials;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let settleTimer: ReturnType<typeof setTimeout>;

    function settle() {
      if (!track || dragRef.current) return;

      const points = pointsRef.current;
      const slot = nearestSlot(points, track.scrollLeft);
      const realSlot = looping ? (slot === 0 ? count : slot === count + 1 ? 1 : slot) : 0;

      slotRef.current = realSlot;
      if (slot !== realSlot) track.scrollTo({ left: points[realSlot], behavior: 'instant' });
      setActive(looping ? realSlot - 1 : 0);
    }

    function measure() {
      if (!track) return;
      const width = track.clientWidth;
      pointsRef.current = Array.from(track.children, (child) => {
        const slide = child as HTMLElement;
        return slide.offsetLeft + (slide.offsetWidth - width) / 2;
      });
      track.scrollTo({ left: pointsRef.current[slotRef.current], behavior: 'instant' });
    }

    function scheduleSettle() {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 140);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener('scroll', scheduleSettle, { passive: true });
    measure();

    return () => {
      clearTimeout(settleTimer);
      observer.disconnect();
      track.removeEventListener('scroll', scheduleSettle);
    };
  }, [count, looping]);

  useEffect(() => {
    if (!looping || !inView || reducedMotion || paused || hovered || focused || interacting) return;

    const timer = setTimeout(() => {
      trackRef.current?.scrollTo({ left: pointsRef.current[slotRef.current + 1], behavior: 'smooth' });
    }, 5000);

    return () => clearTimeout(timer);
  }, [active, focused, hovered, inView, interacting, looping, paused, reducedMotion]);

  function goToSlot(slot: number) {
    const left = pointsRef.current[slot];
    if (left !== undefined) trackRef.current?.scrollTo({ left, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    if (!looping || event.button !== 0 || event.pointerType !== 'mouse') return;
    const track = event.currentTarget;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      slot: nearestSlot(pointsRef.current, track.scrollLeft),
    };
    track.dataset.dragging = 'true';
    track.setPointerCapture(event.pointerId);
    setInteracting(true);
    event.preventDefault();
  }

  function moveDrag(event: PointerEvent<HTMLUListElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    event.currentTarget.scrollLeft = drag.startScroll + drag.startX - event.clientX;
  }

  function endDrag(event: PointerEvent<HTMLUListElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    const track = event.currentTarget;
    const distance = drag.startX - event.clientX;
    const nearest = nearestSlot(pointsRef.current, track.scrollLeft);
    const destination = nearest === drag.slot && Math.abs(distance) > 45
      ? Math.max(0, Math.min(pointsRef.current.length - 1, nearest + Math.sign(distance)))
      : nearest;
    dragRef.current = null;
    delete track.dataset.dragging;
    goToSlot(destination);
    setInteracting(false);
  }

  return (
    <section
      className="testimonials" data-motion-visible={inView}
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false); }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <ScrollReveal className="testimonials__globe-wrap testimonials__reveal" distance={10}>
        <TestimonialsGlobe inView={inView} reducedMotion={reducedMotion} />
      </ScrollReveal>
      <ScrollReveal className="enterprise-shell testimonials__header testimonials__reveal" distance={18}>
        <SectionHeading id="testimonials-heading" description="Hear from the people we work with.">
          Don&apos;t take our word for it.
        </SectionHeading>
      </ScrollReveal>

      <ScrollReveal className="testimonials__reveal" delay={entrance.stagger} distance={14}>
        <ul
          className="testimonials__track"
          id="testimonial-slides"
          ref={trackRef}
          role="list"
          aria-label="Testimonials"
          tabIndex={looping ? 0 : undefined}
          data-looping={looping}
          data-lenis-prevent-touch=""
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onTouchStart={() => setInteracting(true)}
          onTouchEnd={() => setInteracting(false)}
          onTouchCancel={() => setInteracting(false)}
          {...controls}
          onKeyDown={(event) => {
            controls.onKeyDown(event);
            if (!looping || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
            event.preventDefault();
            goToSlot(slotRef.current + (event.key === 'ArrowLeft' ? -1 : 1));
          }}
        >
          {slides.map(({ id, heading, quote, name, designation, company, image }, index) => {
            const clone = looping && (index === 0 || index === slides.length - 1);
            return (
              <li className="testimonials__slide" data-current={!looping || (index + count - 1) % count === active} key={`${id}-${index}`} aria-hidden={clone || undefined}>
                <Card as="figure" className="testimonials__card">
                  {preview && <span className="testimonials__preview">Development placeholder</span>}
                  <h3 className="type-card">{heading}</h3>
                  <blockquote>{quote}</blockquote>
                  <figcaption>
                    {image ? (
                      <Image src={image} alt="" width={44} height={44} draggable={false} />
                    ) : (
                      <span className="testimonials__avatar" aria-hidden="true"><UserRound size={20} /></span>
                    )}
                    <span>
                      <strong>{name}</strong>
                      <span>{designation}, {company}</span>
                    </span>
                  </figcaption>
                </Card>
              </li>
            );
          })}
        </ul>
      </ScrollReveal>

      {looping && (
        <ScrollReveal className="testimonials__controls testimonials__reveal" delay={2 * entrance.stagger} distance={8}>
          <div className="testimonials__dots" role="group" aria-label="Testimonial pagination">
            {testimonials.map(({ id }, index) => (
              <button
                type="button"
                key={id}
                onClick={() => goToSlot(index + 1)}
                aria-label={`Show testimonial ${index + 1} of ${count}`}
                aria-controls="testimonial-slides"
                aria-current={index === active ? 'true' : undefined}
              />
            ))}
          </div>
        </ScrollReveal>
      )}
    </section>
  );
}
