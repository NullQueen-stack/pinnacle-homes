# Pinnacle Homes

Cinematic single-page site for a Dubai luxury real-estate developer. React 18 + Vite + GSAP.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Structure

```
src/
  App.jsx                    scroll page, opening film, navigation wiring
  data/site.js               ALL copy, media paths and figures live here
  lib/scroll.js              section scrolling + scroll lock
  hooks/
    useReducedMotion.js      live prefers-reduced-motion
    useInView.js             one observer per reveal block
    usePointerCapability.js  gates cursor / magnetic / hover-flip
  components/
    NavigationMenu.jsx       header rail + full-screen menu overlay
    Hero.jsx                 sticky video plate
    AboutShowcase.jsx        masked image reveal, parallax, count-up
    ServicesExperience.jsx   drifting rail
    ServiceCard.jsx          3D flip card
    ProjectsIndex.jsx        hairline index + cursor-following preview
    Contact.jsx              validated form
    SiteFooter.jsx
    TransitionOverlay.jsx    opening film + page-transition curtain
    VideoBackground.jsx      poster-first, viewport-gated video
    CustomCursor.jsx / MagneticButton.jsx / MaskedHeading.jsx / ScrollReveal.jsx
```

## Editing content

Everything a marketer would change is in `src/data/site.js` — headlines, service
copy, highlights, project schedule, contact details. Items marked `PLACEHOLDER`
(the About statistics, the project list, email and phone) need real values before
launch. Adding a sixth service is a new object in `SERVICES.items`; no JSX changes.

## How the scroll works

The hero is `position: sticky` inside a 178svh stage, so the About section
genuinely scrolls up over it while GSAP scrubs the video's scale, corner radius
and brightness. No JS pinning is involved, which is why it survives resize and
mobile address-bar changes.

Above 1100px the services rail translates horizontally on scroll scrub. Below
that it becomes a grid and the transform is dropped entirely.

## Motion and accessibility

`prefers-reduced-motion` is honoured in three layers: `data-motion="reduced"` on
the app root disables the sticky recede, 3D flips, parallax and Ken Burns;
`VideoBackground` serves poster stills instead of video; and GSAP timelines
collapse to fades. Flip cards stay operable — reduced-motion and touch users
click or tap, keyboard users press Enter or Space, and state is exposed via
`aria-expanded`.

## Video strategy

Videos are muted, looped, `playsInline`, and attach their source only within
600px of the viewport, then pause whenever they scroll out. The hero ships a
1280px variant for narrow screens. `navigator.connection.saveData` falls back to
posters. Source media was re-encoded for the web: the hero went from 27 MB to
3.5 MB.

## The contact form

There is no backend, so rather than fake a success state the form composes the
enquiry into the visitor's mail client. Pass an `onSubmit` prop to `<Contact />`
to POST to a real endpoint and that fallback disappears.
