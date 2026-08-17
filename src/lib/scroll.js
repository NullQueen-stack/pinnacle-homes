/**
 * Scroll helpers shared by the header CTA, the menu overlay and the footer.
 * Everything scrolls the document itself — no scroll-jacking library — so
 * native inertia, keyboard paging and mobile address-bar behaviour all survive.
 */

export const SECTIONS = ['hero', 'about', 'services', 'contact'];

/** Scrolls a section into view. `instant` is used while a curtain covers the screen. */
export function scrollToSection(id, { instant = false } = {}) {
  const el = document.getElementById(id);
  if (!el) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = id === 'hero' ? 0 : el.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top,
    behavior: instant || prefersReduced ? 'auto' : 'smooth',
  });
}

/** Locks/unlocks document scrolling without the layout shifting sideways. */
export function setScrollLock(locked) {
  const { body } = document;
  if (locked) {
    const gap = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (gap > 0) body.style.paddingRight = `${gap}px`;
  } else {
    body.style.overflow = '';
    body.style.paddingRight = '';
  }
}
