# 🏗️ Replicode Resource Guide — "The Story of Something Very Spooky"

> A scroll-triggered parallax hero page with a 3D CSS carousel, built with **React + Vite + GSAP + Lenis**.

---

## 📐 Project Overview & Architecture

| Property              | Value                                                                           |
| --------------------- | ------------------------------------------------------------------------------- |
| **Framework**         | React 19 (via Vite 7)                                                           |
| **Build Tool**        | Vite (`vite.config.js` — default React plugin, no custom config)                |
| **Scroll Library**    | [Lenis](https://github.com/darkroomengineering/lenis) `^1.3.17` — smooth scroll |
| **Animation Library** | [GSAP](https://gsap.com/) `^3.14.2` + `ScrollTrigger` plugin                    |
| **Language**          | JavaScript (JSX)                                                                |
| **Styling**           | Vanilla CSS (no Tailwind, no CSS modules)                                       |

### File Structure

```
version-replicode/
├── index.html              ← Entry point (title: "my-animation-app")
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg         ← Custom spooky-themed favicon
└── src/
    ├── main.jsx            ← React root + CSS imports
    ├── App.jsx             ← All logic & JSX (single component)
    ├── App.css             ← Root element reset
    ├── index.css           ← ALL styling (390 lines)
    └── assets/
        └── react.svg       ← (unused asset)
```

---

## 🌙 Favicon

The favicon is a custom **SVG** (`public/favicon.svg`) matching the project's spooky architecture theme.

### Design

| Element        | Details                                                                              |
| -------------- | ------------------------------------------------------------------------------------ |
| **Format**     | SVG, 64×64 viewBox                                                                   |
| **Background** | Black (`#000000`) with `8px` corner radius                                           |
| **Moon**       | Red crescent — a `#ff0000` circle masked by a smaller black circle                   |
| **Skyline**    | Dark gray (`#1a1a1a`) building silhouettes of varying heights with a spire           |
| **Windows**    | Tiny red (`#ff0000`) squares at varying opacities (`0.3`–`0.6`) for a glowing effect |

### HTML Reference

```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

---

## 🎨 Color Palette

| Usage                        | Color              | CSS Value                                                                              |
| ---------------------------- | ------------------ | -------------------------------------------------------------------------------------- |
| **Page background**          | Pure Black         | `black` / `#000000`                                                                    |
| **Intro text (h1 & p)**      | Red                | `#ff0000`                                                                              |
| **Carousel background**      | Black (RGB)        | `rgb(0, 0, 0)` — `--carousel-bg-color-rgb: 0, 0, 0`                                    |
| **Carousel shadow**          | Gray (RGB)         | `rgb(128, 128, 128)` — `--carousel-shadow-color-rgb: 128, 128, 128`                    |
| **Carousel item empty fill** | White 50%          | `rgba(255, 255, 255, 0.5)` — `--carousel-item-empty-color-rgb: 255, 255, 255`          |
| **Carousel item glow**       | White              | `rgb(255, 255, 255)` — `--carousel-item-glow-color-rgb: 255, 255, 255`                 |
| **Carousel controls**        | White 20% opacity  | `rgb(255, 255, 255)` at `opacity: 0.2` — `--carousel-control-color-rgb: 255, 255, 255` |
| **Carousel control hover**   | White 40% opacity  | Same color, `opacity: 0.4`                                                             |
| **Carousel control active**  | White 80% opacity  | Same color, `opacity: 0.8`                                                             |
| **Overlay (darkening)**      | Black              | Starts transparent, animates to `opacity: 0.8` via GSAP                                |
| **Ground shadow (radial)**   | Gray → Transparent | `radial-gradient(rgba(128,128,128, 0.75) 15%, rgba(0,0,0, 0) 60%)` at `opacity: 0.5`   |

---

## 🔤 Typography & Fonts

### Google Fonts (import via CSS)

```css
@import url("https://fonts.googleapis.com/css2?family=Beth+Ellen&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Beth+Ellen&family=Chelsea+Market&display=swap");
```

| Element             | Font Family                   | Font Size | Font Weight      | Notes                   |
| ------------------- | ----------------------------- | --------- | ---------------- | ----------------------- |
| **Heading `<h1>`**  | `"Beth Ellen", cursive`       | `40px`    | Normal (default) | "The Story of"          |
| **Paragraph `<p>`** | `"Chelsea Market", system-ui` | `60px`    | `bolder`         | "something very spooky" |

### Text Content

| Element        | Text                    |
| -------------- | ----------------------- |
| Hero `<h1>`    | `The Story of`          |
| Hero `<p>`     | `something very spooky` |
| Page `<title>` | `my-animation-app`      |

---

## 🖼️ All Image URLs

### Hero Section Images

| #   | Purpose                                  | URL                                                                                                                                                                      | Notes                                              |
| --- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| 1   | **Hero Background** (cityscape)          | `https://images.unsplash.com/photo-1512747646639-ed824d861e0d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` | CSS `background-image` on `.section.hero`          |
| 2   | **Hero Foreground** (moon/frame overlay) | `https://uploads-ssl.webflow.com/5cff83ac2044e22cb8cf2f11/5d13364599bb70e3560cc4e5_background-min%203.png`                                                               | `<img>` tag, covers full viewport, zooms on scroll |

### Carousel Images (11 items — Architecture Photography)

| #   | Image URL                                                                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `https://images.unsplash.com/photo-1706485220806-2d0d9ce98555?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |
| 2   | `https://images.unsplash.com/photo-1706146280538-620fa8cda080?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |
| 3   | `https://images.unsplash.com/photo-1702298616106-adbe0f447455?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |
| 4   | `https://images.unsplash.com/photo-1565363887713-783cd82d36d2?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |
| 5   | `https://images.unsplash.com/photo-1701025034709-bef78e69d1ee?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |
| 6   | `https://images.unsplash.com/photo-1701824580548-4f285fc0b80a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |
| 7   | `https://images.unsplash.com/photo-1558472306-75b150ac26eb?q=80&w=2030&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`    |
| 8   | `https://images.unsplash.com/photo-1713623210045-95d02b35c4a2?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |
| 9   | `https://images.unsplash.com/photo-1700846968547-ace2dacd5e0b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |
| 10  | `https://images.unsplash.com/photo-1700846978475-5f4dd936c00a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |
| 11  | `https://images.unsplash.com/photo-1707788620837-cd3efcce3ceb?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D` |

### Carousel Item Links (Unsplash source pages)

| #   | Link URL                                                                                                         |
| --- | ---------------------------------------------------------------------------------------------------------------- |
| 1   | `https://unsplash.com/de/fotos/ein-hohes-gebaude-mit-einer-uhr-an-der-seite-cI09n4yMIYc`                         |
| 2   | `https://unsplash.com/de/fotos/ein-sehr-hohes-gebaude-mit-vielen-fenstern-3svDIdPOT6M`                           |
| 3   | `https://unsplash.com/de/fotos/ein-sehr-hohes-gebaude-mit-vielen-fenstern-ivYgEOo7MnQ`                           |
| 4   | `https://unsplash.com/de/fotos/weiss-graues-gebaudekonzept-8yOPWMS46CQ`                                          |
| 5   | `https://unsplash.com/de/fotos/ein-paar-hohe-gebaude-mit-vielen-fenstern-duj9YsiNKvM`                            |
| 6   | `https://unsplash.com/de/fotos/die-spiegelung-eines-gebaudes-in-den-fenstern-eines-anderen-gebaudes-QT6ltyDT7UA` |
| 7   | `https://unsplash.com/de/fotos/nahaufnahme-des-weissen-gebaudes-tKnda8e9ejM`                                     |
| 8   | `https://unsplash.com/de/fotos/ein-hohes-gebaude-mit-zwei-balkonen-und-einer-uhr-sYg7bcIodC8`                    |
| 9   | `https://unsplash.com/de/fotos/eine-nahaufnahme-der-seite-eines-gebaudes-VvhIUx1lITA`                            |
| 10  | `https://unsplash.com/de/fotos/eine-wand-aus-metallquadraten-und-quadraten-a_XIDnN6C0Y`                          |
| 11  | `https://unsplash.com/de/fotos/eine-nahaufnahme-einer-metallstruktur-mit-einem-himmelshintergrund-9u9t6gP8R-s`   |

---

## 📐 Layout & Sizing Specifications

### Hero Section

| Property   | Value                                       |
| ---------- | ------------------------------------------- |
| Height     | `100vh` (full viewport)                     |
| Width      | `100%`                                      |
| Position   | `relative`                                  |
| Overflow   | `hidden`                                    |
| Pinned for | `200%` of viewport height (scroll distance) |

### Intro Text Container

| Property       | Value                                                      |
| -------------- | ---------------------------------------------------------- |
| Position       | `absolute`, full viewport centered                         |
| Width          | `100%`                                                     |
| Height         | `100vh`                                                    |
| Flexbox        | `column`, `justify-content: center`, `align-items: center` |
| z-index        | `10` (above images)                                        |
| Pointer events | `none`                                                     |
| Transition     | `opacity 0.3s ease`                                        |

### Hero Background Image (`.section.hero`)

| Property       | Value                                 |
| -------------- | ------------------------------------- |
| Position       | `absolute`, `top: 0`, `left: 0`       |
| Size           | `100% × 100%`                         |
| z-index        | `0`                                   |
| Background     | `cover`, `center center`, `no-repeat` |
| GSAP scales to | `1.4` on scroll                       |

### Foreground Image Container (`.image-container`)

| Property       | Value                                                 |
| -------------- | ----------------------------------------------------- |
| Position       | `absolute`, `top: 0`, `left: 0`                       |
| Size           | `100% × 100vh`                                        |
| z-index        | `1`                                                   |
| Perspective    | `1000px`                                              |
| Overflow       | `hidden`                                              |
| `<img>` inside | `object-fit: cover`, `object-position: center center` |
| GSAP scales to | `2` with `z: 250` on scroll                           |

### Overlay (`.overlay`)

| Property    | Value                             |
| ----------- | --------------------------------- |
| z-index     | `5`                               |
| Starts at   | `opacity: 0` (transparent)        |
| Animates to | `opacity: 0.8` via GSAP on scroll |

---

## 🎠 3D Carousel — Complete CSS Variables

> All defined in `:root` — these are the master controls for the carousel.

| CSS Variable                                | Value           | Description                  |
| ------------------------------------------- | --------------- | ---------------------------- |
| `--carousel-transition-duration`            | `250ms`         | Hover/state transition speed |
| `--carousel-transition-ease`                | `ease-out`      | Easing function              |
| `--carousel-bg-color-rgb`                   | `0, 0, 0`       | Background color (black)     |
| `--carousel-shadow-color-rgb`               | `128, 128, 128` | Ground shadow color (gray)   |
| `--carousel-item-width`                     | `11.5rem`       | Item card width              |
| `--carousel-item-height`                    | `17.5rem`       | Item card height             |
| `--carousel-item-hover-effect`              | `1.075`         | Scale multiplier on hover    |
| `--carousel-item-reflection-blur`           | `0.25rem`       | Reflection blur amount       |
| `--carousel-item-empty-color-rgb`           | `255, 255, 255` | Fallback item color (white)  |
| `--carousel-item-glow-color-rgb`            | `255, 255, 255` | Hover glow color (white)     |
| `--carousel-item-glow-size`                 | `5rem`          | Glow spread radius           |
| `--carousel-diameter`                       | `50rem`         | Full carousel ring diameter  |
| `--carousel-3d-perspective`                 | `1000px`        | 3D perspective depth         |
| `--carousel-3d-perspective-origin`          | `50% 20%`       | Perspective vanishing point  |
| `--carousel-control-button-width`           | `1.25rem`       | Left/right control width     |
| `--carousel-control-button-height`          | `4rem`          | Left/right control height    |
| `--carousel-control-color-rgb`              | `255, 255, 255` | Control button color (white) |
| `--carousel-animation-duration`             | `25s`           | Full rotation cycle time     |
| `--carousel-animation-play-state`           | `running`       | Auto-rotation state          |
| `--carousel-direction-animation-play-state` | `paused`        | Reverse direction state      |

### Carousel Item Count

The carousel has **11 items** — set via inline style `--_num-elements: 11`.

### Carousel Responsive Breakpoints

| Breakpoint            | Scale Factor | Item Width | Item Height | Diameter  |
| --------------------- | ------------ | ---------- | ----------- | --------- |
| **Default (desktop)** | `1.0×`       | `11.5rem`  | `17.5rem`   | `50rem`   |
| **≤ 48rem** (768px)   | `0.75×`      | `8.625rem` | `13.125rem` | `37.5rem` |
| **≤ 32rem** (512px)   | `0.6×`       | `6.9rem`   | `10.5rem`   | `30rem`   |
| **≤ 16rem** (256px)   | `0.25×`      | `2.875rem` | `4.375rem`  | `12.5rem` |

### Carousel Visual Effects

| Effect                 | Implementation                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------- |
| **Default state**      | Images rendered in `grayscale(100%)`                                                |
| **On hover**           | `grayscale(0%)` (full color), glow box-shadow, slight push-out (`1.075×` translate) |
| **Reflection**         | `::before` pseudo-element — rotated 90° on X axis, blurred, with gradient fade-out  |
| **Ground shadow**      | Circular radial gradient, `opacity: 0.5` (→ `0.75` on item hover)                   |
| **Auto-rotation**      | Two counter-rotating `@keyframes` — one normal (25s), one reverse (12.5s)           |
| **Direction controls** | Two triangle-shaped radio buttons (left/right) toggle reverse animation play state  |
| **Pause on hover**     | Hovering any carousel item pauses both rotation animations                          |

---

## 🎬 GSAP Scroll Animation Breakdown

### Lenis Smooth Scroll Config

```js
{
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: false
}
```

### ScrollTrigger Timeline

| Property    | Value                                        |
| ----------- | -------------------------------------------- |
| **Trigger** | Hero section (`.hero-wrapper`)               |
| **Start**   | `"top top"`                                  |
| **End**     | `"+=200%"` (200% viewport scroll distance)   |
| **Pin**     | `true` (pins the hero)                       |
| **Scrub**   | `true` (animation linked to scroll position) |

### Animation Sequence (all happen simultaneously from scroll position 0)

| Target                         | Animation          | Parameters                                               |
| ------------------------------ | ------------------ | -------------------------------------------------------- |
| **Foreground image** (`<img>`) | Scale + depth zoom | `scale: 2`, `z: 250`, `transformOrigin: "center center"` |
| **Background image** (`.hero`) | Gentle scale up    | `scale: 1.4`, `transformOrigin: "center center"`         |
| **Intro text** (`.intro`)      | Fade out           | `opacity: 0`, `duration: 0.5`                            |
| **Overlay** (`.overlay`)       | Darken             | `opacity: 0.8`                                           |

---

## 🔧 Global CSS Resets

```css
/* Universal reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Full-width, no horizontal scroll */
html,
body {
  width: 100%;
  max-width: 100vw;
  overflow-x: hidden !important;
  background-color: black;
}

/* Scrollbar completely hidden (all browsers) */
body::-webkit-scrollbar {
  display: none;
}
body {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Root element reset */
#root {
  width: 100%;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  max-width: 100vw;
}

/* Focus outline removed */
*:focus {
  outline: none;
}

/* Links — no tap highlight */
a {
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}
```

### Lenis CSS Overrides

```css
html.lenis {
  height: auto;
}
.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}
.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}
.lenis.lenis-stopped {
  overflow: hidden;
}
.lenis.lenis-scrolling iframe {
  pointer-events: none;
}
```

---

## 📦 Dependencies (exact versions)

### Production

| Package     | Version   |
| ----------- | --------- |
| `react`     | `^19.2.0` |
| `react-dom` | `^19.2.0` |
| `gsap`      | `^3.14.2` |
| `lenis`     | `^1.3.17` |

### Dev

| Package                       | Version   |
| ----------------------------- | --------- |
| `vite`                        | `^7.3.1`  |
| `@vitejs/plugin-react`        | `^5.1.1`  |
| `eslint`                      | `^9.39.1` |
| `@eslint/js`                  | `^9.39.1` |
| `eslint-plugin-react-hooks`   | `^7.0.1`  |
| `eslint-plugin-react-refresh` | `^0.4.24` |
| `globals`                     | `^16.5.0` |
| `@types/react`                | `^19.2.7` |
| `@types/react-dom`            | `^19.2.3` |

---

## 🚀 How to Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🗂️ Section-by-Section Build Checklist

### Section 1: Hero (Scroll-Triggered Parallax Zoom)

- [ ] Black full-screen page (`100vh`, background `black`)
- [ ] **Background layer**: cityscape photo as CSS `background-image`, `cover`, centered
- [ ] **Foreground layer**: transparent moon/frame `.png` overlay, `object-fit: cover`, full viewport
- [ ] **Intro text**: centered vertically and horizontally, red text, two lines (h1 + p)
- [ ] **Overlay div**: starts invisible, darkens to `0.8` opacity on scroll
- [ ] **Smooth scroll**: Lenis library with specified easing
- [ ] **GSAP ScrollTrigger**: pin hero, scrub, 200% scroll distance
- [ ] **Zoom animation**: foreground scales to `2×`, background to `1.4×`, text fades out
- [ ] **Scrollbar hidden** across all browsers
- [ ] **No horizontal overflow** anywhere

### Section 2: 3D CSS Carousel

- [ ] Full-screen section (`100vh`) with black/transparent background
- [ ] 11 carousel items arranged in a 3D ring (`50rem` diameter)
- [ ] Each item: `11.5rem × 17.5rem`, architecture photography
- [ ] Images default to **grayscale**, full color on hover
- [ ] **Reflection effect** via `::before` pseudo-element (blurred, rotated, faded)
- [ ] **Glow effect** on hover (white `5rem` box-shadow)
- [ ] **Auto-rotation**: 25s per full revolution
- [ ] **Direction controls**: two triangle radio buttons (left/right)
- [ ] **Pause on hover**: both animations freeze when hovering any item
- [ ] **Ground shadow**: radial gradient circle at bottom of carousel
- [ ] **3D perspective**: `1000px`, origin at `50% 20%`
- [ ] **Responsive**: scales down at 768px, 512px, 256px breakpoints

---

## ⚠️ Key Implementation Notes

1. **Single component architecture** — everything is in `App.jsx` (no routing, no sub-components).
2. **CSS-only carousel rotation** — the 3D spinning uses pure CSS `@keyframes` + `animation`, NOT GSAP. GSAP only handles the hero zoom.
3. **Carousel direction** is toggled via `:has()` CSS selector on radio inputs — no JavaScript involved.
4. **Lenis + GSAP sync** requires `gsap.ticker.lagSmoothing(0)` and connecting Lenis to `ScrollTrigger.update`.
5. The foreground image is a **transparent PNG** (moon/frame shape), not a regular photo. The transparency reveals the cityscape behind it.
6. The carousel images are set via CSS custom property `--_image-url` as inline styles, consumed by both the `<a>` background and the `::before` reflection.
7. All carousel item text is visually hidden via `text-indent: -9999px` — it's for accessibility only.
