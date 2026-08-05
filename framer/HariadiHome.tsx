/**
 * Hariadi Portfolio — Cursor Match (Framer-ready)
 *
 * WAJIB DI FRAMER (kalau skip, Phone/Tablet pasti terpotong):
 * 1. Paste code ini → Save
 * 2. Di Layers, klik HariadiHome pada Desktop / Tablet / Phone
 * 3. Panel kanan → Width = Fill (bukan Fixed 1200)
 *    Height = Fit Content
 * 4. Breakpoint frame Phone/Tablet → Align = Stretch (bukan Center)
 *
 * Responsive pakai CSS @container (ikut lebar component),
 * bukan @media viewport.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 800
 */

import { addPropertyControls, ControlType } from "framer"
import { useEffect, useRef, useState, startTransition } from "react"

type Img = { src: string; srcSet?: string; alt?: string } | string

function imgSrc(value: Img | undefined, fallback: string) {
    if (!value) return fallback
    if (typeof value === "string") return value
    return value.src || fallback
}

function imgSrcSet(value: Img | undefined) {
    if (!value || typeof value === "string") return undefined
    return value.srcSet
}

const DEFAULT_PROFILE =
    "https://framerusercontent.com/images/QW9nNrt7HkuAzDsrOs7jf8jNHy4.jpg?scale-down-to=1024&width=3648&height=4181"

const DEFAULT_FEATURED = [
    {
        title: "Crypto finance card",
        image: "https://framerusercontent.com/images/jVMH6kRshgYyT4DsQCefLqWS7mY.png?scale-down-to=1024&width=2048&height=1537",
    },
    {
        title: "Future of digital transactions",
        image: "https://framerusercontent.com/images/M5MHXlQWziyqcs69rKVbQBfRuxI.png?scale-down-to=1024&width=2048&height=1536",
    },
    {
        title: "All-in-one crypto finance",
        image: "https://framerusercontent.com/images/QLbc68tNxkfBkhpeQtX3UF3WYw.png?scale-down-to=1024&lossless=1&width=2048&height=1536",
    },
    {
        title: "Product visual system",
        image: "https://framerusercontent.com/images/W89fRT19Qmk394sGMgbt3VaVZ4.png?scale-down-to=1024&width=1297&height=1024",
    },
]

const DEFAULT_PROJECTS = [
    {
        title: "Maison luxury design",
        badge: "New design",
        description:
            "Curating timeless luxury from the world's most prestigious brands. A destination for authentic luxury and refined living.",
        image: "https://framerusercontent.com/images/kfsycCDWEgxYkn2U4lqXlLh1L8.png?scale-down-to=2048&lossless=1&width=9585&height=8181",
        tags: "Luxury, Web, Brand",
    },
    {
        title: "Copytide",
        badge: "",
        description:
            "Helping digital agencies deliver powerful, conversion-focused copy that strengthens brands and drives measurable results.",
        image: "https://framerusercontent.com/images/bN1gK2BpAE4cJhyL2o0yl1ifK8.webp?scale-down-to=2048&width=5159&height=3150",
        tags: "Landing page, Agency, Conversion",
    },
    {
        title: "Time tree app",
        badge: "",
        description:
            "A smart scheduling platform that helps you organize events, collaborate with teams, and stay ahead of every commitment.",
        image: "https://framerusercontent.com/images/tabhPx9IEQr4rTqUIQpzRq8k.png?scale-down-to=2048&width=2400&height=1800",
        tags: "Mobile, Productivity, SaaS",
    },
    {
        title: "Podtasker",
        badge: "",
        description:
            "An intuitive podcast editing app designed to help creators record, edit, and publish high-quality audio with ease.",
        image: "https://framerusercontent.com/images/nU7IqJPrLmJFelczMeTHIXVis.png?scale-down-to=1024&width=2048&height=1536",
        tags: "Landing page, Creator tools",
    },
    {
        title: "Finance & invest",
        badge: "",
        description:
            "Manage your finances and grow your investments with powerful tools designed for smarter financial decisions.",
        image: "https://framerusercontent.com/images/CC27JULnt13ZveUG4BjfTZKWKdw.png?scale-down-to=1024&width=2800&height=2100",
        tags: "Fintech, Landing page",
    },
]

const css = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Syne:wght@500;600;700;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

.hk-shell {
  width: 100% !important;
  max-width: 100% !important;
  min-width: 0 !important;
  display: block;
  box-sizing: border-box;
  container-type: inline-size;
  container-name: hk;
}

.hk-root {
  --bg: #eef1f5;
  --ink: #0e1116;
  --ink-soft: #4a5563;
  --ink-faint: #8b95a5;
  --line: rgba(14, 17, 22, 0.1);
  --accent: #e84e1b;
  --forest: #1f4d3a;
  --white: #ffffff;
  --radius-sm: 10px;
  --radius-md: 18px;
  --radius-lg: 28px;
  --max: 1200px;
  --nav-h: 72px;
  --pad: 1.25rem;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --font-display: "Syne", sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-body: "IBM Plex Sans", system-ui, sans-serif;
  position: relative;
  display: block;
  width: 100% !important;
  max-width: 100% !important;
  min-width: 0 !important;
  box-sizing: border-box;
  font-family: var(--font-body);
  background: var(--bg);
  color: var(--ink);
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
}

.hk-root *, .hk-root *::before, .hk-root *::after { box-sizing: border-box; }
.hk-root a { color: inherit; text-decoration: none; }
.hk-root button { font: inherit; border: none; background: none; cursor: pointer; color: inherit; }
.hk-root img { display: block; max-width: 100%; }
.hk-root p, .hk-root h1, .hk-root h2, .hk-root h3 { margin: 0; }

.hk-root::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(ellipse 80% 55% at 12% -10%, rgba(232, 78, 27, 0.14), transparent 55%),
    radial-gradient(ellipse 60% 45% at 92% 8%, rgba(31, 77, 58, 0.12), transparent 50%),
    radial-gradient(ellipse 50% 40% at 70% 100%, rgba(215, 222, 232, 0.9), transparent 60%);
}

.hk-page { position: relative; z-index: 1; width: 100%; }
.hk-container {
  width: min(100% - (var(--pad) * 2), var(--max));
  margin-inline: auto;
}

.hk-nav {
  position: sticky; top: 0; z-index: 50; height: var(--nav-h);
  background: rgba(238, 241, 245, 0.9); backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--line);
}
.hk-nav__inner { height: 100%; display: flex; align-items: center; gap: 1rem; }
.hk-nav__brand { display: inline-flex; align-items: center; gap: 0.7rem; min-width: 0; }
.hk-nav__avatar {
  width: 40px; height: 40px; border-radius: 50%; object-fit: cover; flex-shrink: 0;
  border: 2px solid var(--white); box-shadow: 0 0 0 1px var(--line);
}
.hk-nav__brand span { display: flex; flex-direction: column; line-height: 1.15; min-width: 0; }
.hk-nav__brand strong {
  font-family: var(--font-display); font-size: 0.95rem; letter-spacing: -0.02em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.hk-nav__brand small { color: var(--ink-faint); font-size: 0.72rem; }
.hk-nav__links { margin-left: auto; display: flex; gap: 1.4rem; flex-wrap: wrap; }
.hk-nav__links a { font-size: 0.9rem; font-weight: 500; color: var(--ink-soft); }
.hk-nav__status {
  display: inline-flex; align-items: center; gap: 0.4rem; height: 40px;
  padding: 0 0.9rem; border-radius: 999px; background: var(--ink); color: var(--bg);
  font-size: 0.8rem; font-weight: 500; white-space: nowrap; flex-shrink: 0;
}
.hk-nav__status i {
  width: 7px; height: 7px; border-radius: 50%; background: #3dd68c;
  box-shadow: 0 0 0 4px rgba(61, 214, 140, 0.2);
}
.hk-nav__burger {
  display: none; width: 40px; height: 40px; place-items: center; gap: 6px;
  flex-direction: column; margin-left: auto; flex-shrink: 0;
}
.hk-nav__burger span { display: block; width: 18px; height: 1.5px; background: var(--ink); }
.hk-nav__burger.is-open span:first-child { transform: translateY(3.75px) rotate(45deg); }
.hk-nav__burger.is-open span:last-child { transform: translateY(-3.75px) rotate(-45deg); }
.hk-nav__burger span { transition: transform .25s var(--ease); }

.hk-mobile {
  display: none; flex-direction: column; gap: 1rem;
  padding: 1rem var(--pad) 1.4rem; background: var(--bg); border-bottom: 1px solid var(--line);
}
.hk-mobile a { font-family: var(--font-display); font-size: 1.45rem; font-weight: 700; letter-spacing: -0.03em; }

.hk-eyebrow {
  font-size: 0.75rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--accent); margin-bottom: 0.9rem;
}
.hk-eyebrow--light { color: rgba(255,255,255,.65); }
.hk-section-head { margin-bottom: 2rem; max-width: 38rem; }
.hk-section-head h2, .hk-about h2, .hk-contact__panel h2, .hk-hero__title {
  font-family: var(--font-display); font-weight: 700; letter-spacing: -0.045em; line-height: 1.05;
}
.hk-section-head h2, .hk-about h2 { font-size: clamp(1.9rem, 4vw, 3.2rem); }
.hk-section-head em, .hk-about em, .hk-contact__panel em, .hk-hero__serif {
  font-family: var(--font-serif); font-style: italic; font-weight: 400; letter-spacing: -0.02em;
}

.hk-btn {
  display: inline-flex; align-items: center; justify-content: center; min-height: 48px;
  padding: 0 1.15rem; border-radius: 999px; font-weight: 500; font-size: 0.92rem;
  transition: transform .25s var(--ease), background .2s ease, border-color .2s ease;
}
.hk-btn:hover { transform: translateY(-2px); }
.hk-btn--primary { background: var(--accent); color: #fff; }
.hk-btn--ghost { border: 1px solid var(--line); background: rgba(255,255,255,.45); }
.hk-btn--light { background: #fff; color: var(--ink); }
.hk-btn--outline { border: 1px solid rgba(255,255,255,.28); color: #fff; }

.hk-hero { padding: 2.75rem 0 0; }
.hk-hero__grid {
  display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 2rem; align-items: center;
  padding-bottom: 2.5rem;
}
.hk-hero__title { font-size: clamp(2.8rem, 7vw, 5.8rem); margin-bottom: 1rem; word-break: break-word; }
.hk-hero__lede { font-size: clamp(1rem, 1.5vw, 1.15rem); color: var(--ink-soft); max-width: 34rem; margin-bottom: 1.5rem; }
.hk-hero__actions { display: flex; flex-wrap: wrap; gap: .7rem; }

.hk-portrait {
  position: relative; border-radius: calc(var(--radius-lg) + 4px); overflow: hidden;
  aspect-ratio: 4 / 5; background: #d9dde5; box-shadow: 0 30px 60px rgba(14,17,22,.14);
  width: 100%; max-width: 520px; margin-inline: auto;
}
.hk-portrait img { width: 100%; height: 100%; object-fit: cover; object-position: center top; }
.hk-chip {
  position: absolute; z-index: 2; padding: .5rem .75rem; border-radius: 999px;
  background: rgba(247,248,251,.94); border: 1px solid var(--line); font-size: .75rem; font-weight: 600;
  box-shadow: 0 10px 24px rgba(14,17,22,.08);
}
.hk-chip--a { top: .85rem; left: .85rem; }
.hk-chip--b { bottom: 1rem; right: .85rem; }

.hk-marquee { border-block: 1px solid var(--line); background: rgba(255,255,255,.35); overflow: hidden; padding: .9rem 0; }
.hk-marquee__track {
  display: flex; gap: 1.25rem; width: max-content; animation: hk-marquee 28s linear infinite;
  font-family: var(--font-display); font-weight: 600; font-size: .9rem; letter-spacing: -0.02em; color: var(--ink-soft);
}
.hk-marquee__track em { font-style: normal; color: var(--accent); margin-left: 1.25rem; }
@keyframes hk-marquee { to { transform: translateX(-50%); } }

.hk-featured { padding: 4.5rem 0 1.5rem; }
.hk-featured__rail { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .85rem; }
.hk-featured__card {
  border-radius: var(--radius-md); overflow: hidden; background: var(--white);
  border: 1px solid var(--line); min-width: 0;
}
.hk-featured__card img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.hk-featured__card p {
  padding: .8rem .9rem 1rem; font-size: .85rem; font-weight: 500; color: var(--ink-soft);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

.hk-selected { padding: 3.5rem 0 4rem; }
.hk-selected__list { display: flex; flex-direction: column; gap: 1.25rem; }
.hk-case {
  display: grid; grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); gap: 1.15rem; align-items: center;
  padding: 1rem; border-radius: var(--radius-lg); background: rgba(255,255,255,.55); border: 1px solid var(--line);
}
.hk-case--flip .hk-case__text { order: 2; }
.hk-case--flip .hk-case__media { order: 1; }
.hk-case__meta {
  display: flex; align-items: center; gap: .6rem; margin-bottom: .85rem; font-size: .72rem;
  font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-faint);
}
.hk-case__meta em {
  font-style: normal; color: var(--forest); background: rgba(31,77,58,.1);
  padding: .25rem .5rem; border-radius: 999px; letter-spacing: .04em;
}
.hk-case__text h3 {
  font-family: var(--font-display); font-size: clamp(1.4rem, 2.5vw, 2.2rem);
  letter-spacing: -0.035em; margin-bottom: .7rem;
}
.hk-case__text p { color: var(--ink-soft); margin-bottom: 1rem; font-size: .95rem; }
.hk-case__text ul { list-style: none; display: flex; flex-wrap: wrap; gap: .4rem; padding: 0; margin: 0; }
.hk-case__text li {
  padding: .3rem .65rem; border-radius: 999px; border: 1px solid var(--line);
  background: var(--white); font-size: .74rem; font-weight: 500;
}
.hk-case__media {
  border-radius: var(--radius-md); overflow: hidden; background: #dfe4ec;
  min-height: 220px; aspect-ratio: 4 / 3;
}
.hk-case__media img { width: 100%; height: 100%; object-fit: cover; }

.hk-about { padding: 1.5rem 0 4rem; }
.hk-about__grid { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); gap: 1.75rem; }
.hk-about p { color: var(--ink-soft); margin-top: .9rem; max-width: 36rem; }
.hk-about__tools { display: flex; flex-direction: column; gap: .65rem; }
.hk-tool {
  display: flex; justify-content: space-between; gap: .8rem; padding: 1rem 1.05rem;
  border-radius: var(--radius-sm); background: rgba(255,255,255,.7); border: 1px solid var(--line);
}
.hk-tool strong { font-family: var(--font-display); letter-spacing: -0.02em; }
.hk-tool span { color: var(--ink-faint); font-size: .88rem; }

.hk-contact { padding: 0 0 3.5rem; }
.hk-contact__panel {
  border-radius: calc(var(--radius-lg) + 2px); padding: clamp(1.75rem, 5vw, 4rem);
  background:
    radial-gradient(ellipse 70% 80% at 100% 0%, rgba(232, 78, 27, 0.35), transparent 50%),
    linear-gradient(145deg, #171b24, #0e1116);
  color: #f2f4f7;
}
.hk-contact__panel h2 { font-size: clamp(1.7rem, 4.5vw, 3.2rem); max-width: 18ch; margin-bottom: .85rem; }
.hk-contact__panel > p { color: rgba(242,244,247,.7); max-width: 34rem; margin-bottom: 1.5rem; }
.hk-contact__actions { display: flex; flex-wrap: wrap; gap: .65rem; }

.hk-footer { padding: 0 0 1.75rem; }
.hk-footer__inner {
  display: flex; justify-content: space-between; gap: .8rem; flex-wrap: wrap; padding-top: 1.1rem;
  border-top: 1px solid var(--line); color: var(--ink-faint); font-size: .85rem;
}

/* ===== Container queries: ikut lebar component di Framer ===== */
@container hk (max-width: 979px) {
  .hk-root { --pad: 1.1rem; }
  .hk-hero__grid,
  .hk-about__grid,
  .hk-case,
  .hk-case--flip { grid-template-columns: 1fr; }
  .hk-case--flip .hk-case__text,
  .hk-case--flip .hk-case__media { order: initial; }
  .hk-featured__rail { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .hk-nav__links { gap: 1rem; }
}

@container hk (max-width: 719px) {
  .hk-root { --pad: 1rem; --nav-h: 64px; }
  .hk-nav__links,
  .hk-nav__status,
  .hk-nav__brand small { display: none !important; }
  .hk-nav__burger { display: flex !important; }
  .hk-mobile.is-open { display: flex !important; }
  .hk-hero { padding-top: 1.5rem; }
  .hk-hero__grid,
  .hk-about__grid,
  .hk-case,
  .hk-case--flip { grid-template-columns: 1fr; }
  .hk-case--flip .hk-case__text,
  .hk-case--flip .hk-case__media { order: initial; }
  .hk-hero__title { font-size: clamp(2.4rem, 12cqw, 3.2rem); }
  .hk-hero__actions { width: 100%; }
  .hk-hero__actions .hk-btn { flex: 1 1 calc(50% - .4rem); }
  .hk-section-head h2,
  .hk-about h2 { font-size: clamp(1.7rem, 7cqw, 2.2rem); }
  .hk-featured { padding-top: 3rem; }
  .hk-featured__rail {
    display: flex; gap: .75rem; overflow-x: auto; scroll-snap-type: x mandatory;
    padding-bottom: .6rem; -webkit-overflow-scrolling: touch;
  }
  .hk-featured__card {
    flex: 0 0 min(260px, 78%); scroll-snap-align: start;
  }
  .hk-selected { padding: 2.5rem 0 3rem; }
  .hk-case { padding: .85rem; }
  .hk-case__media { min-height: 180px; }
  .hk-chip--b { display: none; }
  .hk-contact__panel { padding: 1.5rem 1.15rem; border-radius: 20px; }
  .hk-contact__actions .hk-btn { width: 100%; }
  .hk-tool { flex-direction: column; align-items: flex-start; gap: .25rem; }
}

/* Fallback class-based (ResizeObserver) */
.hk-root.is-tablet { --pad: 1.1rem; }
.hk-root.is-tablet .hk-hero__grid,
.hk-root.is-tablet .hk-about__grid,
.hk-root.is-tablet .hk-case,
.hk-root.is-tablet .hk-case--flip { grid-template-columns: 1fr; }
.hk-root.is-tablet .hk-case--flip .hk-case__text,
.hk-root.is-tablet .hk-case--flip .hk-case__media { order: initial; }
.hk-root.is-tablet .hk-featured__rail { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hk-root.is-tablet .hk-nav__links { gap: 1rem; }

.hk-root.is-mobile { --pad: 1rem; --nav-h: 64px; }
.hk-root.is-mobile .hk-nav__links,
.hk-root.is-mobile .hk-nav__status,
.hk-root.is-mobile .hk-nav__brand small { display: none; }
.hk-root.is-mobile .hk-nav__burger { display: flex; }
.hk-root.is-mobile .hk-mobile.is-open { display: flex; }
.hk-root.is-mobile .hk-hero { padding-top: 1.5rem; }
.hk-root.is-mobile .hk-hero__grid,
.hk-root.is-mobile .hk-about__grid,
.hk-root.is-mobile .hk-case,
.hk-root.is-mobile .hk-case--flip { grid-template-columns: 1fr; }
.hk-root.is-mobile .hk-case--flip .hk-case__text,
.hk-root.is-mobile .hk-case--flip .hk-case__media { order: initial; }
.hk-root.is-mobile .hk-hero__title { font-size: clamp(2.4rem, 12vw, 3.2rem); }
.hk-root.is-mobile .hk-hero__actions { width: 100%; }
.hk-root.is-mobile .hk-hero__actions .hk-btn { flex: 1 1 calc(50% - .4rem); }
.hk-root.is-mobile .hk-section-head h2,
.hk-root.is-mobile .hk-about h2 { font-size: clamp(1.7rem, 7vw, 2.2rem); }
.hk-root.is-mobile .hk-featured { padding-top: 3rem; }
.hk-root.is-mobile .hk-featured__rail {
  display: flex; gap: .75rem; overflow-x: auto; scroll-snap-type: x mandatory;
  padding-bottom: .6rem; -webkit-overflow-scrolling: touch;
}
.hk-root.is-mobile .hk-featured__card {
  flex: 0 0 min(260px, 78%); scroll-snap-align: start;
}
.hk-root.is-mobile .hk-selected { padding: 2.5rem 0 3rem; }
.hk-root.is-mobile .hk-case { padding: .85rem; }
.hk-root.is-mobile .hk-case__media { min-height: 180px; }
.hk-root.is-mobile .hk-chip--b { display: none; }
.hk-root.is-mobile .hk-contact__panel { padding: 1.5rem 1.15rem; border-radius: 20px; }
.hk-root.is-mobile .hk-contact__actions .hk-btn { width: 100%; }
.hk-root.is-mobile .hk-tool { flex-direction: column; align-items: flex-start; gap: .25rem; }
`

const skills = [
    "Website design",
    "Mobile apps",
    "SaaS UI",
    "Design systems",
    "AI product visuals",
    "Framer builds",
]

/**
 * @param {any} props
 */
export default function HariadiHome(props) {
    const {
        width = 1200,
        style,
        profileImage,
        name = "Hariadi Karisman",
        role = "UI UX · Figma · Framer",
        eyebrow = "UI / UX Designer · Indonesia",
        firstName = "Hariadi",
        lastName = "Karisman",
        lede = "I design websites, mobile apps, and SaaS products with clear systems — plus AI-generated product visuals that feel premium and ship-ready.",
        primaryCta = "View portfolio",
        secondaryCta = "See my resume",
        statusText = "Available for work",
        aboutTitle = "Systems, interfaces, and",
        aboutTitleAccent = "AI product craft",
        aboutBody1 = "With 4+ years designing websites, mobile apps, and SaaS platforms, I work end-to-end in Figma and Framer — from wireframes and design systems to polished, conversion-ready pages.",
        aboutBody2 = "I also specialize in AI-generated product visuals that elevate portfolios, landing pages, and brand storytelling.",
        contactTitle = "Generate AI photo products specialist.",
        contactTitleAccent = "Next project?",
        contactBody = "Open for website and product collaborations — UI/UX, Framer builds, and premium product visuals.",
        email = "projectanimasi16@gmail.com",
        linkedin = "https://linkedin.com/in/hariadikarisman",
        featured = DEFAULT_FEATURED,
        projects = DEFAULT_PROJECTS,
    } = props

    const rootRef = useRef(null)
    const [menuOpen, setMenuOpen] = useState(false)
    const [frameWidth, setFrameWidth] = useState(Number(width) || 1200)

    useEffect(() => {
        const id = "hk-fonts"
        if (!document.getElementById(id)) {
            const link = document.createElement("link")
            link.id = id
            link.rel = "stylesheet"
            link.href =
                "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Syne:wght@500;600;700;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
            document.head.appendChild(link)
        }
    }, [])

    useEffect(() => {
        const el = rootRef.current
        if (!el) {
            setFrameWidth(Number(width) || 1200)
            return
        }

        const measure = () => {
            const selfW = el.getBoundingClientRect().width
            const parentW = el.parentElement?.getBoundingClientRect().width
            const propW = Number(width) || 0
            // Ambil lebar terkecil yang valid — ini yang "terlihat" di breakpoint Framer
            const candidates = [selfW, parentW, propW].filter((n) => n && n > 0)
            const next = candidates.length ? Math.min(...candidates) : 1200
            startTransition(() => setFrameWidth(next))
        }

        measure()

        if (typeof ResizeObserver === "undefined") return

        const ro = new ResizeObserver(measure)
        ro.observe(el)
        if (el.parentElement) ro.observe(el.parentElement)
        return () => ro.disconnect()
    }, [width])

    const isMobile = frameWidth > 0 && frameWidth < 720
    const isTablet = frameWidth >= 720 && frameWidth < 980
    const modeClass = isMobile ? "is-mobile" : isTablet ? "is-tablet" : "is-desktop"

    const profile = imgSrc(profileImage, DEFAULT_PROFILE)
    const profileSet = imgSrcSet(profileImage)

    const featuredItems = (featured?.length ? featured : DEFAULT_FEATURED).map((item, i) => ({
        title: item.title || DEFAULT_FEATURED[i]?.title || `Project ${i + 1}`,
        image: imgSrc(item.image, DEFAULT_FEATURED[i]?.image || DEFAULT_PROFILE),
        imageSet: imgSrcSet(item.image),
    }))

    const projectItems = (projects?.length ? projects : DEFAULT_PROJECTS).map((item, i) => ({
        id: String(i + 1).padStart(2, "0"),
        title: item.title || DEFAULT_PROJECTS[i]?.title || `Project ${i + 1}`,
        badge: item.badge || "",
        description: item.description || DEFAULT_PROJECTS[i]?.description || "",
        image: imgSrc(item.image, DEFAULT_PROJECTS[i]?.image || DEFAULT_PROFILE),
        imageSet: imgSrcSet(item.image),
        tags: String(item.tags || DEFAULT_PROJECTS[i]?.tags || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
    }))

    return (
        <div
            ref={rootRef}
            className="hk-shell"
            style={{
                width: "100%",
                maxWidth: "100%",
                minWidth: 0,
                display: "block",
                ...style,
            }}
        >
            <div className={`hk-root ${modeClass}`}>
            <style>{css}</style>
            <div className="hk-page">
                <header className="hk-nav">
                    <div className="hk-container hk-nav__inner">
                        <a className="hk-nav__brand" href="#top">
                            <img
                                src={profile}
                                srcSet={profileSet}
                                alt=""
                                className="hk-nav__avatar"
                            />
                            <span>
                                <strong>{name}</strong>
                                <small>{role}</small>
                            </span>
                        </a>
                        <nav className="hk-nav__links" aria-label="Primary">
                            <a href="#work">Work</a>
                            <a href="#selected">Selected</a>
                            <a href="#about">About</a>
                            <a href="#contact">Contact</a>
                        </nav>
                        <a className="hk-nav__status" href="#contact">
                            <i /> {statusText}
                        </a>
                        <button
                            className={`hk-nav__burger ${menuOpen ? "is-open" : ""}`}
                            aria-label="Menu"
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen((v) => !v)}
                        >
                            <span />
                            <span />
                        </button>
                    </div>
                </header>

                <div className={`hk-mobile ${menuOpen ? "is-open" : ""}`}>
                    <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
                    <a href="#selected" onClick={() => setMenuOpen(false)}>Selected</a>
                    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                </div>

                <main id="top">
                    <section className="hk-hero">
                        <div className="hk-container hk-hero__grid">
                            <div>
                                <p className="hk-eyebrow">{eyebrow}</p>
                                <h1 className="hk-hero__title">
                                    {firstName}
                                    <span className="hk-hero__serif"> {lastName}</span>
                                </h1>
                                <p className="hk-hero__lede">{lede}</p>
                                <div className="hk-hero__actions">
                                    <a className="hk-btn hk-btn--primary" href="#work">
                                        {primaryCta}
                                    </a>
                                    <a className="hk-btn hk-btn--ghost" href="#about">
                                        {secondaryCta}
                                    </a>
                                </div>
                            </div>
                            <aside>
                                <div className="hk-portrait">
                                    <img
                                        src={profile}
                                        srcSet={profileSet}
                                        alt={name}
                                    />
                                    <div className="hk-chip hk-chip--a">4+ years</div>
                                    <div className="hk-chip hk-chip--b">Figma + Framer</div>
                                </div>
                            </aside>
                        </div>
                        <div className="hk-marquee" aria-hidden>
                            <div className="hk-marquee__track">
                                {[...skills, ...skills].map((item, i) => (
                                    <span key={`${item}-${i}`}>
                                        {item}
                                        <em>/</em>
                                    </span>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="hk-featured" id="work">
                        <div className="hk-container">
                            <div className="hk-section-head">
                                <p className="hk-eyebrow">Featured visuals</p>
                                <h2>
                                    Recent websites
                                    <em> I’ve worked on</em>
                                </h2>
                            </div>
                            <div className="hk-featured__rail">
                                {featuredItems.map((item) => (
                                    <article key={item.title} className="hk-featured__card">
                                        <img
                                            src={item.image}
                                            srcSet={item.imageSet}
                                            alt={item.title}
                                            loading="lazy"
                                        />
                                        <p>{item.title}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="hk-selected" id="selected">
                        <div className="hk-container">
                            <div className="hk-section-head">
                                <p className="hk-eyebrow">Selected work</p>
                                <h2>
                                    Case-ready projects with
                                    <em> room to breathe</em>
                                </h2>
                            </div>
                            <div className="hk-selected__list">
                                {projectItems.map((project, index) => (
                                    <article
                                        key={project.id}
                                        className={`hk-case ${index % 2 ? "hk-case--flip" : ""}`}
                                    >
                                        <div className="hk-case__text">
                                            <div className="hk-case__meta">
                                                <span>{project.id}</span>
                                                {project.badge ? <em>{project.badge}</em> : null}
                                            </div>
                                            <h3>{project.title}</h3>
                                            <p>{project.description}</p>
                                            <ul>
                                                {project.tags.map((tag) => (
                                                    <li key={tag}>{tag}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="hk-case__media">
                                            <img
                                                src={project.image}
                                                srcSet={project.imageSet}
                                                alt={project.title}
                                                loading="lazy"
                                            />
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="hk-about" id="about">
                        <div className="hk-container hk-about__grid">
                            <div>
                                <p className="hk-eyebrow">About</p>
                                <h2>
                                    {aboutTitle}{" "}
                                    <em>{aboutTitleAccent}</em>
                                </h2>
                                <p>{aboutBody1}</p>
                                <p>{aboutBody2}</p>
                            </div>
                            <div className="hk-about__tools">
                                <div className="hk-tool">
                                    <strong>Figma</strong>
                                    <span>Design tool</span>
                                </div>
                                <div className="hk-tool">
                                    <strong>Framer</strong>
                                    <span>Website builder</span>
                                </div>
                                <div className="hk-tool">
                                    <strong>Gemini</strong>
                                    <span>AI product visuals</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="hk-contact" id="contact">
                        <div className="hk-container">
                            <div className="hk-contact__panel">
                                <p className="hk-eyebrow hk-eyebrow--light">Let’s work together</p>
                                <h2>
                                    {contactTitle}{" "}
                                    <em>{contactTitleAccent}</em>
                                </h2>
                                <p>{contactBody}</p>
                                <div className="hk-contact__actions">
                                    <a className="hk-btn hk-btn--light" href={`mailto:${email}`}>
                                        {email}
                                    </a>
                                    <a
                                        className="hk-btn hk-btn--outline"
                                        href={linkedin}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        LinkedIn
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="hk-footer">
                    <div className="hk-container hk-footer__inner">
                        <p>© {new Date().getFullYear()} {name}</p>
                        <p>UI UX Designer · Figma · Framer</p>
                    </div>
                </footer>
            </div>
            </div>
        </div>
    )
}

HariadiHome.defaultProps = {
    width: 1200,
    name: "Hariadi Karisman",
    role: "UI UX · Figma · Framer",
    eyebrow: "UI / UX Designer · Indonesia",
    firstName: "Hariadi",
    lastName: "Karisman",
    lede: "I design websites, mobile apps, and SaaS products with clear systems — plus AI-generated product visuals that feel premium and ship-ready.",
    primaryCta: "View portfolio",
    secondaryCta: "See my resume",
    statusText: "Available for work",
    aboutTitle: "Systems, interfaces, and",
    aboutTitleAccent: "AI product craft",
    aboutBody1:
        "With 4+ years designing websites, mobile apps, and SaaS platforms, I work end-to-end in Figma and Framer — from wireframes and design systems to polished, conversion-ready pages.",
    aboutBody2:
        "I also specialize in AI-generated product visuals that elevate portfolios, landing pages, and brand storytelling.",
    contactTitle: "Generate AI photo products specialist.",
    contactTitleAccent: "Next project?",
    contactBody:
        "Open for website and product collaborations — UI/UX, Framer builds, and premium product visuals.",
    email: "projectanimasi16@gmail.com",
    linkedin: "https://linkedin.com/in/hariadikarisman",
    featured: DEFAULT_FEATURED,
    projects: DEFAULT_PROJECTS,
}

addPropertyControls(HariadiHome, {
    profileImage: {
        type: ControlType.ResponsiveImage,
        title: "Profile photo",
    },
    name: { type: ControlType.String, title: "Name" },
    role: { type: ControlType.String, title: "Role line" },
    eyebrow: { type: ControlType.String, title: "Eyebrow" },
    firstName: { type: ControlType.String, title: "First name" },
    lastName: { type: ControlType.String, title: "Last name" },
    lede: {
        type: ControlType.String,
        title: "Hero text",
        displayTextArea: true,
    },
    primaryCta: { type: ControlType.String, title: "Primary CTA" },
    secondaryCta: { type: ControlType.String, title: "Secondary CTA" },
    statusText: { type: ControlType.String, title: "Status pill" },
    aboutTitle: { type: ControlType.String, title: "About title" },
    aboutTitleAccent: { type: ControlType.String, title: "About accent" },
    aboutBody1: {
        type: ControlType.String,
        title: "About para 1",
        displayTextArea: true,
    },
    aboutBody2: {
        type: ControlType.String,
        title: "About para 2",
        displayTextArea: true,
    },
    contactTitle: { type: ControlType.String, title: "Contact title" },
    contactTitleAccent: { type: ControlType.String, title: "Contact accent" },
    contactBody: {
        type: ControlType.String,
        title: "Contact text",
        displayTextArea: true,
    },
    email: { type: ControlType.String, title: "Email" },
    linkedin: { type: ControlType.String, title: "LinkedIn URL" },
    featured: {
        type: ControlType.Array,
        title: "Featured",
        maxCount: 4,
        control: {
            type: ControlType.Object,
            controls: {
                title: { type: ControlType.String, title: "Title" },
                image: { type: ControlType.ResponsiveImage, title: "Image" },
            },
        },
    },
    projects: {
        type: ControlType.Array,
        title: "Projects",
        maxCount: 6,
        control: {
            type: ControlType.Object,
            controls: {
                title: { type: ControlType.String, title: "Title" },
                badge: { type: ControlType.String, title: "Badge" },
                description: {
                    type: ControlType.String,
                    title: "Description",
                    displayTextArea: true,
                },
                image: { type: ControlType.ResponsiveImage, title: "Image" },
                tags: {
                    type: ControlType.String,
                    title: "Tags (comma)",
                },
            },
        },
    },
})
