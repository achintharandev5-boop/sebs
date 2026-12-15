'use client';

import { useRef, type PointerEvent } from 'react';

export function TechnologyNetwork() {
  const networkRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty(
      '--network-rotate-x',
      `${-vertical * 2.4}deg`,
    );
    event.currentTarget.style.setProperty(
      '--network-rotate-y',
      `${horizontal * 3.2}deg`,
    );
  };

  const resetPointer = () => {
    networkRef.current?.style.setProperty('--network-rotate-x', '0deg');
    networkRef.current?.style.setProperty('--network-rotate-y', '0deg');
  };

  return (
    <div
      className="technology-b__network"
      ref={networkRef}
      role="img"
      aria-label="Connected technology capabilities network"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <svg viewBox="0 0 880 310" aria-hidden="true">
        <g className="technology-b__connections">
          <path d="M440 152 142 70M440 152 332 46M440 152 548 46M440 152 736 76M440 152 738 226M440 152 548 264M440 152 330 264M440 152 142 226" />
          <path d="M142 70 332 46 548 46 736 76 738 226 548 264 330 264 142 226Z" />
          <path d="M142 70 548 264M736 76 330 264M332 46 738 226M548 46 142 226" />
        </g>
        <g className="technology-b__orbit">
          <ellipse cx="440" cy="155" rx="286" ry="104" />
        </g>
        <g className="technology-b__node">
          <circle cx="142" cy="70" r="7" />
          <text x="142" y="43">FRONTEND</text>
          <circle cx="332" cy="46" r="7" />
          <text x="332" y="20">BACKEND</text>
          <circle cx="548" cy="46" r="7" />
          <text x="548" y="20">AI &amp; AUTOMATION</text>
          <circle cx="736" cy="76" r="7" />
          <text x="736" y="49">CLOUD</text>
          <circle cx="738" cy="226" r="7" />
          <text x="738" y="258">INFRASTRUCTURE</text>
          <circle cx="548" cy="264" r="7" />
          <text x="548" y="296">DATA</text>
          <circle cx="330" cy="264" r="7" />
          <text x="330" y="296">SECURITY</text>
          <circle cx="142" cy="226" r="7" />
          <text x="142" y="258">EXPERIENCE</text>
        </g>
        <g className="technology-b__core">
          <circle cx="440" cy="152" r="44" />
          <circle cx="440" cy="152" r="34" />
          <path d="M422 153h36M440 135v36" />
          <text x="440" y="212">SEBS TECH CORE</text>
        </g>
      </svg>
    </div>
  );
}
