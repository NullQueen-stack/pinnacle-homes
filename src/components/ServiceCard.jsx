import { useState } from 'react';
import VideoBackground from './VideoBackground';

function ArrowUpRight({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A service tile whose *content* flips while its media layer stays put.
 *
 * The video sits behind the rotating faces rather than on the front face, so it
 * keeps playing all the way through the flip and shows through the frosted back
 * panel — which also means one video element per card instead of two.
 *
 * Pointer devices flip on hover (CSS). Touch devices flip on tap. Keyboard users
 * flip with Enter or Space, and the card reports its state via aria-expanded.
 */
export default function ServiceCard({ service, index, hasPointer, reducedMotion, onExplore }) {
  const [flipped, setFlipped] = useState(false);
  const { media } = service;
  const titleId = `svc-${service.key}-title`;

  // Hover handles the flip on pointer devices — but only when motion is
  // allowed, since reduced-motion users get no hover flip and need the click.
  const clickToFlip = !hasPointer || reducedMotion;
  const toggle = () => setFlipped((f) => !f);

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <article
      className={`svc ${flipped ? 'is-flipped' : ''}`}
      style={{ '--i': index }}
      tabIndex={0}
      role="button"
      aria-expanded={flipped}
      aria-labelledby={titleId}
      onClick={clickToFlip ? toggle : undefined}
      onKeyDown={onKeyDown}
      data-cursor={hasPointer ? 'View' : undefined}
    >
      <div className="svc__media">
        {media.type === 'video' ? (
          <VideoBackground
            src={media.src}
            poster={media.poster}
            reducedMotion={reducedMotion}
          />
        ) : (
          <img src={media.src} alt="" loading="lazy" decoding="async" />
        )}
      </div>
      <div className="svc__scrim" />

      <div className="svc__inner">
        <div className="svc__face svc__face--front">
          <span className="svc__num">{service.number}</span>
          <div className="svc__front-foot">
            <h3 id={titleId} className="svc__title">
              {service.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h3>
            <span className="svc__arrow" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </div>
        </div>

        <div className="svc__face svc__face--back">
          <div className="svc__back-head">
            <span className="svc__num svc__num--back">{service.number}</span>
            <h4 className="svc__back-title">{service.title.join(' ')}</h4>
          </div>

          <p className="svc__desc">{service.description}</p>

          <ul className="svc__list">
            {service.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <button
            type="button"
            className="svc__cta"
            tabIndex={-1}
            onClick={(e) => {
              e.stopPropagation();
              onExplore?.(service);
            }}
          >
            Explore service
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
