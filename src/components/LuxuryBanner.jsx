import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MaskedHeading from './MaskedHeading';
import ScrollReveal from './ScrollReveal';
import { BANNER } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

/**
 * A two-beat cinematic interstitial after Our Expertise.
 *
 * Beat one: the statement alone on a dark plate — nothing but type.
 * Beat two: that plate pins itself to the viewport (position: sticky) while the
 * image below it travels up and passes over the top of it. The caption never
 * scrolls away under its own power; it is simply covered, which reads as one
 * plane sliding over another rather than two sections following each other.
 *
 * The pin is CSS-only, so it survives with JavaScript motion disabled; GSAP
 * only adds the slow drift on the type and inside the image.
 */
export default function LuxuryBanner({ reducedMotion }) {
  const sectionRef = useRef(null);
  const captionRef = useRef(null);
  const frameRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // The type sinks a little as the image plate closes over it — parallax
      // depth between the two layers, not a fade. The caption stays legible
      // right up to the moment the image covers it.
      gsap.fromTo(
        captionRef.current,
        { yPercent: 0 },
        {
          yPercent: -9,
          ease: 'none',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: 0.9,
          },
        }
      );

      // Slow drift inside the image plate itself.
      gsap.fromTo(
        imageRef.current,
        { yPercent: -8, scale: 1.14 },
        {
          yPercent: 8,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} className="banner" aria-label="Pinnacle Homes">
      {/* ---- The caption banner: pinned, then travelled over ---- */}
      <div className="banner__caption">
        <div ref={captionRef} className="banner__caption-inner shell">
          <ScrollReveal className="banner__kicker-wrap">
            <span className="label label--accent rise banner__kicker">{BANNER.kicker}</span>
          </ScrollReveal>

          <ScrollReveal threshold={0.2}>
            <MaskedHeading lines={BANNER.heading} as="h2" className="banner__heading" />
          </ScrollReveal>

          <ScrollReveal className="banner__rule-wrap" threshold={0.2}>
            <span className="banner__rule rise" style={{ '--i': 2 }} />
          </ScrollReveal>
        </div>

        <span className="banner__caption-glow" aria-hidden="true" />
      </div>

      {/* ---- The image plate: rides up over the pinned caption ---- */}
      <div ref={frameRef} className="banner__frame">
        <div className="banner__media">
          <img
            ref={imageRef}
            className="banner__image"
            src={BANNER.image}
            alt={BANNER.imageAlt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="banner__scrim" aria-hidden="true" />
        <span className="banner__vignette" aria-hidden="true" />
      </div>
    </section>
  );
}
