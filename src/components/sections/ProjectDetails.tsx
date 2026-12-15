'use client';

import { useId, useRef, type ReactNode } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function ProjectDetails({ name, children }: { name: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  return (
    <>
      <Button variant="icon" className="portfolio-card__open" aria-label={`Open details for ${name}`}
        aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
        <ArrowUpRight aria-hidden="true" strokeWidth={1.75} />
      </Button>
      <dialog className="portfolio-dialog" ref={ref} aria-labelledby={headingId} data-lenis-prevent="">
        <div className="portfolio-dialog__header">
          <h3 className="type-card" id={headingId}>{name}</h3>
          <form method="dialog">
            <Button variant="icon" type="submit" aria-label="Close project details">
              <X aria-hidden="true" strokeWidth={1.75} />
            </Button>
          </form>
        </div>
        {children}
      </dialog>
    </>
  );
}
