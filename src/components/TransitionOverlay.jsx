import { forwardRef, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

/**
 * One dark plate, two jobs.
 *
 * `intro()`  — the opening film. The screen starts black, a hairline datum
 *              draws itself across the centre, the wordmark settles beneath it,
 *              then the whole plate wipes upward to uncover the hero. It hands
 *              control back (via `onReveal`) *before* it finishes wiping, so the
 *              hero content is already rising as the plate clears. ~1.9s total.
 *
 * `sweep()`  — the page transition used by the menu. Covers, jumps the scroll
 *              position while nothing is visible, uncovers. ~800ms.
 */
const TransitionOverlay = forwardRef(function TransitionOverlay({ reducedMotion }, ref) {
  const elRef = useRef(null);
  const ruleRef = useRef(null);
  const markRef = useRef(null);

  useImperativeHandle(ref, () => ({
    intro(onReveal) {
      return new Promise((resolve) => {
        const el = elRef.current;
        if (!el) {
          onReveal?.();
          resolve();
          return;
        }

        if (reducedMotion) {
          const tl = gsap.timeline({ onComplete: resolve });
          tl.set([ruleRef.current, markRef.current], { autoAlpha: 0 });
          tl.call(() => onReveal?.());
          tl.to(el, { autoAlpha: 0, duration: 0.4, ease: 'power1.out' });
          tl.set(el, { pointerEvents: 'none' });
          return;
        }

        const tl = gsap.timeline({ onComplete: resolve });

        tl.set(el, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)' });
        tl.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power2.inOut' },
          0.12
        );
        tl.fromTo(
          markRef.current,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          0.55
        );
        tl.to([ruleRef.current, markRef.current], { autoAlpha: 0, duration: 0.35 }, 1.0);

        // Hand the stage over while the plate is still clearing.
        tl.call(() => onReveal?.(), null, 1.05);

        tl.to(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'power3.inOut' },
          1.05
        );
        tl.set(el, { autoAlpha: 0, pointerEvents: 'none' });
      });
    },

    /** Covers the screen, runs `onCovered` while hidden, then uncovers. */
    sweep(onCovered) {
      return new Promise((resolve) => {
        const el = elRef.current;
        if (!el) {
          onCovered?.();
          resolve();
          return;
        }

        gsap.set([ruleRef.current, markRef.current], { autoAlpha: 0 });

        if (reducedMotion) {
          const tl = gsap.timeline({ onComplete: resolve });
          tl.set(el, { autoAlpha: 0, clipPath: 'inset(0% 0% 0% 0%)', pointerEvents: 'auto' });
          tl.to(el, { autoAlpha: 1, duration: 0.25 });
          tl.call(() => onCovered?.());
          tl.to(el, { autoAlpha: 0, duration: 0.25 });
          tl.set(el, { pointerEvents: 'none' });
          return;
        }

        const tl = gsap.timeline({ onComplete: resolve });
        tl.set(el, { autoAlpha: 1, pointerEvents: 'auto', clipPath: 'inset(100% 0% 0% 0%)' });
        tl.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.38, ease: 'power3.in' });
        tl.call(() => onCovered?.());
        tl.to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.42, ease: 'power3.out' }, '+=0.06');
        tl.set(el, { autoAlpha: 0, pointerEvents: 'none' });
      });
    },
  }));

  return (
    <div ref={elRef} className="curtain" aria-hidden="true">
      <div className="curtain__mark-wrap">
        <span ref={ruleRef} className="curtain__rule" />
        <span ref={markRef} className="curtain__mark">
          Pinnacle Homes <em>Dubai</em>
        </span>
      </div>
    </div>
  );
});

export default TransitionOverlay;
