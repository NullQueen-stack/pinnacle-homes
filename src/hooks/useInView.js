import { useEffect, useRef, useState } from 'react';

/**
 * Adds `is-inview` once an element has entered the viewport, which is all the
 * CSS-driven reveals need. Cheaper than a GSAP timeline per element, and it
 * never leaves content invisible if the observer fails to fire.
 */
export default function useInView({ threshold = 0.18, once = true, rootMargin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.unobserve(entry.target);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once, rootMargin]);

  return [ref, inView];
}
