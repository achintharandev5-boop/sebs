import type { ReactNode } from 'react';

const designs = {
  clinic: (
    <>
      <rect x="114" y="46" width="492" height="307" rx="2" fill="#111111" />
      <rect x="114" y="46" width="492" height="36" fill="#111111" />
      <circle cx="133" cy="64" r="4" fill="#2563FF" />
      <circle cx="147" cy="64" r="4" fill="#FFFFFF" opacity=".55" />
      <circle cx="161" cy="64" r="4" fill="#FFFFFF" opacity=".3" />
      <rect x="144" y="106" width="123" height="220" fill="#111111" />
      <rect x="163" y="126" width="75" height="8" fill="#FFFFFF" />
      <rect x="163" y="145" width="62" height="5" fill="#FFFFFF" opacity=".3" />
      <rect x="163" y="180" width="81" height="26" fill="#2563FF" />
      <rect x="163" y="220" width="78" height="5" fill="#FFFFFF" opacity=".45" />
      <rect x="163" y="239" width="62" height="5" fill="#FFFFFF" opacity=".25" />
      <rect x="292" y="106" width="284" height="220" fill="#FFFFFF" />
      <rect x="315" y="128" width="122" height="11" fill="#111111" />
      <rect x="315" y="151" width="174" height="5" fill="#111111" opacity=".25" />
      <rect x="315" y="181" width="236" height="1" fill="#111111" opacity=".14" />
      <rect x="315" y="204" width="236" height="1" fill="#111111" opacity=".14" />
      <rect x="315" y="227" width="236" height="1" fill="#111111" opacity=".14" />
      <rect x="315" y="250" width="236" height="1" fill="#111111" opacity=".14" />
      <rect x="315" y="273" width="236" height="1" fill="#111111" opacity=".14" />
      <rect x="315" y="181" width="40" height="7" fill="#2563FF" />
      <rect x="315" y="204" width="69" height="7" fill="#111111" opacity=".12" />
      <rect x="315" y="227" width="53" height="7" fill="#111111" opacity=".12" />
      <rect x="315" y="250" width="79" height="7" fill="#111111" opacity=".12" />
    </>
  ),
  assistant: (
    <>
      <rect x="78" y="39" width="564" height="321" fill="#2563FF" />
      <rect x="111" y="69" width="498" height="256" fill="#FFFFFF" />
      <rect x="111" y="69" width="498" height="43" fill="#111111" />
      <circle cx="135" cy="91" r="7" fill="#2563FF" />
      <rect x="153" y="87" width="104" height="8" fill="#FFFFFF" />
      <rect x="148" y="132" width="239" height="43" fill="#FFFFFF" />
      <rect x="166" y="148" width="177" height="7" fill="#111111" opacity=".55" />
      <rect x="372" y="190" width="206" height="48" fill="#2563FF" />
      <rect x="389" y="207" width="157" height="7" fill="#FFFFFF" />
      <rect x="148" y="252" width="259" height="48" fill="#FFFFFF" />
      <rect x="166" y="270" width="192" height="7" fill="#111111" opacity=".55" />
      <rect x="456" y="270" width="27" height="14" fill="#111111" />
      <rect x="493" y="270" width="27" height="14" fill="#111111" opacity=".3" />
      <rect x="530" y="270" width="27" height="14" fill="#111111" opacity=".3" />
    </>
  ),
  field: (
    <>
      <rect x="127" y="35" width="466" height="328" rx="19" fill="#FFFFFF" />
      <rect x="127" y="35" width="466" height="48" rx="19" fill="#111111" />
      <rect x="127" y="64" width="466" height="19" fill="#111111" />
      <circle cx="155" cy="59" r="6" fill="#2563FF" />
      <rect x="172" y="55" width="123" height="8" fill="#FFFFFF" />
      <rect x="154" y="106" width="161" height="11" fill="#111111" />
      <rect x="154" y="132" width="238" height="5" fill="#111111" opacity=".2" />
      <path d="M159 179H552M159 232H552M159 285H552" stroke="#111111" strokeOpacity=".12" />
      <rect x="154" y="157" width="13" height="13" fill="#2563FF" />
      <rect x="183" y="159" width="146" height="8" fill="#111111" />
      <rect x="183" y="175" width="105" height="5" fill="#111111" opacity=".27" />
      <rect x="154" y="210" width="13" height="13" fill="#111111" />
      <rect x="183" y="212" width="190" height="8" fill="#111111" />
      <rect x="183" y="228" width="131" height="5" fill="#111111" opacity=".27" />
      <rect x="154" y="263" width="13" height="13" fill="#111111" opacity=".22" />
      <rect x="183" y="265" width="170" height="8" fill="#111111" opacity=".5" />
      <rect x="183" y="281" width="118" height="5" fill="#111111" opacity=".2" />
      <rect x="427" y="304" width="132" height="34" fill="#2563FF" />
      <rect x="452" y="317" width="80" height="7" fill="#FFFFFF" />
    </>
  ),
  operations: (
    <>
      <rect x="88" y="43" width="544" height="315" fill="#111111" />
      <rect x="88" y="43" width="115" height="315" fill="#000000" />
      <rect x="110" y="70" width="71" height="10" fill="#FFFFFF" />
      <rect x="110" y="111" width="72" height="26" fill="#2563FF" />
      <rect x="110" y="157" width="54" height="6" fill="#FFFFFF" opacity=".48" />
      <rect x="110" y="179" width="59" height="6" fill="#FFFFFF" opacity=".3" />
      <rect x="110" y="201" width="46" height="6" fill="#FFFFFF" opacity=".3" />
      <rect x="222" y="69" width="148" height="9" fill="#FFFFFF" />
      <rect x="222" y="91" width="95" height="5" fill="#FFFFFF" opacity=".28" />
      <rect x="222" y="120" width="120" height="87" fill="#000000" />
      <rect x="237" y="136" width="69" height="5" fill="#FFFFFF" opacity=".42" />
      <path d="M239 185L260 170L278 178L299 153L325 164" fill="none" stroke="#2563FF" strokeWidth="4" />
      <rect x="356" y="120" width="120" height="87" fill="#000000" />
      <rect x="371" y="136" width="69" height="5" fill="#FFFFFF" opacity=".42" />
      <circle cx="417" cy="174" r="22" fill="none" stroke="#2563FF" strokeWidth="8" />
      <circle cx="417" cy="174" r="11" fill="#000000" />
      <rect x="490" y="120" width="120" height="87" fill="#000000" />
      <rect x="505" y="136" width="69" height="5" fill="#FFFFFF" opacity=".42" />
      <rect x="505" y="165" width="77" height="6" fill="#2563FF" />
      <rect x="505" y="180" width="58" height="6" fill="#FFFFFF" opacity=".28" />
      <rect x="222" y="222" width="388" height="110" fill="#000000" />
      <path d="M222 250H610M222 279H610M222 308H610" stroke="#FFFFFF" strokeOpacity=".1" />
      <path d="M251 222V332M353 222V332M447 222V332M534 222V332" stroke="#FFFFFF" strokeOpacity=".1" />
      <rect x="239" y="233" width="73" height="5" fill="#FFFFFF" opacity=".5" />
      <rect x="369" y="262" width="55" height="5" fill="#2563FF" />
      <rect x="460" y="291" width="46" height="5" fill="#FFFFFF" opacity=".45" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export function ProjectVisual({
  design,
  title,
}: {
  design: keyof typeof designs;
  title: string;
}) {
  return (
    <svg
      className="project-visual__art"
      viewBox="0 0 720 400"
      role="img"
      aria-label={`${title} concept artwork`}
      aria-describedby={`${design}-description`}
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
    >
      <desc id={`${design}-description`}>
        An original illustrative interface created for this SEBS Labs concept project.
      </desc>
      <rect width="720" height="400" fill={design === 'assistant' ? '#111111' : '#FFFFFF'} />
      {designs[design]}
    </svg>
  );
}
