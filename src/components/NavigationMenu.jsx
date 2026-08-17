import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import MagneticButton from './MagneticButton';
import VideoBackground from './VideoBackground';
import { BRAND, NAV_LINKS } from '../data/site';
import { setScrollLock } from '../lib/scroll';

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M4 12h15M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The header rail and the full-screen menu it opens.
 *
 * The three-bar toggle is the primary navigation and stays that way at every
 * breakpoint — the only other permanent control is the Contact us CTA beside it.
 */
export default function NavigationMenu({
  open,
  onToggle,
  onNavigate,
  onContact,
  activeSection,
  visible,
  hasPointer,
  reducedMotion,
}) {
  const barTopRef = useRef(null);
  const barMidRef = useRef(null);
  const barBottomRef = useRef(null);
  const panelRef = useRef(null);
  const linkRefs = useRef([]);
  const asideRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { duration: 0.5, ease: 'power3.inOut' } });
    const dur = reducedMotion ? 0.001 : undefined;

    if (open) {
      tl.to(barTopRef.current, { y: 6, rotate: 45, duration: dur }, 0);
      tl.to(barBottomRef.current, { y: -6, rotate: -45, duration: dur }, 0);
      tl.to(barMidRef.current, { autoAlpha: 0, scaleX: 0, duration: dur }, 0);

      tl.set(panelRef.current, { autoAlpha: 1, pointerEvents: 'auto' }, 0);
      tl.fromTo(
        panelRef.current,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: reducedMotion ? 0.001 : 0.75 },
        0
      );
      tl.fromTo(
        linkRefs.current.filter(Boolean),
        { autoAlpha: 0, y: reducedMotion ? 0 : 64 },
        { autoAlpha: 1, y: 0, stagger: reducedMotion ? 0 : 0.075, duration: reducedMotion ? 0.001 : 0.9 },
        reducedMotion ? 0 : 0.22
      );
      tl.fromTo(
        asideRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: reducedMotion ? 0.001 : 0.6 },
        reducedMotion ? 0 : 0.5
      );
    } else {
      tl.to(barTopRef.current, { y: 0, rotate: 0, duration: dur }, 0);
      tl.to(barBottomRef.current, { y: 0, rotate: 0, duration: dur }, 0);
      tl.to(barMidRef.current, { autoAlpha: 1, scaleX: 1, duration: dur }, 0);
      tl.to(
        panelRef.current,
        { clipPath: 'inset(0% 0% 100% 0%)', duration: reducedMotion ? 0.001 : 0.55 },
        0
      );
      tl.set(panelRef.current, { autoAlpha: 0, pointerEvents: 'none' });
    }

    return () => tl.kill();
  }, [open, reducedMotion]);

  // Lock the page behind the panel, and let Escape close it.
  useEffect(() => {
    setScrollLock(open);
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onToggle();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onToggle]);

  useEffect(() => () => setScrollLock(false), []);

  return (
    <>
      <header className={`site-header ${visible ? 'is-visible' : ''} ${open ? 'is-open' : ''}`}>
        <a
          className="site-header__brand"
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          data-cursor="Top"
        >
          <span className="site-header__mark">{BRAND.name}</span>
          <span className="site-header__place">{BRAND.city}</span>
        </a>

        <div className="site-header__actions">
          <MagneticButton
            className="cta-link"
            enabled={hasPointer && !reducedMotion}
            onClick={onContact}
            aria-label="Go to the contact section"
          >
            <span className="cta-link__text">Contact us</span>
            <span className="cta-link__icon" aria-hidden="true">
              <ArrowRight />
            </span>
            <span className="cta-link__underline" aria-hidden="true" />
          </MagneticButton>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={onToggle}
            data-cursor={open ? 'Close' : 'Menu'}
          >
            <span ref={barTopRef} className="menu-toggle__bar" />
            <span ref={barMidRef} className="menu-toggle__bar" />
            <span ref={barBottomRef} className="menu-toggle__bar" />
          </button>
        </div>
      </header>

      <nav ref={panelRef} id="site-menu" className="menu-panel" aria-hidden={!open}>
        <VideoBackground
          className="menu-panel__media"
          src="/assets/nav-bg-video.mp4"
          poster="/images/poster-skyline.jpg"
          reducedMotion={reducedMotion}
        />
        <div className="menu-panel__scrim" />

        <ul className="menu-panel__list">
          {NAV_LINKS.map((link, i) => (
            <li key={link.id}>
              <button
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                type="button"
                className={`menu-panel__link ${activeSection === link.id ? 'is-current' : ''}`}
                onClick={() => onNavigate(link.id)}
                tabIndex={open ? 0 : -1}
                data-cursor="Go"
              >
                <span className="menu-panel__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="menu-panel__label">{link.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div ref={asideRef} className="menu-panel__aside">
          <div>
            <p className="label">Studio</p>
            <p className="menu-panel__detail">{BRAND.address}</p>
          </div>
          <div>
            <p className="label">Enquiries</p>
            <a className="menu-panel__detail" href={`mailto:${BRAND.email}`} tabIndex={open ? 0 : -1}>
              {BRAND.email}
            </a>
            {BRAND.phones.map((p) => (
              <a
                key={p.href}
                className="menu-panel__detail"
                href={`tel:${p.href}`}
                tabIndex={open ? 0 : -1}
              >
                {p.display}
              </a>
            ))}
          </div>
          <div>
            <p className="label">Follow</p>
            <div className="menu-panel__socials">
              {BRAND.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
