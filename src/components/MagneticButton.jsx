import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * A button that leans a few pixels toward the cursor and springs back on exit.
 * The effect is pointer-only: touch devices render a plain button with no
 * listeners attached at all.
 */
export default function MagneticButton({
  as: Tag = 'button',
  className = '',
  strength = 0.28,
  enabled = true,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!enabled || !el || !inner) return undefined;

    const moveEl = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const moveElY = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    const moveIn = gsap.quickTo(inner, 'x', { duration: 0.6, ease: 'power3.out' });
    const moveInY = gsap.quickTo(inner, 'y', { duration: 0.6, ease: 'power3.out' });

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      moveEl(dx * strength);
      moveElY(dy * strength);
      moveIn(dx * strength * 0.35);
      moveInY(dy * strength * 0.35);
    };

    const onLeave = () => {
      moveEl(0);
      moveElY(0);
      moveIn(0);
      moveInY(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set([el, inner], { x: 0, y: 0 });
    };
  }, [enabled, strength]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      <span ref={innerRef} className="magnetic__inner">
        {children}
      </span>
    </Tag>
  );
}
