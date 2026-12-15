import { useId } from 'react';

export function NexRobot() {
  const id = useId();
  return (
    <svg className="nex-robot" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-silver`} x2=".85" y2="1">
          <stop stopColor="#f7f7ff" /><stop offset=".34" stopColor="#b2b8c7" />
          <stop offset=".67" stopColor="#72778a" /><stop offset="1" stopColor="#c3b4d5" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x2="0" y2="1">
          <stop stopColor="#272332" /><stop offset=".55" stopColor="#09080e" /><stop offset="1" stopColor="#171023" />
        </linearGradient>
      </defs>
      <g className="nex-welcome">
        <g className="nex-float">
          <g className="nex-tilt">
            <ellipse cx="32" cy="53" rx="20" ry="5" fill="#8b5cf6" opacity=".2" />
            <path d="M32 16v-6" stroke="#a7a6ba" strokeWidth="2.4" strokeLinecap="round" />
            <circle className="nex-beacon" cx="32" cy="8" r="2.8" fill="#b594ff" />
            <path d="M10 28H7.5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2H10m44-13h2.5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H54" fill="#807993" stroke="#b8abc9" />
            <rect x="8.5" y="15" width="47" height="38.5" rx="16" fill={`url(#${id}-silver)`} stroke="#c3bdd6" strokeWidth=".8" />
            <path d="M16 22c3-3 6.5-4 11-4h10c4 0 8 1 11 4" fill="none" stroke="#fff" opacity=".45" strokeLinecap="round" />
            <rect x="13" y="21" width="38" height="26" rx="10" fill={`url(#${id}-glass)`} stroke="#42394e" strokeWidth=".8" />
            <path d="M17 28c1.5-2.5 4-4 7-4h16c2.5 0 4.5.7 6 1.8" fill="none" stroke="#b59be6" opacity=".27" strokeLinecap="round" />
            <g className="nex-look">
              <g className="nex-drift">
                <rect className="nex-eye" x="21.5" y="28.5" width="6" height="10.5" rx="3" />
                <rect className="nex-eye" x="36.5" y="28.5" width="6" height="10.5" rx="3" />
              </g>
            </g>
            <path className="nex-smile" d="M28.5 41q3.5 4 7 0" fill="none" stroke="#dcff50" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M27 50h10" stroke="#292638" opacity=".45" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}
