import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * A 7px dot that trails the pointer and swells into a labelled disc over
 * anything carrying `data-cursor="…"`. Mounted only when the device has a fine
 * pointer and motion is allowed, so it never appears on touch.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return undefined;

    document.body.classList.add('has-custom-cursor');

    const xTo = gsap.quickTo(dot, 'x', { duration: 0.32, ease: 'power3.out' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.32, ease: 'power3.out' });

    let visible = false;

    const onMove = (e) => {
      if (!visible) {
        visible = true;
        gsap.to(dot, { autoAlpha: 1, duration: 0.3 });
        gsap.set(dot, { x: e.clientX, y: e.clientY });
      }
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null;
      const nextLabel = target?.getAttribute('data-cursor') ?? '';

      if (dot.dataset.label !== nextLabel) {
        dot.dataset.label = nextLabel;
        dot.classList.toggle('cursor--active', Boolean(nextLabel));
        if (labelRef.current) labelRef.current.textContent = nextLabel;
      }
    };

    const onLeave = () => {
      visible = false;
      gsap.to(dot, { autoAlpha: 0, duration: 0.25 });
    };

    const onDown = () => gsap.to(dot, { scale: 0.82, duration: 0.18 });
    const onUp = () => gsap.to(dot, { scale: 1, duration: 0.25 });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div ref={dotRef} className="cursor" aria-hidden="true">
      <span className="cursor__dot" />
      <span ref={labelRef} className="cursor__label" />
    </div>
  );
}
