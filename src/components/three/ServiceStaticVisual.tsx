import type { ServiceCategory } from '@/config/homepage-redesign';

type VisualKey = ServiceCategory['visualKey'];

export function ServiceStaticVisual({
  visualKey,
  label,
}: {
  visualKey: VisualKey;
  label: string;
}) {
  return (
    <div className={`services-v4__static-visual services-v4__static-visual--${visualKey}`} data-testid={`service-static-${visualKey}`}>
      <svg viewBox="0 0 360 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id={`service-glow-${visualKey}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#050B19" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`service-metal-${visualKey}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EEF3FF" stopOpacity="0.64" />
            <stop offset="100%" stopColor="#111111" stopOpacity="0.92" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="130" r="118" fill={`url(#service-glow-${visualKey})`} />
        {visualKey === 'software' && (
          <>
            <rect x="50" y="46" width="160" height="130" rx="8" fill="#111111" stroke="#EEF3FF" strokeOpacity=".4" />
            <rect x="69" y="64" width="120" height="92" rx="4" fill="#050B19" stroke="#2563FF" strokeOpacity=".6" />
            <path d="M84 88H131M84 106H166M84 124H145M225 90H307V174H225Z" stroke="#1744C9" strokeWidth="2" />
            <path d="M245 110H286M245 128H274M245 146H293" stroke="#EEF3FF" strokeOpacity=".68" strokeWidth="5" />
            <circle cx="87" cy="77" r="4" fill="#2563FF" />
          </>
        )}
        {visualKey === 'digital' && (
          <>
            <path d="M45 58H250V178H45Z" fill="#111111" stroke={`url(#service-metal-${visualKey})`} strokeWidth="5" />
            <rect x="56" y="70" width="183" height="96" fill="#050B19" />
            <rect x="74" y="88" width="88" height="10" rx="5" fill="#2563FF" />
            <path d="M74 116H214M74 132H190M74 148H203" stroke="#EEF3FF" strokeOpacity=".6" strokeWidth="4" />
            <rect x="253" y="96" width="58" height="112" rx="10" fill="#111111" stroke="#EEF3FF" strokeOpacity=".7" strokeWidth="4" />
            <rect x="260" y="108" width="44" height="84" rx="5" fill="#050B19" />
            <rect x="268" y="122" width="28" height="22" rx="4" fill="#2563FF" />
          </>
        )}
        {visualKey === 'ai' && (
          <>
            <rect x="109" y="60" width="142" height="142" rx="22" fill="#111111" stroke="#EEF3FF" strokeOpacity=".5" strokeWidth="5" />
            <rect x="127" y="78" width="106" height="106" rx="14" fill="#050B19" stroke="#2563FF" strokeWidth="2" />
            <path d="M180 96L209 130L180 164L151 130Z" fill="#2563FF" />
            <circle cx="180" cy="130" r="10" fill="#EEF3FF" />
            <path d="M91 82H109M91 110H109M91 150H109M91 178H109M251 82H269M251 110H269M251 150H269M251 178H269" stroke="#EEF3FF" strokeWidth="5" />
          </>
        )}
        {visualKey === 'cloud' && (
          <>
            <path d="M99 142C70 142 62 100 93 89C106 50 157 48 176 77C211 62 247 83 246 113C278 122 271 159 241 159H100Z" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".7" strokeWidth="5" />
            <circle cx="132" cy="119" r="12" fill="#2563FF" />
            <circle cx="183" cy="103" r="12" fill="#EEF3FF" />
            <circle cx="222" cy="133" r="12" fill="#2563FF" />
            <path d="M132 119L183 103L222 133" stroke="#1744C9" strokeWidth="4" />
            <rect x="115" y="182" width="130" height="28" rx="5" fill="#111111" stroke="#1744C9" />
          </>
        )}
        {visualKey === 'networking' && (
          <>
            {[0, 1, 2].map((row) => (
              <g key={row}>
                <rect x="100" y={52 + row * 56} width="160" height="46" rx="5" fill="#111111" stroke={`url(#service-metal-${visualKey})`} strokeWidth="3" />
                <rect x="116" y={67 + row * 56} width="72" height="5" fill="#EEF3FF" opacity=".7" />
                <rect x="116" y={81 + row * 56} width="108" height="4" fill="#1744C9" />
                <circle cx="242" cy={76 + row * 56} r="5" fill="#2563FF" />
              </g>
            ))}
          </>
        )}
        {visualKey === 'cybersecurity' && (
          <>
            <path d="M180 43L253 74V129C253 172 222 201 180 220C138 201 107 172 107 129V74L180 43Z" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".74" strokeWidth="6" />
            <path d="M180 67L231 88V128C231 159 208 181 180 195C152 181 129 159 129 128V88L180 67Z" stroke="#2563FF" strokeWidth="3" />
            <path d="M158 130L174 146L205 111" stroke="#EEF3FF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {visualKey === 'managed' && (
          <>
            <circle cx="180" cy="130" r="70" stroke={`url(#service-metal-${visualKey})`} strokeWidth="16" />
            <circle cx="180" cy="130" r="46" stroke="#1744C9" strokeWidth="8" strokeDasharray="16 10" />
            <circle cx="180" cy="130" r="22" fill="#2563FF" />
            <path d="M180 41V61M180 199V219M91 130H111M249 130H269M117 67L131 81M229 179L243 193M243 67L229 81M131 179L117 193" stroke="#EEF3FF" strokeWidth="8" strokeLinecap="round" />
          </>
        )}
        {visualKey === 'consulting' && (
          <>
            <path d="M180 126L104 77M180 126L256 77M180 126L104 185M180 126L256 185M180 126V48M180 126V211" stroke="#1744C9" strokeWidth="4" />
            <circle cx="180" cy="126" r="24" fill="#2563FF" />
            <circle cx="104" cy="77" r="14" fill="#EEF3FF" />
            <circle cx="256" cy="77" r="14" fill="#EEF3FF" />
            <circle cx="104" cy="185" r="14" fill="#1744C9" />
            <circle cx="256" cy="185" r="14" fill="#1744C9" />
            <circle cx="180" cy="48" r="12" fill="#2563FF" />
            <circle cx="180" cy="211" r="12" fill="#2563FF" />
          </>
        )}
      </svg>
      <span>{label}</span>
    </div>
  );
}
