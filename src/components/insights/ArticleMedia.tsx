import Image from 'next/image';
import type { ReactNode } from 'react';

export function ArticleFigure({ src, alt, width, height, children }: {
  src: string; alt: string; width: number; height: number; children?: ReactNode;
}) {
  return (
    <figure>
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 820px) 100vw, 800px" />
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}

export function ArticleVideo({ src, title, captions }: { src: string; title: string; captions: string }) {
  return (
    <figure>
      <video controls preload="none" aria-label={title} src={src}>
        <track kind="captions" src={captions} srcLang="en" label="English" default />
      </video>
      <figcaption>{title}</figcaption>
    </figure>
  );
}
