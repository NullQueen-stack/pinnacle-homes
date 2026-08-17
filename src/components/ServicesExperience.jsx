import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceCard from './ServiceCard';
import MaskedHeading from './MaskedHeading';
import ScrollReveal from './ScrollReveal';
import { SERVICES } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesExperience({ hasPointer, reducedMotion, onExplore }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const railRef = useRef(null);
  const progressRef = useRef(null);

  // On wide screens the rail drifts sideways as the section passes — the cards
  // read as one continuous portfolio rather than a grid. Narrow screens and
  // reduced-motion users get the same cards stacked, with no transform at all.
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        wide: '(min-width: 1100px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        if (!context.conditions.wide || reducedMotion) return;

        const rail = railRef.current;
        const viewport = viewportRef.current;
        if (!rail || !viewport) return;

        const distance = () => Math.max(0, rail.scrollWidth - viewport.clientWidth);

        gsap.fromTo(
          rail,
          { x: 0 },
          {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 62%',
              end: 'bottom bottom',
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 62%',
              end: 'bottom bottom',
              scrub: 0.9,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section id="services" ref={sectionRef} className="section section--dark services">
      <div className="shell">
        <ScrollReveal className="section-index">
          <span className="label label--accent rise">{SERVICES.index}</span>
          <span className="label rise" style={{ '--i': 1 }}>
            {SERVICES.label}
          </span>
          <span className="section-index__rule" />
        </ScrollReveal>

        <ScrollReveal className="services__head">
          <MaskedHeading lines={SERVICES.heading} as="h2" className="display" />
          <p className="services__intro rise" style={{ '--i': 2 }}>
            {SERVICES.intro}
          </p>
        </ScrollReveal>
      </div>

      <div ref={viewportRef} className="services__viewport">
        <div ref={railRef} className="services__rail">
          {SERVICES.items.map((service, i) => (
            <ServiceCard
              key={service.key}
              service={service}
              index={i}
              hasPointer={hasPointer}
              reducedMotion={reducedMotion}
              onExplore={onExplore}
            />
          ))}
        </div>
      </div>

      <div className="shell">
        <div className="services__foot">
          <span className="services__progress" aria-hidden="true">
            <span ref={progressRef} className="services__progress-fill" />
          </span>
          <p className="label services__hint">
            {hasPointer ? 'Hover a card for detail' : 'Tap a card for detail'}
          </p>
        </div>
      </div>
    </section>
  );
}
