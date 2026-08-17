import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroVideoDuo from './HeroVideoDuo';
import { HERO } from '../data/site';
import { scrollToSection } from '../lib/scroll';

gsap.registerPlugin(ScrollTrigger);

// Deterministic drift positions for the ambient dust — no Math.random(), so the
// layout is identical on every render and nothing shifts between reloads.
const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37) % 97}%`,
  top: `${(i * 61) % 88}%`,
  delay: `${(i % 7) * 1.4}s`,
  duration: `${16 + (i % 5) * 4}s`,
  scale: 0.5 + ((i % 4) * 0.25),
}));

export default function Hero({ introDone, reducedMotion }) {
  const stageRef = useRef(null);
  const mediaRef = useRef(null);
  const cueRef = useRef(null);

  const particles = useMemo(() => (reducedMotion ? [] : PARTICLES), [reducedMotion]);

  // ---- Entrance: runs the moment the opening film hands over ----
  useEffect(() => {
    if (!introDone) return undefined;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(cueRef.current, { autoAlpha: 1 });
        return;
      }

      const tl = gsap.timeline();
      tl.fromTo(
        mediaRef.current,
        { scale: 1.14 },
        { scale: 1, duration: 2.2, ease: 'power2.out' },
        0
      );
      tl.fromTo(cueRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 }, 0.9);
    }, stageRef);

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  // ---- Scroll transformation: the hero recedes into a framed plate ----
  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(mediaRef.current, {
        scale: 0.9,
        borderRadius: 20,
        filter: 'brightness(0.62)',
        ease: 'none',
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      });
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={stageRef} className="hero-stage">
      <section id="hero" className="hero" aria-label="Pinnacle Homes — luxury real estate in Dubai">
        <h1 className="sr-only">{HERO.headline.join(' ')}</h1>

        <div ref={mediaRef} className="hero__media">
          <HeroVideoDuo
            className="hero__video"
            sources={HERO.videos}
            poster={HERO.poster}
            reducedMotion={reducedMotion}
          />
          <div className="hero__scrim" />
          <div className="hero__vignette" />

          {particles.length > 0 && (
            <div className="hero__dust" aria-hidden="true">
              {particles.map((p, i) => (
                <span
                  key={i}
                  style={{
                    left: p.left,
                    top: p.top,
                    animationDelay: p.delay,
                    animationDuration: p.duration,
                    '--s': p.scale,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <button
          ref={cueRef}
          type="button"
          className="hero__cue"
          onClick={() => scrollToSection('about')}
          data-cursor="Scroll"
        >
          <span className="hero__cue-label label">Scroll</span>
          <span className="hero__cue-track" aria-hidden="true">
            <span className="hero__cue-line" />
          </span>
        </button>
      </section>
    </div>
  );
}
