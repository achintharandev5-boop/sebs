'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface SolarSystem2DProps {
  className?: string;
}

const CENTER_X = 1440;
const CENTER_Y = 450;

interface PlanetDef {
  id: 'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune';
  rx: number;
  ry: number;
  duration: number;
  angle: number;
  floatDuration: number;
}

const PLANETS: PlanetDef[] = [
  { id: 'mercury', rx: 265, ry: 115, duration: 19, angle: 145, floatDuration: 5.8 },
  { id: 'venus', rx: 320, ry: 140, duration: 24, angle: 215, floatDuration: 6.4 },
  { id: 'earth', rx: 375, ry: 165, duration: 30, angle: 125, floatDuration: 7.0 },
  { id: 'mars', rx: 430, ry: 190, duration: 36, angle: 200, floatDuration: 7.6 },
  { id: 'jupiter', rx: 485, ry: 215, duration: 42, angle: 204, floatDuration: 8.2 },
  { id: 'saturn', rx: 540, ry: 240, duration: 49, angle: 135, floatDuration: 8.8 },
  { id: 'uranus', rx: 595, ry: 265, duration: 56, angle: 120, floatDuration: 9.4 },
  { id: 'neptune', rx: 650, ry: 290, duration: 64, angle: 260, floatDuration: 10 },
];

function orbitPath(rx: number, ry: number): string {
  return `M ${CENTER_X + rx} ${CENTER_Y} A ${rx} ${ry} 0 1 1 ${CENTER_X - rx} ${CENTER_Y} A ${rx} ${ry} 0 1 1 ${CENTER_X + rx} ${CENTER_Y}`;
}

function MercuryArt() {
  return (
    <>
      <circle r="12" fill="#BBA79D" />
      <circle cx="-4" cy="-4" r="2.4" fill="#A6907F" />
      <circle cx="4.5" cy="2" r="1.7" fill="#A6907F" />
      <circle cx="-1" cy="5.5" r="1.2" fill="#C9B6A8" />
      <circle cx="5" cy="-5" r="1.1" fill="#C9B6A8" />
    </>
  );
}

function VenusArt() {
  return (
    <>
      <circle r="19" fill="#EFB345" />
      <path d="M-16,-8 Q0,-3 16,-8" fill="none" stroke="#DE9A33" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
      <path d="M-18,1 Q0,6 18,1" fill="none" stroke="#F7CD7A" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      <path d="M-15,11 Q0,14 15,11" fill="none" stroke="#DE9A33" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
    </>
  );
}

function EarthArt() {
  return (
    <>
      <g
        className="solar-moon-orbit"
        style={{ animationDuration: '6s' }}
      >
        <circle cx="0" cy="0" r="27" fill="none" stroke="#EEF3FF" strokeOpacity="0.25" strokeDasharray="2 4" />
        <circle cx="27" cy="0" r="3" fill="#B5B5BE" />
      </g>
      <circle r="21" fill="#3296EF" />
      <ellipse cx="-7" cy="-5" rx="7.5" ry="4.5" fill="#72C66B" transform="rotate(-25 -7 -5)" />
      <ellipse cx="7" cy="5" rx="6" ry="4.2" fill="#72C66B" transform="rotate(20 7 5)" />
      <ellipse cx="-2" cy="11" rx="4.2" ry="2.6" fill="#72C66B" />
      <path d="M-13,-11 Q-6,-14 2,-12" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      <path d="M4,12 Q9,10 14,13" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      <path d="M-14,4 Q-9,2 -4,4" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </>
  );
}

function MarsArt() {
  return (
    <>
      <circle r="16" fill="#E66A45" />
      <ellipse cx="-5" cy="4" rx="6" ry="3.6" fill="#C8502F" opacity="0.75" transform="rotate(-15 -5 4)" />
      <ellipse cx="6" cy="-4" rx="4.2" ry="2.6" fill="#F08A5F" opacity="0.8" />
      <ellipse cx="0" cy="-14" rx="5" ry="2.2" fill="#FFFFFF" opacity="0.9" />
      <circle cx="4" cy="8" r="1.5" fill="#C8502F" />
    </>
  );
}

function JupiterArt() {
  return (
    <>
      <circle r="39" fill="#D9A574" />
      <path d="M-36,-21 Q0,-14 36,-21 L36,-13 Q0,-6 -36,-13 Z" fill="#AD674C" opacity="0.65" />
      <path d="M-38,-9 Q0,-2 38,-9 L38,-3 Q0,4 -38,-3 Z" fill="#F0D3A8" opacity="0.85" />
      <path d="M-39,1 Q0,8 39,1 L39,8 Q0,15 -39,8 Z" fill="#AD674C" opacity="0.55" />
      <path d="M-37,17 Q0,24 37,17 L37,24 Q0,31 -37,24 Z" fill="#F0D3A8" opacity="0.7" />
      <path d="M-24,30 Q0,36 24,30 L19,35 Q0,38 -19,35 Z" fill="#AD674C" opacity="0.5" />
      <ellipse cx="11" cy="13" rx="8" ry="4.5" fill="#C96F4A" />
      <ellipse cx="11" cy="13" rx="4" ry="2" fill="#E08A63" />
    </>
  );
}

function SaturnArt() {
  return (
    <>
      <g transform="rotate(-18)">
        <ellipse cx="0" cy="0" rx="72" ry="20" fill="none" stroke="#E8C38B" strokeWidth="3" opacity="0.45" />
        <ellipse cx="0" cy="0" rx="59" ry="17" fill="none" stroke="#D9AE72" strokeWidth="7" opacity="0.75" />
      </g>
      <circle r="29" fill="#E8C38B" />
      <path d="M-23,-11 Q0,-6 23,-11" fill="none" stroke="#D3A968" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <path d="M-26,2 Q0,7 26,2" fill="none" stroke="#F6E3BC" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      <path d="M-22,14 Q0,18 22,14" fill="none" stroke="#D3A968" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
      <g transform="rotate(-18)">
        <path d="M-59,0 A59,17 0 0 0 59,0" fill="none" stroke="#D9AE72" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
        <path d="M-72,0 A72,20 0 0 0 72,0" fill="none" stroke="#E8C38B" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>
    </>
  );
}

function UranusArt() {
  return (
    <>
      <g transform="rotate(-24)">
        <ellipse cx="0" cy="0" rx="46" ry="13" fill="none" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.35" />
        <ellipse cx="0" cy="0" rx="38" ry="10" fill="none" stroke="#81D5DC" strokeWidth="3.5" opacity="0.8" />
      </g>
      <circle r="22" fill="#81D5DC" />
      <ellipse cx="0" cy="-15" rx="7" ry="3.5" fill="#FFFFFF" opacity="0.35" />
      <path d="M-16,-7 Q0,-3 16,-7" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <path d="M-18,5 Q0,8 18,5" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      <g transform="rotate(-24)">
        <path d="M-38,0 A38,10 0 0 0 38,0" fill="none" stroke="#81D5DC" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />
      </g>
    </>
  );
}

function NeptuneArt() {
  return (
    <>
      <circle r="22" fill="#3676D9" />
      <path d="M-18,-8 Q0,-4 18,-8" fill="none" stroke="#26509E" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <path d="M-20,2 Q0,6 20,2" fill="none" stroke="#5B97E8" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      <ellipse cx="-6" cy="8" rx="6" ry="3.2" fill="#26509E" opacity="0.8" transform="rotate(-12 -6 8)" />
      <path d="M5,-13 Q10,-11 15,-13" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
    </>
  );
}

function planetArtwork(id: PlanetDef['id']): ReactNode {
  switch (id) {
    case 'mercury':
      return <MercuryArt />;
    case 'venus':
      return <VenusArt />;
    case 'earth':
      return <EarthArt />;
    case 'mars':
      return <MarsArt />;
    case 'jupiter':
      return <JupiterArt />;
    case 'saturn':
      return <SaturnArt />;
    case 'uranus':
      return <UranusArt />;
    case 'neptune':
      return <NeptuneArt />;
  }
}

export function SolarSystem2D({ className }: SolarSystem2DProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof IntersectionObserver === 'undefined') return;

    const solarWrap = svg.closest<HTMLElement>('.hero__solar-wrap');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let intersecting = true;

    const updatePausedState = () => {
      const paused = !intersecting || document.hidden || reducedMotionQuery.matches;
      svg.classList.toggle('is-paused', paused);
      solarWrap?.classList.toggle('is-paused', paused);
      if (typeof svg.pauseAnimations === 'function') {
        if (paused) {
          svg.pauseAnimations();
        } else {
          svg.unpauseAnimations();
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        intersecting = entry.isIntersecting;
        updatePausedState();
      },
      { threshold: 0.05 },
    );
    observer.observe(svg);
    updatePausedState();

    document.addEventListener('visibilitychange', updatePausedState);
    reducedMotionQuery.addEventListener('change', updatePausedState);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updatePausedState);
      reducedMotionQuery.removeEventListener('change', updatePausedState);
    };
  }, []);

  const renderPlanetInner = (planet: PlanetDef) => (
    <g
      className="solar-planet-float"
      style={{ animationDuration: `${planet.floatDuration}s` }}
    >
      <g className="solar-planet-scale">{planetArtwork(planet.id)}</g>
    </g>
  );

  return (
    <div className={className} data-testid="solar-system-2d" aria-hidden="true">
      <svg
        ref={svgRef}
        className="solar-system-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMaxYMid meet"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        <defs>
          {PLANETS.map((planet) => (
            <path
              key={planet.id}
              id={`orbit-${planet.id}`}
              d={orbitPath(planet.rx, planet.ry)}
              fill="none"
            />
          ))}
        </defs>

        <g className="solar-system-parallax">
          <g className="solar-system-tint">
            <g className="solar-system-orbits" aria-hidden="true">
              {PLANETS.map((planet) => (
                <ellipse
                  key={planet.id}
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  rx={planet.rx}
                  ry={planet.ry}
                  fill="none"
                  stroke="var(--solar-tone, #FFB800)"
                  strokeWidth="1.4"
                  opacity="0.28"
                />
              ))}
            </g>

            {PLANETS.map((planet) => {
              return (
                <g key={planet.id} className={`solar-planet solar-planet--${planet.id}`}>
                  <animateMotion
                    dur={`${planet.duration}s`}
                    begin={`${(-(planet.angle / 360) * planet.duration).toFixed(2)}s`}
                    repeatCount="indefinite"
                  >
                    <mpath href={`#orbit-${planet.id}`} />
                  </animateMotion>
                  {renderPlanetInner(planet)}
                </g>
              );
            })}
          </g>
        </g>
      </svg>
    </div>
  );
}
