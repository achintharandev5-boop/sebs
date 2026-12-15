'use client';

import { useEffect, useRef, useState } from 'react';
import { Link2 } from 'lucide-react';

export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const article = document.getElementById('insight-reading-body');
    if (!article) return;
    let frame = 0;

    function draw() {
      frame = 0;
      const bounds = article!.getBoundingClientRect();
      const start = window.innerHeight * 0.55;
      const end = window.innerHeight * 0.3;
      const progress = (start - bounds.top) / Math.max(1, bounds.height + start - end);
      bar.current?.style.setProperty('--reading-progress', String(Math.max(0, Math.min(1, progress))));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(article);
    observer.observe(document.body);
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={bar} className="insight-progress" aria-hidden="true"><span /></div>;
}

export function CopyArticleLink({ url }: { url: string }) {
  const [message, setMessage] = useState('');
  return (
    <>
      <button className="ds-btn ds-btn--secondary" type="button" onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setMessage('Link copied.');
        } catch {
          setMessage('Copy the article link from your address bar.');
        }
      }}><Link2 size={18} aria-hidden="true" /> Copy link</button>
      <span className="insight-share__status type-small" role="status">{message}</span>
    </>
  );
}
