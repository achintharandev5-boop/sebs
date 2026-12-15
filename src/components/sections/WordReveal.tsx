import { Fragment, type CSSProperties, type ReactNode } from 'react';

export function WordReveal({ text, suffix }: { text: string; suffix?: ReactNode }) {
  const words = text.split(' ');
  return words.map((word, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <span className="motion-word" style={{ '--word': index } as CSSProperties}>
        {word}{index === words.length - 1 && suffix}
      </span>
    </Fragment>
  ));
}
