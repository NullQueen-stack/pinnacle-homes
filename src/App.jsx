import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import NavigationMenu from './components/NavigationMenu';
import Hero from './components/Hero';
import AboutShowcase from './components/AboutShowcase';
import ServicesExperience from './components/ServicesExperience';
import LuxuryBanner from './components/LuxuryBanner';
import Contact from './components/Contact';
import SiteFooter from './components/SiteFooter';
import TransitionOverlay from './components/TransitionOverlay';
import CustomCursor from './components/CustomCursor';

import useReducedMotion from './hooks/useReducedMotion';
import usePointerCapability from './hooks/usePointerCapability';
import { SECTIONS, scrollToSection, setScrollLock } from './lib/scroll';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reducedMotion = useReducedMotion();
  const hasPointer = usePointerCapability();

  const [menuOpen, setMenuOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  const overlayRef = useRef(null);
  const introStarted = useRef(false);

  // ---- Opening film ----
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    setScrollLock(true);

    // StrictMode runs effects twice in development. The lock is re-applied above
    // on the second pass, but the film itself must only ever play once.
    if (introStarted.current) return;
    introStarted.current = true;

    const reveal = () => {
      setIntroDone(true);
      setScrollLock(false);
      setLoading(false);
      ScrollTrigger.refresh();
    };

    // Failsafe: requestAnimationFrame is paused in background tabs, so a visitor
    // who opens the site in one would come back to a page still holding its
    // scroll lock. setTimeout keeps running there, so it releases the page even
    // if the timeline never got a frame.
    const failsafe = window.setTimeout(reveal, 2600);

    overlayRef.current?.intro(() => setIntroDone(true)).then(() => {
      window.clearTimeout(failsafe);
      reveal();
    });
  }, []);

  // Late-loading webfonts change heading heights — re-measure once they land.
  useEffect(() => {
    if (!document.fonts?.ready) return;
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  // ---- Which section is on screen (drives the menu's current-state) ----
  useEffect(() => {
    const elements = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [loading]);

  // ---- Navigation ----

  // Menu links get the curtain: cover, jump, uncover (~800ms). Jumping while
  // covered avoids a several-thousand-pixel smooth scroll to reach the footer.
  const handleNavigate = useCallback(
    (id) => {
      if (!menuOpen) {
        scrollToSection(id);
        return;
      }
      setMenuOpen(false);
      overlayRef.current?.sweep(() => {
        scrollToSection(id, { instant: true });
      });
    },
    [menuOpen]
  );

  // The header CTA always travels the page rather than cutting to it.
  const handleContact = useCallback(() => {
    if (menuOpen) {
      setMenuOpen(false);
      window.setTimeout(() => scrollToSection('contact'), 420);
      return;
    }
    scrollToSection('contact');
  }, [menuOpen]);

  return (
    <div className={`app ${loading ? 'is-loading' : ''}`} data-motion={reducedMotion ? 'reduced' : 'full'}>
      <NavigationMenu
        open={menuOpen}
        visible={introDone}
        activeSection={activeSection}
        hasPointer={hasPointer}
        reducedMotion={reducedMotion}
        onToggle={() => setMenuOpen((o) => !o)}
        onNavigate={handleNavigate}
        onContact={handleContact}
      />

      <main>
        <Hero introDone={introDone} reducedMotion={reducedMotion} />
        <AboutShowcase reducedMotion={reducedMotion} />
        <ServicesExperience
          hasPointer={hasPointer}
          reducedMotion={reducedMotion}
          onExplore={handleContact}
        />
        <LuxuryBanner reducedMotion={reducedMotion} />
        <Contact hasPointer={hasPointer} reducedMotion={reducedMotion} />
      </main>

      <SiteFooter onNavigate={handleNavigate} reducedMotion={reducedMotion} />

      <TransitionOverlay ref={overlayRef} reducedMotion={reducedMotion} />

      {hasPointer && !reducedMotion && <CustomCursor />}
    </div>
  );
}
