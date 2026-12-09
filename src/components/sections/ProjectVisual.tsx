import type { ReactNode } from 'react';

const screens = {
  clinic: (
    <>
      <rect x="166" y="126" width="160" height="270" fill="#050B19" />
      <text x="188" y="160" fill="#EEF3FF" fontSize="13" fontWeight="600">CLINIC / CARE</text>
      <rect x="188" y="183" width="104" height="30" rx="8" fill="#2563FF" />
      <text x="204" y="202" fill="#FFFFFF" fontSize="10" fontWeight="500">New appointment</text>
      <text x="188" y="245" fill="#EEF3FF" opacity=".58" fontSize="10">WORKSPACE</text>
      <text x="188" y="273" fill="#EEF3FF" fontSize="12">Overview</text>
      <text x="188" y="303" fill="#EEF3FF" opacity=".68" fontSize="12">Appointments</text>
      <text x="188" y="333" fill="#EEF3FF" opacity=".68" fontSize="12">Practitioners</text>
      <text x="188" y="363" fill="#EEF3FF" opacity=".68" fontSize="12">Patient records</text>
      <rect x="344" y="126" width="410" height="270" rx="0" fill="#EEF3FF" />
      <text x="370" y="161" fill="#111111" fontSize="18" fontWeight="600">Appointments</text>
      <text x="370" y="182" fill="#111111" opacity=".55" fontSize="10">Tuesday, 18 June · Daily schedule</text>
      <rect x="370" y="202" width="194" height="169" rx="10" fill="#FFFFFF" />
      <text x="386" y="225" fill="#111111" fontSize="11" fontWeight="600">June 2026</text>
      <path d="M385 243H548M385 270H548M385 297H548M385 324H548M410 238V353M439 238V353M468 238V353M497 238V353M526 238V353" stroke="#111111" strokeOpacity=".12" />
      <circle cx="468" cy="284" r="11" fill="#2563FF" />
      <text x="384" y="255" fill="#111111" opacity=".45" fontSize="8">M T W T F S S</text>
      <rect x="580" y="202" width="150" height="169" rx="10" fill="#FFFFFF" />
      <text x="596" y="225" fill="#111111" fontSize="11" fontWeight="600">Today</text>
      <text x="596" y="251" fill="#111111" fontSize="9">09:30  ·  Consultation</text>
      <text x="596" y="268" fill="#111111" opacity=".5" fontSize="8">Dr. Perera · Room 02</text>
      <path d="M596 279H714" stroke="#111111" strokeOpacity=".12" />
      <text x="596" y="301" fill="#111111" fontSize="9">11:00  ·  Follow-up</text>
      <text x="596" y="318" fill="#111111" opacity=".5" fontSize="8">Dr. Silva · Room 01</text>
      <rect x="596" y="337" width="89" height="18" rx="9" fill="#2563FF" />
      <text x="610" y="350" fill="#FFFFFF" fontSize="8">View schedule</text>
    </>
  ),
  assistant: (
    <>
      <rect x="166" y="126" width="130" height="270" fill="#050B19" />
      <text x="187" y="160" fill="#EEF3FF" fontSize="13" fontWeight="600">SEBS / ASSIST</text>
      <rect x="184" y="184" width="95" height="30" rx="8" fill="#111111" />
      <text x="197" y="203" fill="#EEF3FF" fontSize="9">New conversation</text>
      <text x="187" y="249" fill="#EEF3FF" opacity=".58" fontSize="9">RECENT</text>
      <text x="187" y="276" fill="#EEF3FF" fontSize="10">Service enquiry</text>
      <text x="187" y="305" fill="#EEF3FF" opacity=".64" fontSize="10">Order status</text>
      <text x="187" y="334" fill="#EEF3FF" opacity=".64" fontSize="10">Returns policy</text>
      <rect x="310" y="126" width="444" height="270" fill="#111111" />
      <text x="334" y="160" fill="#EEF3FF" fontSize="16" fontWeight="600">Customer support</text>
      <text x="334" y="180" fill="#EEF3FF" opacity=".52" fontSize="9">AI-guided conversations · Human handoff enabled</text>
      <rect x="334" y="199" width="228" height="47" rx="12" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".1" />
      <text x="349" y="218" fill="#EEF3FF" fontSize="10">I need help choosing a plan</text>
      <text x="349" y="234" fill="#EEF3FF" opacity=".52" fontSize="8">Customer · 10:42</text>
      <rect x="484" y="258" width="244" height="58" rx="12" fill="#1744C9" />
      <text x="500" y="279" fill="#FFFFFF" fontSize="10">I can help compare the available</text>
      <text x="500" y="295" fill="#FFFFFF" fontSize="10">options based on your needs.</text>
      <text x="500" y="308" fill="#EEF3FF" opacity=".72" fontSize="8">Assistant · 10:43</text>
      <rect x="334" y="332" width="394" height="42" rx="10" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".15" />
      <text x="351" y="357" fill="#EEF3FF" opacity=".5" fontSize="10">Write a reply…</text>
      <circle cx="705" cy="353" r="13" fill="#2563FF" />
      <path d="M700 353H710M706 349L710 353L706 357" stroke="#FFFFFF" strokeWidth="1.5" />
    </>
  ),
  field: (
    <>
      <rect x="166" y="126" width="588" height="270" fill="#EEF3FF" />
      <text x="190" y="161" fill="#111111" fontSize="17" fontWeight="600">Today&apos;s route</text>
      <text x="190" y="181" fill="#111111" opacity=".55" fontSize="9">Wednesday, 18 June · 6 scheduled jobs</text>
      <rect x="190" y="199" width="348" height="174" rx="10" fill="#FFFFFF" />
      <path d="M211 231C260 244 275 208 321 231S376 288 412 266S468 221 515 248M211 326C256 294 289 325 327 299S389 278 424 303S474 345 515 314" fill="none" stroke="#1744C9" strokeOpacity=".35" strokeWidth="7" />
      <path d="M212 289C260 286 277 252 321 263S383 322 424 293S474 265 513 281" fill="none" stroke="#2563FF" strokeWidth="3" />
      <circle cx="212" cy="289" r="7" fill="#2563FF" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="321" cy="263" r="7" fill="#2563FF" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="424" cy="293" r="7" fill="#2563FF" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="513" cy="281" r="7" fill="#2563FF" stroke="#FFFFFF" strokeWidth="3" />
      <rect x="553" y="199" width="177" height="174" rx="10" fill="#FFFFFF" />
      <text x="570" y="224" fill="#111111" fontSize="11" fontWeight="600">Next job</text>
      <circle cx="583" cy="254" r="12" fill="#2563FF" />
      <text x="605" y="252" fill="#111111" fontSize="9" fontWeight="600">Site inspection</text>
      <text x="605" y="266" fill="#111111" opacity=".52" fontSize="8">10:30 · Moratuwa</text>
      <path d="M571 285H712" stroke="#111111" strokeOpacity=".12" />
      <text x="571" y="307" fill="#111111" fontSize="9">Assigned technician</text>
      <text x="571" y="324" fill="#111111" opacity=".58" fontSize="9">N. Fernando</text>
      <rect x="571" y="340" width="97" height="20" rx="10" fill="#2563FF" />
      <text x="585" y="354" fill="#FFFFFF" fontSize="8">Open job details</text>
    </>
  ),
  operations: (
    <>
      <rect x="166" y="126" width="126" height="270" fill="#050B19" />
      <text x="187" y="160" fill="#EEF3FF" fontSize="13" fontWeight="600">OPS / FLOW</text>
      <rect x="182" y="184" width="96" height="29" rx="7" fill="#1744C9" />
      <text x="196" y="203" fill="#FFFFFF" fontSize="9">Overview</text>
      <text x="187" y="249" fill="#EEF3FF" opacity=".68" fontSize="10">Inventory</text>
      <text x="187" y="278" fill="#EEF3FF" opacity=".68" fontSize="10">Approvals</text>
      <text x="187" y="307" fill="#EEF3FF" opacity=".68" fontSize="10">Workflows</text>
      <text x="187" y="336" fill="#EEF3FF" opacity=".68" fontSize="10">Integrations</text>
      <rect x="306" y="126" width="448" height="270" fill="#111111" />
      <text x="330" y="160" fill="#EEF3FF" fontSize="17" fontWeight="600">Operations overview</text>
      <text x="330" y="179" fill="#EEF3FF" opacity=".5" fontSize="9">Workspace activity · Last 30 days</text>
      {[
        { x: 330, label: 'Open workflows', value: '24' },
        { x: 462, label: 'Pending reviews', value: '08' },
        { x: 594, label: 'Connected systems', value: '12' },
      ].map(({ x, label, value }) => (
        <g key={label}>
          <rect x={x} y="197" width="118" height="57" rx="8" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".08" />
          <text x={x + 12} y="217" fill="#EEF3FF" opacity=".54" fontSize="8">{label}</text>
          <text x={x + 12} y="242" fill="#EEF3FF" fontSize="17" fontWeight="600">{value}</text>
        </g>
      ))}
      <rect x="330" y="267" width="388" height="110" rx="8" fill="#050B19" />
      <text x="347" y="288" fill="#EEF3FF" fontSize="9" fontWeight="500">Activity across connected systems</text>
      <path d="M348 349L383 333L417 340L454 311L489 321L528 298L561 310L598 291L635 302L699 278" fill="none" stroke="#2563FF" strokeWidth="3" />
      <path d="M348 356H700M348 333H700M348 310H700" stroke="#EEF3FF" strokeOpacity=".1" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export function ProjectVisual({
  design,
  title,
}: {
  design: keyof typeof screens;
  title: string;
}) {
  return (
    <svg
      className="project-visual__art"
      viewBox="0 0 920 500"
      role="img"
      aria-label={`${title} concept interface preview`}
      aria-describedby={`${design}-description`}
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
    >
      <defs>
        <linearGradient id={`screen-background-${design}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#050B19" />
          <stop offset="100%" stopColor="#000000" />
        </linearGradient>
        <linearGradient id={`screen-frame-${design}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EEF3FF" stopOpacity=".3" />
          <stop offset="50%" stopColor="#111111" />
          <stop offset="100%" stopColor="#2563FF" stopOpacity=".42" />
        </linearGradient>
        <filter id={`screen-shadow-${design}`} x="-20%" y="-20%" width="140%" height="150%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <clipPath id={`screen-clip-${design}`}>
          <rect x="151" y="106" width="618" height="300" rx="12" />
        </clipPath>
      </defs>
      <rect width="920" height="500" fill={`url(#screen-background-${design})`} />
      <ellipse cx="460" cy="423" rx="286" ry="26" fill="#2563FF" opacity=".18" filter={`url(#screen-shadow-${design})`} />
      <rect x="123" y="69" width="674" height="354" rx="24" fill={`url(#screen-frame-${design})`} />
      <rect x="132" y="78" width="656" height="336" rx="18" fill="#111111" />
      <rect x="151" y="91" width="618" height="32" rx="10" fill="#050B19" />
      <circle cx="171" cy="107" r="4" fill="#2563FF" />
      <circle cx="185" cy="107" r="4" fill="#EEF3FF" opacity=".48" />
      <circle cx="199" cy="107" r="4" fill="#EEF3FF" opacity=".3" />
      <rect x="224" y="101" width="186" height="12" rx="6" fill="#111111" stroke="#EEF3FF" strokeOpacity=".12" />
      <text x="242" y="110" fill="#EEF3FF" opacity=".52" fontSize="6" fontFamily="Poppins, sans-serif">preview.sebslabs.local / {design}</text>
      <g clipPath={`url(#screen-clip-${design})`} fontFamily="Poppins, sans-serif">
        {screens[design]}
      </g>
      <path d="M123 423H797L754 450H166L123 423Z" fill="#111111" stroke="#EEF3FF" strokeOpacity=".22" />
      <path d="M366 428H554L540 441H380L366 428Z" fill="#050B19" />
      <desc id={`${design}-description`}>
        An original, illustrative interface concept created for the {title} project preview.
      </desc>
    </svg>
  );
}
