# 🌐 Portfolio 2026 — Pawan Tripathi

A premium, agency-grade personal portfolio built with **Next.js 14**, **TypeScript**, **Three.js / React Three Fiber**, **GSAP**, **Framer Motion**, and **Lenis** — featuring a WebGL ambient particle system, a custom Framer Motion cursor with context-aware states, Lenis smooth scroll synced to the GSAP ticker, a GSAP character-by-character headline animation, a procedural SVG pattern system for project cards, animated skill progress bars, a GSAP parallax wordmark footer, full SEO with `schema.org` JSON-LD, and a `robots.ts` + `sitemap.ts` generated via Next.js Metadata API. Built with a premium dark design system — carbon `#050505`, ember `#F37512`, bone `#F2F2EC` — using Fraunces serif, JetBrains Mono, and Inter as the type system.

---

## 📌 Overview

This portfolio is the 2026 edition of Pawan Tripathi's professional showcase — a complete rebuild from the ground up in Next.js 14 App Router. Unlike typical portfolio sites, this project treats every detail as a design decision: the cursor is context-aware, scroll momentum is physics-based, hero text animates character-by-character, every project card background is a procedurally generated SVG pattern, and the footer wordmark parallaxes on scroll.

The entire design language is built on a custom Tailwind token system — `carbon`, `graphite`, `ember`, `ember-light`, `bone`, `bone-dark` — with three typefaces loaded via `next/font/google`: Fraunces (display serif), Inter (body), and JetBrains Mono (monospace). A global SVG grain overlay via `body::before` and a global `cursor: none` rule hand off all cursor rendering to the custom `CursorProvider`.

---

## ✨ Features

### 🎭 Custom Cursor System
- **Context-Aware 4-State Cursor** — `CursorProvider` in `components/cursor/CursorProvider.tsx` tracks `mousemove` globally and classifies cursor state into 4 modes: `default` (small bone dot + ring), `hover` (ember dot + expanded ember ring on `<a>` and `<button>`), `text` (taller ring on `<h1>`, `<h2>`, `<h3>`), and `view` (larger ember ring + "VIEW" label on elements with `data-cursor="view"`).
- **Spring-Physics Animation** — Both the dot and ring animate with Framer Motion's `type: 'spring'` physics — dot at `stiffness: 500, damping: 28` (fast), ring at `stiffness: 300, damping: 30` (slightly lagged) — creating the classic cursor-trail feel.
- **Touch Device Detection** — `navigator.maxTouchPoints > 0` check on mount; the entire cursor system is bypassed on mobile/tablet devices and the native cursor is restored.
- **Global `cursor: none`** — Set in `globals.css` to hand all cursor rendering to `CursorProvider` on desktop.

### 🌊 Lenis Smooth Scroll + GSAP Sync
- **Lenis Physics-Based Scroll** — `ScrollProvider` in `components/scroll/ScrollProvider.tsx` initializes Lenis with `duration: 1.4` and a custom `easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t))` exponential ease — the same easing used by Studio Freight's production sites.
- **GSAP Ticker Sync** — `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add(time => lenis.raf(time * 1000))` connect Lenis's scroll position directly to GSAP's RAF loop, keeping ScrollTrigger animations perfectly in sync with Lenis momentum.
- **Lenis as Global** — `(window as any).__lenis = lenis` exposes the Lenis instance globally so Hero, Navigation, and Services can call `window.__lenis.scrollTo(element, { duration: 1.4 })` for smooth programmatic scrolling to anchor sections.
- **`prefers-reduced-motion` Respect** — Lenis is only initialized when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is false, respecting user accessibility preferences.

### 🎬 Page Loader
- **Animated Diamond + Progress Bar** — `PageLoader` renders a full-screen carbon overlay with a Framer Motion `rotate: 360` looping diamond (ember `border`, `clipPath: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)`) and an `ember → ember-light` gradient progress bar that fills based on a simulated progress state.
- **`AnimatePresence` Exit** — The loader fades out with `exit: { opacity: 0 }` via `AnimatePresence` after the progress reaches 100%, transitioning smoothly into the main page content.

### 🦸 Hero Section
- **GSAP Character-by-Character Animation** — The hero headline (`"Crafting Pixel-Perfect Experiences."`) is split into individual `<span class="char">` elements. On mount, `gsap.fromTo(chars, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.03, ease: 'power2.out' })` staggers each character in independently.
- **Autoplay Video Background** — `HeroVideo` in `components/hero/HeroVideo.tsx` renders a `<video autoPlay muted loop playsInline>` with `webm` and `mp4` sources. A gradient overlay (`from-ember/10 to-graphite`) renders on top as a fallback if the video fails to load.
- **WebGL Ambient Particle System** — `AmbientParticles` in `components/hero/AmbientParticles.tsx` uses `@react-three/fiber`'s `<Canvas>` with a `THREE.Points` geometry of 100 particles placed in a 10×10×10 unit space. Each particle's Y position is animated via `Math.sin(Date.now() * 0.0001 + i) * 0.001` per frame using `requestAnimationFrame`, giving a slow, organic floating motion. Particles are colored `#F37512` (ember) at 60% opacity.
- **Bouncing Scroll Indicator** — An animated scroll hint (mouse icon + bouncing dot) at the bottom of the hero uses `motion.div animate={{ y: [0, 8, 0] }}` with `repeat: Infinity` for a continuous bounce.
- **Stat Counters** — 3 stat figures (75+ Projects, 65+ Repositories, 25+ Technologies) displayed with Fraunces font in ember color, separated by a graphite border.

### 🧭 Navigation
- **Numbered Nav Items** — Each nav link (`01 Work`, `02 Services`, `03 About`, `04 Contact`) has a prefixed ember number identifier, matching the editorial design language.
- **Rotating Diamond Logo** — The navbar logo uses `motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity }}` with the ember diamond `clipPath` — a consistent visual motif throughout the site.
- **Scroll-Aware Glass Effect** — After 50px scroll, the navbar applies the `.glass` CSS class (`backdrop-filter: blur(10px)`, `background: rgba(255,255,255,0.05)`, `border: 1px solid rgba(255,255,255,0.1)`) via a `window.scrollY > 50` state check.
- **Lenis-Powered Nav Clicks** — All nav link clicks use `window.__lenis.scrollTo(element, { duration: 1.4 })` instead of native browser scroll, keeping Lenis momentum consistent for all navigation.
- **Mobile Hamburger Menu** — A 3-bar animated hamburger (`rotate-45 translate-y-2` on open) opens a full-screen `carbon/95 backdrop-blur-md` overlay. Mobile links animate in with staggered `{ opacity: 0, x: -20 } → { opacity: 1, x: 0 }` per item.

### 🗂️ Projects Section
- **Procedural SVG Background Patterns** — `ProceduralPattern` in `components/projects/ProceduralPattern.tsx` generates one of 4 SVG `<pattern>` types per card: `grid` (40px square grid lines), `lines` (20px vertical stripes), `circles` (40px repeating circle rings), and `mesh` (60px diagonal cross-hatch). Each pattern is rendered inline in the card background at 20% opacity.
- **Hover Corner Brackets** — Each project card reveals typographic corner brackets (`┌─`, `─┐`, `└─`, `─┘`) in ember color on hover via `AnimatePresence` + Framer Motion opacity transitions.
- **`data-cursor="view"` Trigger** — Project cards use `data-cursor="view"` to trigger the cursor's `view` state — showing the expanded ember ring with "VIEW" label when hovering over cards.
- **"Live project →" CTA Reveal** — A directional CTA label animates in from `opacity: 0, x: -10` to `opacity: 1, x: 0` on hover, confirming the card is clickable.
- **Ember Hover Overlay** — A 5% opacity ember background fades in on hover, subtly tinting the card to reinforce the interaction.

### 🛎️ Services Section
- **Mouse-Tracking Radial Spotlight** — `ServiceCard` in `components/services/ServiceCard.tsx` tracks `mousemove` relative to the card's `getBoundingClientRect()` and renders a `radial-gradient(circle, rgba(243,117,18,0.2) 0%, transparent 70%)` centered at the cursor position — creating an interactive ember glow that follows the mouse.
- **Metal Sheen Sweep** — On hover, a `skewX(-20deg)` white gradient sweeps across the card with `opacity: 0 → 0.1` — a metal-sheen effect used in high-end UI.
- **Capability Tags Reveal** — Capability tag chips are hidden by default and animate in with `opacity: 0, y: 10 → opacity: 1, y: 0` on card hover via Framer Motion.
- **5 Services + 1 CTA Card** — Frontend Development, UI/UX Design, Animation & Interactions, Responsive Web Design, Web Performance, plus a "Have something else in mind?" card that Lenis-scrolls to `#contact`.

### 👤 About Section
- **GSAP Animated Stat Counters** — `gsap.to(stats, { projects: 75, repositories: 65, technologies: 25, lighthouse: 95, duration: 2, ease: 'power2.out', onUpdate: ... })` fires when the stats grid enters the viewport via `IntersectionObserver`, animating all 4 counters simultaneously. Numbers display zero-padded with `String(n).padStart(2, '0')`.
- **Framer Motion Skill Progress Bars** — 8 skill proficiency bars (React.js 95%, Tailwind 92%, JavaScript 94%, TypeScript 88%, UI/UX 90%, Framer Motion 85%, GSAP 82%, Firebase 80%) animate from `width: 0` to `width: ${level}%` when in view, with a `shimmer` CSS keyframe animation on the fill.
- **Skill Category Tags** — 6 skill categories from `lib/data.ts` displayed as ember tag chips (40+ individual skills).
- **Monogram Card** — The left portrait column uses a typographic "PT" monogram (`P` in bone, `T` in italic ember) inside a glass card with corner brackets and metadata text.

### 📬 Contact Section
- **6-Field Project Brief Form** — Name, email, company, budget, message, and a project type selector with 5 clickable tag options (UI/UX Design, Front-end, GenAI Integration, Data Analysis, Other).
- **Animated Submit State** — On submit, `isSubmitting` shows a loading state; `isSubmitted` shows a success state. Form resets after 3 seconds automatically.

### 🦶 Footer
- **GSAP Infinite Marquee** — `gsap.to(marqueeContent, { x: -marqueeContent.clientWidth, duration: 20, repeat: -1, ease: 'none' })` drives a perfectly seamless infinite text marquee: "Open to collaborations · Let's build something incredible ·" repeated across 3 copies.
- **ScrollTrigger Parallax Wordmark** — The large `Pawan Tripathi` wordmark at the footer center uses `gsap.to(wordmarkRef.current, { scale: 1.2, scrollTrigger: { scrub: 1 } })` for a subtle parallax scale effect as the user scrolls through it. The ScrollTrigger plugin is loaded via a dynamic `import()` to avoid SSR issues.
- **Lenis Back to Top** — The "Back to top ↑" button calls `window.__lenis.scrollTo(0, { duration: 1.4 })` for smooth momentum scroll back to the top.

### 🔍 SEO & Metadata
- **Full Open Graph + Twitter Card** — `app/layout.tsx` exports a Next.js `Metadata` object with `title`, `description`, `keywords`, `authors`, `openGraph` (type, locale, url, siteName, images with `og.svg`), and `twitter` (summary_large_image) fields.
- **`schema.org` JSON-LD** — A `Person` schema is injected via `<script type="application/ld+json">` in the `<head>` with `name`, `url`, `image`, `jobTitle`, `worksFor` (Tripathi Dev Lab), `alumniOf` (MAHGU), and `sameAs` links to GitHub, LinkedIn, YouTube, and Instagram.
- **Next.js `robots.ts`** — Returns a `MetadataRoute.Robots` object allowing all user agents and pointing to the sitemap URL.
- **Next.js `sitemap.ts`** — Returns a `MetadataRoute.Sitemap` with the canonical URL, `lastModified: new Date()`, `changeFrequency: 'weekly'`, and `priority: 1`.
- **Next.js Image Optimization** — `next.config.js` configures `formats: ['image/avif', 'image/webp']` for automatic next-gen image format serving.
- **Security Headers** — `next.config.js`'s `headers()` function sets `X-DNS-Prefetch-Control`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin` on all routes.

### 🎨 Design System
- **Carbon/Ember/Bone Palette** — Custom Tailwind colors: `carbon: #050505`, `graphite: #1a1a1a`, `ember: #F37512`, `ember-light: #FBD5A5`, `bone: #F2F2EC`, `bone-dark: #E8E8E0`.
- **3-Font Type System** — `font-display: Fraunces` (expressive serif for headings), `font-body: Inter` (clean sans-serif for body), `font-mono: JetBrains Mono` (monospace for labels, numbers, tags) — all loaded via `next/font/google` with CSS variable injection.
- **`.glass` Component Class** — `globals.css` defines `.glass` as `background: rgba(255,255,255,0.05); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1)` — used on the navbar, project cards, service cards, and About portrait.
- **SVG Grain Texture** — `body::before` applies a fixed, full-screen `feTurbulence` SVG noise filter at 5% opacity with `mix-blend-mode: overlay` — adding film grain depth to the dark background.
- **Custom Ember Scrollbar** — `::-webkit-scrollbar-thumb` styled with `background: #f37512` matching the ember brand accent.
- **`::selection`** — Custom text selection styled as `background: #f37512; color: #050505` — ember highlight on carbon text.
- **Tailwind Custom Keyframes** — `pulse-subtle` (opacity fade), `shimmer` (background-position sweep for skill bar shimmer), `float` (translateY -20px/0 cycle) defined in `tailwind.config.ts`.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | App Router, SSR, Image optimization, Metadata API, `robots.ts`, `sitemap.ts` |
| React 18 | Client components, Suspense |
| TypeScript 5 | Full static typing throughout |
| Tailwind CSS 3 | Custom design token system — carbon, ember, bone palette |
| Three.js 0.169 | WebGL 3D engine for particle geometry |
| `@react-three/fiber` | React renderer for Three.js |
| `@react-three/drei` | Three.js helpers and abstractions |
| `@react-three/postprocessing` | WebGL post-processing effects |
| GSAP 3.12 + ScrollTrigger | Character stagger, stat counter, parallax wordmark, infinite marquee |
| Framer Motion 11 | Cursor, page loader, hero, nav, card hover, progress bars, mobile menu |
| Lenis 1.1 | Physics-based smooth scroll, GSAP ticker sync |
| Zustand 4 | Client-side state management |
| clsx | Conditional class name utility |
| `next/font/google` | Fraunces, Inter, JetBrains Mono — zero layout shift font loading |

---

## 📁 Project Structure

```
Portfolio_2026_01/
├── app/                                   # Next.js App Router
│   ├── globals.css                        # Global styles — grain overlay, glass, scrollbar,
│   │                                      #   selection, cursor:none, custom keyframes
│   ├── layout.tsx                         # Root layout — 3 fonts, full SEO Metadata export,
│   │                                      #   schema.org JSON-LD Person schema, Providers wrapper
│   ├── page.tsx                           # Home page — Navigation, Hero, Services, Projects,
│   │                                      #   About, Contact, Footer, vignette div
│   ├── providers.tsx                      # Client providers — ScrollProvider, CursorProvider,
│   │                                      #   PageLoader wrapper
│   ├── robots.ts                          # Next.js Metadata robots.txt generation
│   └── sitemap.ts                         # Next.js Metadata sitemap.xml generation
│
├── components/
│   ├── contact/
│   │   ├── ContactForm.tsx                # 6-field form — name, email, company, budget, message,
│   │   │                                  #   project type selector (5 types), submit state, reset
│   │   └── ContactInfo.tsx                # Contact details — email, phone, social links
│   ├── cursor/
│   │   └── CursorProvider.tsx             # Custom cursor — 4 states (default, hover, text, view),
│   │                                      #   spring physics dot + ring, touch device bypass
│   ├── hero/
│   │   ├── AmbientParticles.tsx           # React Three Fiber WebGL Canvas — 100 THREE.Points
│   │   │                                  #   particles, sin-wave Y animation per frame
│   │   └── HeroVideo.tsx                  # Autoplay muted looped <video> (webm + mp4),
│   │                                      #   ember/graphite fallback gradient
│   ├── loader/
│   │   └── PageLoader.tsx                 # Full-screen page loader — rotating ember diamond,
│   │                                      #   gradient progress bar, AnimatePresence exit fade
│   ├── navigation/
│   │   └── Navigation.tsx                 # Fixed nav — numbered links, rotating diamond logo,
│   │                                      #   scroll-aware glass bg, Lenis nav clicks,
│   │                                      #   animated hamburger + full-screen mobile menu
│   ├── projects/
│   │   ├── ProceduralPattern.tsx          # SVG pattern generator — grid, lines, circles, mesh
│   │   └── ProjectCard.tsx                # Project card — procedural pattern bg, corner brackets,
│   │                                      #   data-cursor="view", hover overlay, "Live project →"
│   ├── scroll/
│   │   └── ScrollProvider.tsx             # Lenis init — custom easing, GSAP ticker sync,
│   │                                      #   window.__lenis global, prefers-reduced-motion check
│   ├── sections/
│   │   ├── Hero.tsx                       # Hero — GSAP char stagger, HeroVideo, AmbientParticles,
│   │   │                                  #   Lenis scroll CTA buttons, stats, bounce indicator
│   │   ├── Services.tsx                   # 5 ServiceCards + CTA card, hover state management
│   │   ├── Projects.tsx                   # Project cards grid with ProceduralPattern bg patterns
│   │   ├── About.tsx                      # Monogram card, bio, skill category tags,
│   │   │                                  #   GSAP animated counters, shimmer skill progress bars
│   │   ├── Contact.tsx                    # ContactForm + ContactInfo two-column layout
│   │   └── Footer.tsx                     # GSAP infinite marquee, parallax ScrollTrigger wordmark,
│   │                                      #   Lenis back-to-top, bottom bar
│   └── services/
│       └── ServiceCard.tsx                # Service card — mouse-tracking radial spotlight,
│                                          #   capability tags reveal, metal sheen sweep
│
├── lib/
│   └── data.ts                            # All static data — personal, resume, phrases, socials,
│                                          #   stats, skillCategories, projects (5), experience,
│                                          #   education (3 levels), certifications
│
├── public/
│   ├── og.svg                             # Open Graph image for social link previews (1200×630)
│   └── .gitkeep                           # Placeholder for project images (not included in repo)
│
├── next.config.js                         # Next.js config — reactStrictMode, swcMinify,
│                                          #   avif/webp image formats, security headers
├── tailwind.config.ts                     # Custom tokens — carbon/ember/bone palette, Fraunces/
│                                          #   Inter/JetBrains font vars, display font sizes,
│                                          #   gutter spacing, shimmer/float/pulse keyframes
├── postcss.config.js                      # PostCSS — Tailwind + Autoprefixer
├── tsconfig.json                          # TypeScript config — Next.js paths alias (@/*)
├── vercel.json                            # Vercel deployment — Next.js framework, build commands,
│                                          #   NEXT_PUBLIC_SITE_URL env variable
├── .env.example                           # Optional env — Resend/Formspree for contact form,
│                                          #   Google Analytics ID
└── package.json                           # Dependencies and npm scripts
```

---

## 🚀 Getting Started

**Prerequisites:** Node.js 18+

**1. Clone the repository**
```bash
git clone https://github.com/tripathipawan/Portfolio_2026_01.git
cd Portfolio_2026_01
```

**2. Install dependencies**
```bash
npm install
```

**3. Set up environment variables (optional)**

Copy `.env.example` to `.env.local` for optional integrations:
```bash
cp .env.example .env.local
```

```env
# Optional — connect a real email service for contact form submissions
RESEND_API_KEY=your_resend_api_key
# or
FORMSPREE_ID=your_formspree_id

# Optional — Google Analytics
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

> Without these, the contact form simulates submission. Everything else works with no env vars required.

**4. Add hero video (optional)**

Place your hero video files in the `public/` folder:
```
public/hero-developer.webm
public/hero-developer.mp4
```

> Without these, the `HeroVideo` component falls back to the ember/graphite gradient overlay.

**5. Start the development server**
```bash
npm run dev
```

**6. Build for production**
```bash
npm run build
npm run start
```

---

## 🎮 Page Sections

| Section | ID | Signature Feature |
|---|---|---|
| **Page Loader** | — | Rotating ember diamond + gradient progress bar, `AnimatePresence` exit |
| **Navigation** | — | Numbered links, rotating logo, glass on scroll, Lenis nav, mobile overlay |
| **Hero** | `#hero` | GSAP char stagger, WebGL particles, autoplay video, bouncing scroll indicator |
| **Services** | `#services` | 5 cards + CTA card, mouse-tracking radial spotlight, capability reveal, metal sheen |
| **Projects** | `#projects` | Procedural SVG patterns, corner brackets, `data-cursor="view"`, hover CTA |
| **About** | `#about` | GSAP counter animation, shimmer skill bars, monogram card, 40+ skill tags |
| **Contact** | `#contact` | 6-field project brief form, project type selector, animated submit state |
| **Footer** | — | GSAP infinite marquee, ScrollTrigger parallax wordmark, Lenis back-to-top |

---

## 🧠 Architecture Highlights

| Concern | Implementation |
|---|---|
| Smooth Scroll | Lenis `duration: 1.4` + exponential easing; `gsap.ticker` sync; `window.__lenis` global for programmatic scrollTo |
| Custom Cursor | `CursorProvider` — 4 states via DOM tag/class detection; Framer Motion spring physics at different stiffness per element |
| WebGL Particles | `@react-three/fiber` Canvas → `THREE.Points` + `BufferGeometry` → sin-wave Y per-frame animation via rAF |
| GSAP Char Stagger | Headline split into `.char` spans → `gsap.fromTo` with `stagger: 0.03` on mount |
| Stat Counters | `IntersectionObserver` fires `gsap.to(statsObject, { onUpdate: setStats })` — animates plain JS object, reads via React state |
| Procedural Patterns | SVG `<pattern>` elements (grid/lines/circles/mesh) rendered inline per card — no external images needed |
| Footer Marquee | `gsap.to(content, { x: -clientWidth, repeat: -1, ease: 'none' })` — seamless infinite scroll |
| SEO | Next.js `Metadata` export (OG, Twitter, robots) + inline `schema.org` JSON-LD `Person` schema |
| Security | `next.config.js` `headers()` — X-Frame-Options, X-Content-Type-Options, Referrer-Policy on all routes |
| Font Loading | `next/font/google` — zero FOUT, CSS variable injection for Tailwind `fontFamily` mapping |

---

## 🌱 What I Learned

- Integrating Three.js and `@react-three/fiber` into a Next.js App Router project with proper SSR handling using `'use client'` directives
- Syncing Lenis smooth scroll with GSAP's `ticker` and `ScrollTrigger` for frame-perfect animation timing
- Building a context-aware custom cursor system from scratch — classifying cursor state by DOM tag inspection and `data-*` attributes
- Implementing procedural SVG pattern generation in React for unique, zero-image card backgrounds
- Animating plain JavaScript objects with GSAP's `onUpdate` callback to drive React state counters
- Setting up production-grade SEO in Next.js 14 — `Metadata` API, `schema.org` JSON-LD, `robots.ts`, `sitemap.ts`, and security headers all in one config layer

---

## 👨‍💻 Author

**Pawan Tripathi**
- GitHub: [@tripathipawan](https://github.com/tripathipawan)
- LinkedIn: [Pawan Tripathi](https://www.linkedin.com/in/pawantripathi)
- YouTube: [@tripathidevlab](https://youtube.com/@tripathidevlab)
- Email: tripathipawan8705@gmail.com

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
