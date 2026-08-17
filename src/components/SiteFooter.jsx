import VideoBackground from './VideoBackground';
import { BRAND, NAV_LINKS } from '../data/site';

export default function SiteFooter({ onNavigate, reducedMotion }) {
  return (
    <footer className="footer">
      <VideoBackground
        className="footer__media"
        src="/assets/service-skyline.mp4"
        poster="/images/poster-skyline.jpg"
        reducedMotion={reducedMotion}
      />
      <div className="footer__scrim" />

      <div className="shell footer__inner">
        <div className="footer__brand">
          <p className="footer__mark">{BRAND.name}</p>
          <p className="footer__place label">{BRAND.city}</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <p className="label">Navigate</p>
          {NAV_LINKS.map((link) => (
            <button key={link.id} type="button" onClick={() => onNavigate(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="footer__contact">
          <p className="label">Enquiries</p>
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          {BRAND.phones.map((p) => (
            <a key={p.href} href={`tel:${p.href}`}>
              {p.display}
            </a>
          ))}
        </div>

        <div className="footer__social">
          <p className="label">Follow</p>
          {BRAND.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="shell footer__base">
        <p>&copy; 2026 {BRAND.name}. All rights reserved.</p>
        <p>Dubai — United Arab Emirates</p>
      </div>
    </footer>
  );
}
