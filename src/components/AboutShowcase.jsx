import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MaskedHeading from './MaskedHeading';
import ScrollReveal from './ScrollReveal';
import VideoBackground from './VideoBackground';
import { ABOUT } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

export default function AboutShowcase({ reducedMotion }) {
  const sectionRef = useRef(null);
  const plateRef = useRef(null);
  const imageRef = useRef(null);
  const bgImageRef = useRef(null);
  const statRefs = useRef([]);

  // Count-up, once, when the figures are actually on screen.
  useEffect(() => {
    const ctx = gsap.context(() => {
      statRefs.current.filter(Boolean).forEach((el, i) => {
        const target = ABOUT.stats[i].value;

        if (reducedMotion) {
          el.textContent = String(target);
          return;
        }

        const counter = { v: 0 };
        gsap.to(counter, {
          v: target,
          duration: 1.9,
          ease: 'power2.out',
          snap: { v: 1 },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.v));
          },
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Slow parallax inside the image mask.
  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { yPercent: -7, scale: 1.14 },
        {
          yPercent: 7,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: plateRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Backdrop skyline drifts opposite the scroll, slower and wider than the
  // foreground plate, so the section reads as layered rather than flat.
  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgImageRef.current,
        { yPercent: -12 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="about" ref={sectionRef} className="section section--light about">
      <div className="about__bg" aria-hidden="true">
        <img
          ref={bgImageRef}
          className="about__bg-image"
          src={ABOUT.backgroundImage}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className="about__bg-blob" />
        <span className="about__bg-grid" />
      </div>

      <div className="shell">
        <ScrollReveal className="section-index">
          <span className="label label--accent rise">{ABOUT.index}</span>
          <span className="label rise" style={{ '--i': 1 }}>
            {ABOUT.label}
          </span>
          <span className="section-index__rule" />
        </ScrollReveal>

        <div className="about__grid">
          <ScrollReveal className="about__headline">
            <span className="about__watermark" aria-hidden="true">
              {ABOUT.index}
            </span>
            <MaskedHeading lines={ABOUT.heading} as="h2" className="display about__heading" />
          </ScrollReveal>

          <ScrollReveal className="about__body">
            {ABOUT.body.map((p, i) => (
              <p key={p.slice(0, 24)} className={`rise ${i === 0 ? 'lede' : 'about__body-p'}`} style={{ '--i': i }}>
                {p}
              </p>
            ))}
            <p className="about__sign rise" style={{ '--i': 2 }}>
              <span className="label">Est.</span> Dubai
            </p>
          </ScrollReveal>
        </div>
      </div>

      <ScrollReveal className="about__plate-wrap" threshold={0.12}>
        <div ref={plateRef} className="about__plate">
          <div ref={imageRef} className="about__image">
            <VideoBackground
              src={ABOUT.media.src}
              poster={ABOUT.media.poster}
              reducedMotion={reducedMotion}
              objectPosition="center 62%"
            />
          </div>
          <span className="about__plate-tag label">Private residence — Al Barari</span>
        </div>

        <div className="about__stats">
          {ABOUT.stats.map((stat, i) => (
            <div key={stat.label} className="about__stat rise" style={{ '--i': i }}>
              <p className="about__stat-value">
                <span
                  ref={(el) => {
                    statRefs.current[i] = el;
                  }}
                >
                  0
                </span>
                <em>{stat.suffix}</em>
              </p>
              <p className="label">{stat.label}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
