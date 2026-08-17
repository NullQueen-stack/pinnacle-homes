import { useEffect, useRef, useState } from 'react';

/**
 * A full-bleed ambient video layer with a poster-first loading strategy.
 *
 * - The poster paints immediately; the video file is only attached once the
 *   element is near the viewport (`eager` opts the hero out of that wait).
 * - Playback pauses whenever the element leaves the viewport, so a page with
 *   four videos never decodes more than the one or two you can actually see.
 * - Reduced motion, Save-Data and a missing `src` all fall back to the poster.
 */
export default function VideoBackground({
  src,
  mobileSrc,
  poster,
  alt = '',
  className = '',
  eager = false,
  reducedMotion = false,
  objectPosition,
}) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(eager);
  const [canPlay, setCanPlay] = useState(false);

  const saveData =
    typeof navigator !== 'undefined' && navigator.connection?.saveData === true;
  const posterOnly = reducedMotion || saveData || !src;

  // Attach the source only once we are close to the viewport.
  useEffect(() => {
    if (posterOnly || shouldLoad) return undefined;
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [posterOnly, shouldLoad]);

  // Play only while visible.
  useEffect(() => {
    if (posterOnly || !shouldLoad) return undefined;
    const el = wrapRef.current;
    const video = videoRef.current;
    if (!el || !video) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      video.play().catch(() => {});
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [posterOnly, shouldLoad]);

  const isNarrow = typeof window !== 'undefined' && window.innerWidth < 900;
  const resolvedSrc = isNarrow && mobileSrc ? mobileSrc : src;

  return (
    <div
      ref={wrapRef}
      className={`videobg ${className}`}
      data-ready={canPlay ? 'true' : 'false'}
      aria-hidden={alt ? undefined : 'true'}
    >
      <img
        className="videobg__poster"
        src={poster}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={objectPosition ? { objectPosition } : undefined}
      />

      {!posterOnly && shouldLoad && (
        <video
          ref={videoRef}
          className="videobg__video"
          src={resolvedSrc}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload={eager ? 'auto' : 'metadata'}
          tabIndex={-1}
          disablePictureInPicture
          onCanPlay={() => setCanPlay(true)}
          style={objectPosition ? { objectPosition } : undefined}
        />
      )}
    </div>
  );
}
