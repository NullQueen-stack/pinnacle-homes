import { useEffect, useRef, useState } from 'react';

/**
 * Full-bleed hero background that crossfades between two looping videos.
 *
 * Mirrors VideoBackground's poster-first / pause-when-offscreen behaviour,
 * but plays two <video> elements stacked on top of each other and swaps
 * which one is visible on a timer, fading between them.
 */
export default function HeroVideoDuo({
  sources,
  poster,
  className = '',
  reducedMotion = false,
  intervalMs = 9000,
  fadeMs = 1500,
}) {
  const wrapRef = useRef(null);
  const videoRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const saveData =
    typeof navigator !== 'undefined' && navigator.connection?.saveData === true;
  const posterOnly = reducedMotion || saveData || !sources?.length;

  const isNarrow = typeof window !== 'undefined' && window.innerWidth < 900;
  const resolved = (sources || []).map((s) => (isNarrow && s.mobileSrc ? s.mobileSrc : s.src));

  // Play/pause both videos together based on viewport visibility.
  useEffect(() => {
    if (posterOnly) return undefined;
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [posterOnly]);

  useEffect(() => {
    if (posterOnly) return undefined;
    videoRefs.current.forEach((v) => {
      if (!v) return;
      if (isVisible) v.play().catch(() => {});
      else v.pause();
    });
  }, [isVisible, posterOnly]);

  // Cycle the active clip while visible.
  useEffect(() => {
    if (posterOnly || !isVisible || resolved.length < 2) return undefined;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % resolved.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [posterOnly, isVisible, intervalMs, resolved.length]);

  return (
    <div ref={wrapRef} className={`videobg ${className}`} aria-hidden="true">
      <img className="videobg__poster" src={poster} alt="" loading="eager" decoding="async" />

      {!posterOnly &&
        resolved.map((src, i) => (
          <video
            key={src}
            ref={(el) => { videoRefs.current[i] = el; }}
            className="videobg__video herobg__clip"
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
            disablePictureInPicture
            style={{
              opacity: i === activeIndex ? 1 : 0,
              transition: `opacity ${fadeMs}ms ease`,
            }}
          />
        ))}
    </div>
  );
}
