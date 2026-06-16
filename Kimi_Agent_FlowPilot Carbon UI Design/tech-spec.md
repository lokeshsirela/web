# FlowPilot — Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.0 | UI framework |
| react-dom | ^19.0 | React DOM renderer |
| typescript | ^5.7 | Type safety |
| vite | ^6.0 | Build tool / dev server |
| @vitejs/plugin-react | ^4.3 | Vite React plugin |
| tailwindcss | ^4.0 | Utility-first CSS |
| @tailwindcss/vite | ^4.0 | Tailwind Vite integration |
| lucide-react | ^0.468 | Icon library (all section icons) |
| gsap | ^3.12 | Animation engine (ScrollTrigger, Flip plugins) |
| lenis | ^1.1 | Smooth scroll with inertia |
| clsx | ^2.1 | Conditional class joining |
| tailwind-merge | ^2.6 | Tailwind class conflict resolution |

**Font loading:** IBM Plex Sans and IBM Plex Mono loaded via `<link>` tags to Google Fonts CDN (no npm package). `font-display: swap` on both.

---

## Component Inventory

### Layout

| Component | Source | Notes |
|-----------|--------|-------|
| Navbar | Custom | Fixed glass-morphism nav. Scroll state (>50px) toggles background/shadow. Active section tracking via IntersectionObserver. Mobile menu is a separate slide-in overlay. |
| MobileMenu | Custom | Full-screen overlay, body scroll lock, focus trap. Animate via CSS transitions (slide from right). |
| Footer | Custom | Static — no scroll-triggered animations. |
| CommandPalette | Custom | Modal dialog triggered by Cmd/Ctrl+K. Keyboard navigation (↑↓ Enter Escape). Focus trap. Filters nav/resources/actions categories. |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Orchestrated GSAP timeline for sequential entrance. Dashboard mockup uses CSS perspective tilt + parallax (GSAP ScrollTrigger scrub). Metrics overlay has floating CSS animation. |
| ProblemSection | Custom | Standard scroll-triggered entrance. |
| SolutionSection | Custom | 4 step cards with connecting arrows (desktop only). |
| FeaturesSection | Custom | 8-card grid. |
| ShowcaseSection | Custom | Tab bar with 4 panels. Tab switches use GSAP cross-fade (opacity + scale). Not scroll-triggered. |
| BenefitsSection | Custom | 4 stat counters + ROI calculator. Counters use custom rAF counting engine. |
| TestimonialsSection | Custom | 3 testimonial cards + trusted-by logo row. |
| YCSection | Custom | Compact centered layout. |
| PricingSection | Custom | 3 pricing cards + comparison table. Table horizontally scrollable on mobile. |
| FAQSection | Custom | Accordion with height-transition animations. |
| FinalCTASection | Custom | Background illustration at low opacity. |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| Button | Custom | Every CTA. Variants: primary, secondary, ghost. Sizes: default, small. |
| Card | Custom | Feature cards, testimonial cards, pricing cards, FAQ items, ROI calculator. Testimonial adds top accent border; pricing cards have plan-specific overrides. |
| FeatureCard | Custom (extends Card) | FeaturesSection — 48px icon box + title + description. |
| StatCounter | Custom | BenefitsSection — rAF-based counting engine, triggers on scroll enter. |
| Accordion | Custom | FAQSection — height transition (0px ↔ auto) with chevron rotation. |
| TabBar | Custom | ShowcaseSection — active indicator is a 2px bottom border. |
| Modal | Custom | CommandPalette, ProductTourModal — backdrop blur, focus trap, enter/exit scale+fade. |
| ThemeToggle | Custom | Navbar — sun/moon icon swap with rotation transition. |
| ScrollProgress | Custom | Global — 2px fixed bar, width driven by scroll position. |
| BackToTop | Custom | Global — appears after 500px scroll, smooth scroll to top via Lenis. |
| CookieConsent | Custom | Global — fixed bottom banner, dismiss with fade-out. |
| ROICalculator | Custom | BenefitsSection — 3 inputs (range slider, select, range slider) + computed results with counting animation. |
| ProductTourModal | Custom | Global (triggered on first visit or via nav) — multi-step with dot navigation, fade+slide transitions. |
| IntegrationLogoRow | Custom | HeroSection ("Trusted by") + separate row in TestimonialsSection. Logo data array, grayscale + hover opacity. |
| YCBadge | Custom | HeroSection, Navbar, YCSection — pill badge with orange bg. |

### Hooks

| Hook | Purpose |
|------|---------|
| useTheme | Light/dark mode state. Reads/writes localStorage, respects prefers-color-scheme default, provides toggle function. Applied as class on `<html>` before paint via inline script. |
| useScrollAnimation | GSAP ScrollTrigger registration + cleanup. Applies fade+translateY entrance to ref'd elements with configurable stagger/delay. |
| useInView | IntersectionObserver wrapper. Returns boolean. Used by StatCounter for trigger-once counting, by navbar for active section detection. |
| useKeyShortcut | Registers keyboard shortcuts (Cmd+K, Escape). Returns active state for command palette. |
| useReducedMotion | Reads prefers-reduced-motion. Returns boolean. Consumed by all animation components to skip/reduce motion. |

---

## Animation Implementation

| Animation | Library / Approach | Implementation | Complexity |
|-----------|-------------------|----------------|------------|
| Scroll-triggered entrance (all sections below hero) | GSAP ScrollTrigger | Reusable `useScrollAnimation` hook: `opacity 0→1`, `y 30→0`, stagger 80–150ms. Trigger at 80% viewport. One ScrollTrigger batch per section for performance. | Medium |
| Hero orchestrated entrance | GSAP timeline | Single timeline with absolute offsets: YC badge → H1 → copy → CTAs → trusted-by → mockup → metrics overlay. Sequenced delays (0.2s–1.0s). | High |
| Hero mockup parallax | GSAP ScrollTrigger scrub | Mockup translateY scrubbed at 0.9x scroll speed. Opacity 1→0.7 over first 200px of scroll. | Low |
| Hero metrics overlay float | CSS @keyframes | Infinite `translateY(±4px)` oscillation, 3s ease-in-out. Pure CSS, no JS. | Low |
| Mockup perspective tilt | CSS | `perspective: 1000px; rotateY(-3deg) rotateX(2deg)`. Flatten to 0deg on hover, 0.6s transition. | Low |
| Stat counter counting | Custom rAF | `useInView` triggers once. `requestAnimationFrame` loop interpolates value 0→target over 2s with easeOutCubic. 150ms stagger between counters. Respects `useReducedMotion`. | Medium |
| ROI calculator result counting | Custom rAF | Same engine as stat counters, 1.5s duration. Triggered on calculate button click. | Low |
| Tab content cross-fade | GSAP | Outgoing: opacity 1→0 (0.15s). Incoming: opacity 0→1 + scale 0.98→1 (0.25s, 0.1s delay). Kills previous tween on tab switch. | Medium |
| Theme color transition | CSS transition | Global `transition: background-color 0.4s ease, color 0.4s ease, border-color 0.4s ease` on body and key elements. Instant swap when reduced motion preferred. | Low |
| Nav scroll state transition | CSS + JS | JS toggles class at 50px threshold. CSS handles `background`, `backdrop-filter`, `box-shadow` transition (0.3s). | Low |
| Mobile menu slide | CSS transition | `translateX(100% ↔ 0)`, 0.3s/0.2s ease. Body scroll lock via `overflow: hidden` on body. | Low |
| Command palette open/close | GSAP | Backdrop fade 0.2s. Content: opacity 0→1 + scale 0.95→1 (0.2s). Reverse on close. | Low |
| Product tour step transitions | GSAP | Steps cross-fade with slight horizontal slide (±20px), 0.3s. Dot indicators update instantly. | Low |
| Card hover elevation | CSS transition | `box-shadow` and `border-color` transitions, 0.3s ease. `translateY(-2px to -4px)` on hover. Pure CSS. | Low |
| Accordion expand/collapse | CSS transition | `max-height: 0 ↔ [measured height]` with 0.3s ease. Chevron `rotate(0 ↔ 180deg)` simultaneous. | Low |
| Scroll progress bar | JS + CSS | `scroll` event listener (throttled) updates width % via CSS custom property or direct style. 2px fixed div. | Low |
| Back-to-top appear | CSS transition | `opacity` + `translateY(10px ↔ 0)` toggle, 0.3s ease. Scroll listener at 500px threshold. | Low |
| Cookie consent dismiss | CSS transition | `opacity 1→0` + `translateY(0→20px)`, 0.3s ease. Remove from DOM after animation. | Low |
| Active nav indicator dot | CSS transition | Dot positioned absolutely under active link. `transform: translateX()` to follow active link, 0.2s ease. | Low |
| Solution step arrows | CSS | ChevronRight icons between cards. Fade in via scroll-triggered stagger after adjacent cards. Desktop only. | Low |
| Reduced motion fallback | CSS media query + JS | `@media (prefers-reduced-motion: reduce)` sets all transitions/animations to `none`. JS `useReducedMotion` hook disables GSAP and rAF animations. | Low |

---

## State & Logic Plan

### Theme System (Critical)

An inline `<script>` in `index.html` runs before React mount to read `localStorage` theme or `prefers-color-scheme`, setting a `data-theme` attribute on `<html>` immediately. This prevents flash of wrong theme. The React `useTheme` hook syncs with this attribute and localStorage. All CSS color tokens reference CSS custom properties that switch values based on `data-theme="light"` / `data-theme="dark"`.

### Lenis + GSAP ScrollTrigger Integration

Lenis must own the scroll loop. Pass Lenis's scroll position to GSAP ScrollTrigger via `ScrollTrigger.scrollerProxy()` or Lenis's `scroll` event callback with `ScrollTrigger.update()`. Initialize Lenis once at the app root. Destroy on unmount. This is a one-time setup, not per-section.

### Command Palette Data Flow

Static data array of command items (category, label, icon, action). Filtered by search input. Keyboard navigation maintains an `activeIndex` state (↑↓ modify, Enter executes action, Escape closes). The action for nav items is `lenis.scrollTo(target)`.

### Product Tour First-Visit Gate

On mount, check `localStorage` for `flowPilot_tourSeen`. If false, open ProductTourModal after a 2s delay, then set flag to `true`. Provide a "Restart Tour" option in the Resources nav dropdown.

### ROI Calculator Computation

Pure client-side: three controlled inputs (teamSize: 5–200, salary: select 80k–200k+, weeklyHours: 1–20). Calculate on button click (not live, to create a deliberate moment). Formula: `savings = weeklyHours * 52 * teamSize * (salary / 2080) * 0.6`. Results rendered with counting animation.

### Showcase Tab State

Local `activeTab` index. On change: GSAP cross-fades the content panel. Screenshots are preloaded (loaded eagerly on mount, not lazily) since there are only 4 and they're critical to the section.

---

## Other Key Decisions

### No shadcn/ui

The design is entirely custom-built on Carbon Design System tokens. shadcn's default Radix-based primitives (Dialog, Accordion, etc.) would require heavy style overrides to match Carbon's specific 4px radius, border weights, and focus rings. Building custom components from scratch with Tailwind is more direct and keeps the bundle smaller.

### No React Router

Single-page landing. All nav links scroll to section anchors. No route changes.

### Image Strategy

AI-generated dashboard mockups and illustrations are static assets (PNG/JPG) in `/public/images`. Testimonial avatars: attempt AI generation, fallback to CSS gradient circles with initials. Integration tool logos: use Lucide icons or simple text wordmarks — do not rely on external SVG logo sources that may break.

### Accessibility Stack

- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<dialog>`
- ARIA: `aria-label`, `aria-pressed`, `aria-expanded`, `aria-hidden` on interactive elements
- Focus management: focus trap in modals/mobile menu, visible focus rings (CSS `box-shadow` technique), skip-to-content link
- Screen reader: section headings provide landmarks, decorative images have empty alt, icon-only buttons have aria-label
- Motion: `prefers-reduced-motion` respected globally via CSS media query + JS hook
