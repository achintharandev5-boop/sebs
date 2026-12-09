'use client';

import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { selectedWorkItems, type SelectedWorkItem } from '@/config/homepage-redesign';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectVisual } from './ProjectVisual';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const tiltSpring = { stiffness: 260, damping: 24, mass: 0.5 };

function EditorialWorkCard({
  item,
  index,
}: {
  item: SelectedWorkItem;
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isCoarsePointer = useMediaQuery('(pointer: coarse)');
  const disableTilt = Boolean(prefersReducedMotion || isCoarsePointer);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, tiltSpring);
  const springRotateY = useSpring(rotateY, tiltSpring);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (disableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 5);
    rotateY.set(px * 6);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      className={`work-v4__card ${item.featured ? 'work-v4__card--featured' : ''}`}
      aria-labelledby={`work-title-${item.id}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay: (index % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={
        disableTilt
          ? undefined
          : {
              rotateX: springRotateX,
              rotateY: springRotateY,
              transformPerspective: 1100,
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="work-v4__visual-wrap">
        <motion.div
          className="work-v4__visual-inner"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProjectVisual design={item.visual} title={item.name} />
        </motion.div>
        <div className="work-v4__badges">
          <span className="work-v4__badge work-v4__badge--classification">
            {item.classification}
          </span>
        </div>
      </div>

      <div className="work-v4__body">
        <div className="work-v4__meta">
          <span className="work-v4__category">{item.category}</span>
          <span className="work-v4__index">0{index + 1}</span>
        </div>

        <h3 id={`work-title-${item.id}`} className="work-v4__title">
          {item.name}
        </h3>

        <p className="work-v4__description">{item.description}</p>

        <ul className="work-v4__highlights" aria-label={`${item.name} highlights`}>
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="work-v4__footer">
          <Button href={item.actionHref} variant="ghost" size="sm" className="work-v4__action">
            {item.actionLabel}
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} data-icon-direction="diagonal" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export function SelectedWorkSection() {
  return (
    <section className="work-v4" id="work" aria-labelledby="work-heading">
      <div className="section-container__inner">
        <div className="work-v4__header">
          <SectionHeading id="work-heading" eyebrow="SELECTED WORK">
            Ideas engineered into reality.
          </SectionHeading>
        </div>
        <p className="work-v4__intro">
          Explore selected concepts and digital experiences that demonstrate our approach to solving complex technology challenges.
        </p>

        <div className="work-v4__grid" id="project-concepts">
          {selectedWorkItems.map((item, index) => (
            <EditorialWorkCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
