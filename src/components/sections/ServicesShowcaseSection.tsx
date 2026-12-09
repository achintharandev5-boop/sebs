'use client';

import {
  Suspense,
  lazy,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { serviceCategories } from '@/config/homepage-redesign';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceStaticVisual } from '@/components/three/ServicePreviewScene';
import { WebGLErrorBoundary, useWebGLSupport } from '@/lib/webgl';

const ServicePreviewScene = lazy(() =>
  import('@/components/three/ServicePreviewScene').then((m) => ({
    default: m.ServicePreviewScene,
  })),
);

export function ServicesShowcaseSection() {
  const [activeId, setActiveId] = useState<string>(serviceCategories[0].id);
  const [webglFailed, setWebglFailed] = useState(false);
  const webglSupported = useWebGLSupport();
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeService =
    serviceCategories.find((item) => item.id === activeId) ?? serviceCategories[0];

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowDown'
        ? (index + 1) % serviceCategories.length
        : (index - 1 + serviceCategories.length) % serviceCategories.length;
    triggerRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      className="services-v4"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="section-container__inner">
        <div className="services-v4__header">
          <SectionHeading id="services-heading" eyebrow="OUR SERVICES">
            Technology without limits.
          </SectionHeading>
          <p className="services-v4__intro">
            Select any capability below to inspect how we architect, engineer, and support systems built for real business demands.
          </p>
        </div>

        <div className="services-v4__layout">
          <div className="services-v4__accordion" role="region" aria-label="Service categories">
            {serviceCategories.map((service, index) => {
              const isExpanded = activeId === service.id;
              const panelId = `service-panel-${service.id}`;
              const triggerId = `service-trigger-${service.id}`;

              return (
                <div
                  key={service.id}
                  className={`services-v4__row ${isExpanded ? 'services-v4__row--active' : ''}`}
                >
                  <h3 className="services-v4__row-heading">
                    <button
                      ref={(el) => {
                        triggerRefs.current[index] = el;
                      }}
                      id={triggerId}
                      type="button"
                      className="services-v4__trigger"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => setActiveId(service.id)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                    >
                      <span className="services-v4__number">{service.number}</span>
                      <span className="services-v4__title-group">
                        <span className="services-v4__title">{service.title}</span>
                        <span className="services-v4__summary">{service.summary}</span>
                      </span>
                      <span className="services-v4__icon" aria-hidden="true">
                        {isExpanded ? <Minus size={18} strokeWidth={2} /> : <Plus size={18} strokeWidth={2} />}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="services-v4__panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="services-v4__panel-inner">
                          <p className="services-v4__description">{service.description}</p>

                          <ul className="services-v4__capabilities" aria-label={`${service.title} capabilities`}>
                            {service.capabilities.map((cap) => (
                              <li key={cap}>{cap}</li>
                            ))}
                          </ul>

                          {/* Mobile inline visual preview */}
                          <div className="services-v4__mobile-visual">
                            <ServiceStaticVisual
                              visualKey={service.visualKey}
                              label={`${service.number} · ${service.title}`}
                            />
                          </div>

                          <div className="services-v4__panel-cta">
                            <MagneticButton href="#consultation" variant="primary" size="sm">
                              Build With Us
                              <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} data-icon-direction="diagonal" />
                            </MagneticButton>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="services-v4__preview-col">
            <div className="services-v4__preview-stage glass-surface glass-surface--card">
              <div className="services-v4__preview-meta">
                <span className="services-v4__preview-badge">{activeService.number}</span>
                <span className="services-v4__preview-label">{activeService.title}</span>
              </div>

              <div className="services-v4__preview-viewport">
                {!webglFailed && webglSupported ? (
                  <WebGLErrorBoundary onError={() => setWebglFailed(true)}>
                    <Suspense
                      fallback={
                        <ServiceStaticVisual
                          visualKey={activeService.visualKey}
                          label={activeService.title}
                        />
                      }
                    >
                      <ServicePreviewScene
                        visualKey={activeService.visualKey}
                        onError={() => setWebglFailed(true)}
                      />
                    </Suspense>
                  </WebGLErrorBoundary>
                ) : (
                  <ServiceStaticVisual
                    visualKey={activeService.visualKey}
                    label={activeService.title}
                  />
                )}
              </div>

              <p className="services-v4__preview-caption">{activeService.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
