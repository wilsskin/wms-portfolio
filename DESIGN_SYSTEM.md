# Portfolio Design System

**Version:** 3.0  
**Last Updated:** April 14, 2026  
**Site:** [wilsonskinner.com](https://wilsonskinner.com)

Read this before making any visual change. If you're in a hurry, jump straight to [Global Text Classes](#global-text-classes) and [Do's and Don'ts](#dos-and-donts).

---

## Quick Reference

The values you'll reach for 90% of the time:

| What                   | Value                                     |
|------------------------|-------------------------------------------|
| Page background        | `#F8F8F8` · `var(--color-bg)`             |
| Primary text           | `#0C0C0C` · `var(--color-text-primary)`   |
| Secondary text         | `#636363` · `var(--color-text-secondary)` |
| Border (static)        | `#CCCCCC` · `var(--color-border-light)`   |
| Border (clickable)     | `--shadow-border` · `.border-interactive` |
| Page title             | `.headline-global` · 26px · 500           |
| Section heading        | `.subtitle-global` · 20px · 500           |
| Body text              | `.paragraph-global` · 16px · 400          |
| Caption / label        | `.caption-global` · 14px · 400            |
| Between sections       | `var(--spacing-section)` · 128px          |
| Case study section top | `.section-large` · `var(--spacing-section)` · 128px |
| Reading column         | `max-width: 504px`                        |

---

## Visual Theme & Atmosphere

Wilson Skinner's portfolio is editorial restraint. The canvas is near-white (`#F8F8F8`), not pure white — soft enough to feel considered. Headlines are near-black (`#0C0C0C`), never pure black; body text steps back to `#636363`. There are no accent colors, no gradients, no decorative illustrations. Depth comes from spacing alone.

The type system uses two weights (400 and 500) and four sizes. Letter-spacing pulls headlines tight — compressed, confident. Body text runs at default tracking. The reading column caps at 504px. Every element earns its pixel.

The overall effect is a site that says: *the work speaks for itself*.

---

## Global Text Classes

Four classes cover all text on the site. Use them directly in HTML. Do not write custom `font-size` or `font-weight` rules unless a component genuinely requires it.

### Typography Hierarchy

All four classes enforce `max-width: 504px`. This is the reading column — never override it wider. `.caption-global` is the only exception (no max-width, used for short labels).

| Role           | Class               | Size (mobile) | Weight | lh   | ls      | Color     |
|----------------|---------------------|---------------|--------|------|---------|-----------|
| Page Title     | `.headline-global`  | 26px (22px)   | 500    | 1.15 | -0.05em | primary   |
| Section Header | `.subtitle-global`  | 20px (18px)   | 500    | 1.33 | -0.02em | primary   |
| Body Text      | `.paragraph-global` | 16px (14px)   | 400    | 1.4  | 0       | secondary |
| Caption / Meta | `.caption-global`   | 14px          | 400    | 1.33 | +0.01em | secondary |

**Mobile** = ≤480px viewport. Sizes are driven by the `--type-size-*` token scaling, not per-class overrides.

**Font:** Inter. Loaded from Google Fonts. Fallbacks: `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`.

**Weights used:** 400 (Regular) and 500 (Medium) only. Never use 600, 700, or bold.

### Class Usage Details

| Class               | Element          | Notes                                                                         |
|---------------------|------------------|-------------------------------------------------------------------------------|
| `.headline-global`  | `<h1>`           | One per page. This class is the single source of truth for h1 styling — there is no separate base `h1` rule. Always add this class to every `<h1>`. For grey inline subtext, use `<span style="color: var(--color-text-secondary)">` inside the h1. |
| `.subtitle-global`  | `<h2>` · `<h3>`  | Muted variant: add `.color-grey` utility class                        |
| `.paragraph-global` | `<p>`            | No built-in margin. Use `.text-container` / `.p-container` to own spacing     |
| `.caption-global`   | any inline/block | Labels, captions, meta. Add `.caption-primary` to set color to `#0C0C0C`       |

### What's Outside These Classes

A handful of text styles are handled by component CSS and don't use the global classes:

| Text                           | Where                                                      | Why                                                   |
|--------------------------------|------------------------------------------------------------|-------------------------------------------------------|
| Hero caption ("worth the 3am") | `.hero-caption`                                            | Monospace, uppercase — intentional style break        |
| Nav links                      | `.header-nav-link`, `.side-nav-link`, `.mobile-menu-nav a` | Component-specific weight, color, and hover behavior  |
| Footer text                    | `.footer-left`                                             | Uses `--type-size-body` directly                      |

---

## Utility Classes

Single-purpose classes that modify color or text style. Apply these on top of a global text class — never use them alone.

| Class              | Effect                                          | Use                                                         |
|--------------------|-------------------------------------------------|-------------------------------------------------------------|
| `.color-grey`      | `color: var(--color-text-secondary)` (#636363)  | Muted headings — HMW statements, quotes, section intros     |
| `.color-black`     | `color: var(--color-text-primary)` (#0C0C0C)    | Emphasize inline text within a grey or secondary-color block |
| `.caption-primary` | `color: var(--color-text-primary)` (#0C0C0C)    | Value text next to a secondary-colored label in meta rows   |
| `.text-bold`       | `font-weight: 500`                              | Bump any global text class to medium weight                 |

---

## Container Classes

Two small flex wrappers own the spacing between text elements. Containers own gaps — text classes stay margin-free.

| Class             | Layout                             | Use                                                                |
|-------------------|------------------------------------|--------------------------------------------------------------------|
| `.text-container` | flex column · gap 2px · max 504px  | One `.subtitle-global` + one or more `.paragraph-global` below it  |
| `.p-container`    | flex column · gap 16px             | Multiple `.paragraph-global` siblings. Nest inside `.text-container` when it follows a heading |

**Single paragraph under a heading:**

```html
<div class="text-container">
  <h3 class="subtitle-global">Heading</h3>
  <p class="paragraph-global">Body.</p>
</div>
```

**Multiple paragraphs under a heading:**

```html
<div class="text-container">
  <h3 class="subtitle-global">Heading</h3>
  <div class="p-container">
    <p class="paragraph-global">First paragraph.</p>
    <p class="paragraph-global">Second paragraph.</p>
  </div>
</div>
```

Gaps: 2px between heading and body (tight hierarchy), 16px between sibling paragraphs (breathing room).

---

## Design Tokens

### Colors

| Token                    | Value     | Use                                             | Notes                         |
|--------------------------|-----------|-------------------------------------------------|-------------------------------|
| `--color-bg`             | `#F8F8F8` | Page background, card backgrounds, mobile menu  |                               |
| `--color-text-primary`   | `#0C0C0C` | Headlines, emphasis text, active/hover states   | 95% black. AAA: 18.42:1 on `#F8F8F8` |
| `--color-text-secondary` | `#636363` | Body paragraphs, captions, inactive nav, footer | 60% black. AA: 5.66:1 on `#F8F8F8`, 5.27:1 on `#F0F0F0` |
| `--color-border-subtle`  | `#EBEBEB` | Static cards with a `--color-surface` fill      | See Borders below             |
| `--color-border-light`   | `#CCCCCC` | Static dividers and frames on the page background | See Borders below           |

Text colors are the solid equivalent of black at 95 / 60% opacity on `--color-bg`. They're solid hex rather than `rgba()` so text looks the same on every surface.

Never hardcode hex values for these. Always use the token. Never introduce new colors outside this palette.

### Borders

The outline tells people whether something can be clicked. Static things get a solid border; clickable cards get a faint see-through shadow edge that darkens very slightly on hover (same shadow, every layer 2 points darker). Keep it subtle: the edge should never read as a dark line.

| Level             | Token                    | Clickable? | Use                                              |
|-------------------|--------------------------|------------|--------------------------------------------------|
| Subtle            | `--color-border-subtle`  | No         | Edge of a grey (`--color-surface`) card          |
| Light             | `--color-border-light`   | No         | Dividers and image frames on the page background |
| Interactive       | `--shadow-border`        | Yes        | Clickable card at rest (faint 6% black edge)     |
| Interactive hover | `--shadow-border-hover`  | Yes        | Same card on hover / focus (8% edge, over 0.4s)  |

For clickable cards, add the `.border-interactive` class. It handles rest, hover, focus, and a real-border fallback for high contrast mode. Because the ring is transparent black, it adapts to any background or image. Don't combine it with `.shadow-thumbnail` (both draw a ring), and don't use it on something that can't be clicked.

Used on: Playground cards, "More work" cards.

Exceptions: the process banner uses the Subtle border like the other grey case study cards, darkening to `#E0E0E0` on hover / focus (over 0.4s); the large homepage work cards use `.shadow-thumbnail`, and the older `.status-pill` and `.icon-link` styles still use the light border.

### Typography Tokens

```css
:root {
  --font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  --type-size-title: 26px;    /* .headline-global — scales to 22px at ≤480px */
  --type-size-heading: 20px;  /* .subtitle-global — scales to 18px at ≤480px */
  --type-size-body: 16px;     /* .paragraph-global — scales to 14px at ≤480px */
  --type-size-meta: 14px;     /* .caption-global — no scaling */
}
```

### Radii

```css
:root {
  --radius-sm: 4px;   /* Subtle — tag pills */
  --radius-md: 8px;   /* Standard — logo, avatar, small cards */
  --radius-lg: 16px;  /* Large — work preview cards */
}
```

### Shadows

```css
:root {
  --shadow-light: 0 1px 3px rgba(0,0,0,0.1);   /* Status pill, icon link hover */
  --shadow-medium: 0 4px 8px rgba(0,0,0,0.15); /* Work card hover */

  /* Three-layer shadow for large thumbnail cards (inspired by jakub.kr).
     Scaled +50% over the source values; hover keeps geometry, bumps alphas +20%. */
  --shadow-thumbnail:
    0 0 0 1.5px rgba(0, 0, 0, 0.06),
    0 1.5px 3px -1.5px rgba(0, 0, 0, 0.06),
    0 3px 6px 0 rgba(0, 0, 0, 0.04);
  --shadow-thumbnail-hover:
    0 0 0 1.5px rgba(0, 0, 0, 0.072),
    0 1.5px 3px -1.5px rgba(0, 0, 0, 0.072),
    0 3px 6px 0 rgba(0, 0, 0, 0.048);
}
```

Apply via the `.shadow-thumbnail` utility class — it sets the default shadow and transitions to the hover variant on `:hover` (0.3s ease-out). Currently used on the three `.work-preview` images on the index page.

---

## Layout System

### Container

```css
.container {
  max-width: 816px;
  margin: 0 auto;
  padding: 0 var(--side-padding); /* 24px, 16px at ≤480px */
}
```

### Reading Column

All global text classes have `max-width: 504px`. This is the reading column. It keeps line length in the 45-75 character optimal range. Don't override it to make text wider.

**Reference grid:** 768px content frame = 12 × 42px columns + 11 × 24px gutters. Reading column = 7 columns + 6 gutters = 504px.

### Navigation Breakpoints & Collapsing Strategy

| Breakpoint  | Navigation                                             | What changes                                                    |
|-------------|--------------------------------------------------------|-----------------------------------------------------------------|
| > 1032px    | Fixed left sidebar (`.side-nav`)                       | Full nav visible                                                |
| 481–1032px  | Inline top nav (`.header-nav`)                         | Work / About / Contact links, right-aligned                     |
| ≤ 480px     | Hamburger menu (`.hamburger` + `.mobile-menu-overlay`) | Inline nav hides; hamburger appears; full-screen overlay on tap |

**Layout breakpoints:** content layout only changes at **768px** and **480px**. Don't add others. 1032px is for navigation only: it's where the fixed sidebar no longer fits beside the content (the hero's top padding changes with it).

**At ≤768px:** "View →" link hides from work cards; full card becomes the tap target via a pseudo-element overlay.

**At ≤480px:** Type sizes scale down (title 26→22px, heading 20→18px, body 16→14px). Side padding reduces to 16px. About page experience year hides. Hero is static: grayscale, no caption, no tap interaction.

---

## Spacing System

8px base unit. Always use tokens — never hardcode arbitrary pixel values.

```css
:root {
  --side-padding: 24px;        /* 16px at ≤480px */
  --spacing-xsmall: 16px;      /* Label-to-value, icon-to-text, tight gaps */
  --spacing-small: 24px;       /* Heading-to-paragraph, list items */
  --spacing-medium: 32px;      /* Content blocks, image-to-caption */
  --spacing-large: 64px;       /* Between cards or playground items */
  --spacing-xlarge: 80px;
  --spacing-xxlarge: 96px;     /* Hero section top padding reference */
  --spacing-section: 128px;    /* Between page sections (Hero → cards → Playground) */
}
```

**At ≤768px**, these scale down automatically


## Component Specs

### Work Cards (Index Page)

```
.work-card                            — section wrapper, no styling
  .container
    .thumbnail-description            — row: title/desc left, "View →" right
      .text-container                 — flex column, gap 2px, max-width 504px
        .subtitle-global              — case study name
        .paragraph-global             — one-line description
      .thumbnail-view-link            — 14px secondary, hides at ≤768px
    .work-preview                     — the card frame
      .thumbnail-wrapper              — absolute, grid layout of screenshots
```

**`.work-preview` base styles:**
- Border: `1px solid var(--color-border-light)` (#CCCCCC)
- Border-radius: `16px` (`--radius-lg`); `8px` (`--radius-md`) at ≤768px to match playground cards
- Aspect ratio: `900 / 475`
- Max-width: `768px`
- Background: `var(--color-bg)` (overridden per case study)

**Case study card colors:**

| Case Study | Background | Hover Background | Hover Border |
|------------|------------|------------------|--------------|
| CarGurus   | `#B8D5E6`  | `#7CB6D7`        | `#0578BB`    |
| Bodega Bay | `#CFC9DF`  | `#AA9ECB`        | `#6149A2`    |
| JumboCode  | `#C1DFD6`  | `#8ECAB9`        | `#28A07E`    |

**Hover:** `box-shadow: var(--shadow-medium)` + enhanced border color. Transition: `all 0.4s cubic-bezier(0.33, 1, 0.68, 1)`.

**Between cards:** `margin-top: var(--spacing-xxlarge)` (96px).

---

### Case Study Section Layout

Each narrative section (Context, Problem, Goal, Solution, Process) follows the same structure:

```html
<section class="case-section section-large" id="sectionname">
  <div class="container">
    <h2 class="caption-global section-title">SECTION LABEL</h2>
    <div class="text-container">
      <h3 class="subtitle-global">The section headline goes here</h3>
      <p class="paragraph-global">Body text description.</p>
    </div>
    <!-- images, additional paragraphs, etc. -->
  </div>
</section>
```

- Section top padding: `var(--spacing-section)` (128px) via `.section-large`
- All text: max-width 504px (enforced by global classes)
- Images: `.media-frame` (max-width 768px, aspect-ratio 900/475, border-radius 16px)

> **Spacing rule:** All inter-section spacing on case study pages is applied as `padding-top` on the incoming section — never as `padding-bottom` on the outgoing one. Do not add bottom padding to section classes.

---

### Navigation

**Side nav (>1032px):**
- Fixed left, always visible
- Case study pages: shows "Back" link + in-page section links
- Links: 16px body size, 400 weight, secondary color; active = primary color

**Header nav (481–1032px):**
- Inline top bar, 56px height
- Links: 16px, 400 weight, letter-spacing -0.32px, secondary; active/hover = primary
- Logo left, nav right

**Mobile menu (≤480px):**
- Full-screen overlay, background `--color-bg`
- Links: 20px heading size, 400 weight, secondary; active = primary (same as other sizes)
- Open: overlay fades in over 400ms (ease-out) and the links rise in with a ~60ms stagger. Close: 250ms fast-exit fade.

**Contact (`.contact-nav`):** replaces the old Resume link. Icons are cloned from `.footer-right` by `index.js`: 24px, horizontal flex, 12px gap (drawer: 32px icons, 24px gap).
- Side nav + header nav: hover reveals icons 16px below "Contact" (left-aligned in side nav, right-aligned in header). An invisible `::before` bridge covers the gap + 8px tolerance, with a 50ms grace delay before hiding. Enter: 400ms ease-out; exit: 150ms fast-exit curve. Clicking "Contact" opens a `mailto:` email. Pure CSS; keyboard users get it via `:focus-visible`. Not shown in the case study side nav.
- Drawer: tapping "Contact" fades the text out and the icons rise in one after another (`.is-replaced`); resets when the drawer closes.

---

## Depth & Elevation

| Level      | Treatment                                                       | Use                                              |
|------------|-----------------------------------------------------------------|--------------------------------------------------|
| Flat       | No shadow, no border                                            | Page background, text blocks, section containers |
| Bordered   | `1px solid var(--color-border-light)`                           | Work card base state, status pill, icon links    |
| Elevated   | `border` + `var(--shadow-medium)` (0 4px 8px rgba(0,0,0,0.15))  | Work card hover state                            |
| Light lift | `var(--shadow-light)` (0 1px 3px rgba(0,0,0,0.1))               | Status pill hover, icon link hover |
| Thumbnail  | `var(--shadow-thumbnail)` → `-hover` (three-layer, `.shadow-thumbnail` class) | Large thumbnail cards on index page              |

Single-shadow elevations (`--shadow-light`, `--shadow-medium`) are the default. The three-layer `--shadow-thumbnail` is reserved for large image cards where a more sculpted edge reads better — don't reach for it on small UI elements.

---

## Interactive States

**Hover:** color shifts from secondary → primary (text elements), or `opacity: 0.7` (generic links). Maintain underline on links.

**Transition timing:** `cubic-bezier(0.33, 1, 0.68, 1)` (ease-out spring) at 0.3–0.4s for most interactions. `cubic-bezier(0.22, 1, 0.36, 1)` for fast exits. Be consistent — don't introduce new easing curves.

**Image vignette:** hovering a card image softly darkens its corners from the inside over 0.4s (a radial gradient overlay fading in by `opacity`). Large homepage cards: 20% black at the corners. Small Playground and "More work" cards are gentler: 4% black plus a 20% `soft-light` blend, which darkens colors but barely touches near-white, so light images don't turn grey. One rule for every image; don't add per-card overrides.

**Arrow nudge:** arrows slide 4px in the direction they point, over 0.3s with the ease-out spring curve. "View →" does it when the link is hovered; Playground (↗) and "More work" (→) cards do it when the card's text is hovered.

**Animation performance:** animate only `transform` / `scale` / `translate` / `opacity`. Never animate `width`, `height`, margins or `filter`: they make the browser re-lay-out or repaint every frame. The homepage hero shows the pattern (above 480px, mouse only). The image is laid out at its full expanded width (504px, or the content column if narrower) and shown at 288px with `scale`. That rest `scale` is never animated, so resizing the window can't make it jiggle. On hover, `transform: scale(1 / --hero-scale)` (the only animated part) brings it to full size, and the content below slides down with `transform: translateY` (the `body:has(.hero-image-wrap:hover)` rule). `index.js` keeps `--hero-scale` and `--hero-push` in sync with the window. The color reveal is a color copy fading in over a static grayscale copy. At 480px and below, the hero is static grayscale. In `style.css`, the hero's load fade-in rules must stay above its hover rules, or hover-off snaps instead of animating. Keep image files at about 3× their largest display width (hero = 1512px).

**Focus:**
```css
a:focus, button:focus {
  outline: 2px solid var(--color-text-primary);
  outline-offset: 2px;
}
```

---

## Do's and Don'ts

### Do

- **Use the 4 global classes for all body text.** `.headline-global`, `.subtitle-global`, `.paragraph-global`, `.caption-global` — that's the whole system.
- **Wrap heading + paragraph pairs in `.text-container`** (gap 2px). For multiple paragraphs, nest them in a `.p-container` (gap 16px) inside the `.text-container`.
- **Add `.color-grey` to `.subtitle-global`** for muted headings (HMW statements, section intro labels, quotes). Never use inline `style="color: ..."` for this.
- **Use `caption-global caption-primary` together** for value text that sits next to a secondary-colored label.
- **Let `.page-hero`, `.page-hero-about`, `.hero-case-section` own `padding-top`** on every page's top section.
- **Use `var(--spacing-section)` between page sections** (Hero → cards → Playground → Footer).
- **Use `.section-large` (`var(--spacing-section)`, 128px) as `padding-top` on main case study sections.**
- **Keep all reading text at max-width 504px.** The global classes enforce this — don't override it wider.
- **Use color tokens everywhere.** `var(--color-text-secondary)` not `#636363` inline.

### Don't

- **Don't write custom `font-size` or `font-weight` rules for new text.** Reach for a global class first.
- **Don't set `padding-top` directly on `.hero`, `.about-hero`, or any hero-area element.** The hero padding class owns it. Overriding it will break responsive scaling.
- **Don't hardcode hex values** for the main palette. `#636363`, `#CCCCCC`, `#F8F8F8`, `#0C0C0C` should always come from tokens.
- **Don't use weights 600 or 700.** The system uses 400 and 500 only. Using bolder weights breaks the typographic hierarchy.
- **Don't add `margin-top` to `.paragraph-global` manually.** The class is margin-free; gaps live on the containing `.text-container` or `.p-container`.
- **Don't use arbitrary spacing values.** 20px, 40px, 48px (except at breakpoints) — anything outside the token scale adds inconsistency. Use the nearest token.
- **Don't create new color values** for text or borders. If a new color feels necessary, it's a design decision — resolve it in Figma first, update the token, then implement.
- **Don't introduce new easing curves.** Use the two existing cubic-beziers.

---

## Accessibility

| Text                   | Contrast | Passes   |
|------------------------|----------|----------|
| `#0C0C0C` on `#F8F8F8` | 18.42:1  | WCAG AAA |
| `#636363` on `#F8F8F8` | 5.66:1   | WCAG AA  |

- All images: descriptive `alt` text. Decorative images: `alt=""`.
- Heading hierarchy: H1 → H2 → H3. Don't skip levels.
- Semantic HTML: `<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`.
- All interactive elements: visible focus state (2px solid black outline).
- Respect `prefers-reduced-motion` — the hero animation already handles this.

---

## Case Study CSS Architecture

All three case study pages share a single `assets/case.css` file. It has three sections: **Global** (shared layout and component classes), then one scoped section per page — **JumboCode**, **CarGurus**, and **Bodega Bay**.

**Key shared classes in the Global section:**

| Class | Role |
|---|---|
| `.hero-case-section` | Hero section top padding (96px, 48px ≤1032px) |
| `.split-grid` | The one container for any two images side by side (Playground, "More work", before/after, problem and research images). Lives in `style.css`. Gap 32px → 24px at ≤768px; stays side by side until 480px, then stacks into one column. Don't override it per page |
| `.img-outdated` | Slightly mutes the colors of an old "before" screenshot (50% grayscale, full opacity), so it reads as outdated. Used on every "Before" image in JumboCode and Bodega Bay (before/after cards and problem sections) |
| `.icon-points` | List of `.icon-point` rows (20px black `.icon-point-icon` + short grey note) under an image caption. Used in problem sections (thumbs-down) and JumboCode research. No card or background. Problem captions are "Before:" (CarGurus: "Paperwork:") in `.color-black` with the rest in grey. `--spacing-xsmall` between rows, 12px between icon and text |
| `.split-img` | Problem and research images inside a `.split-grid`: 8px corners, `--color-border-subtle` edge, natural shape. Add `.split-img--wide` to crop to a browser-window shape (418 / 225) |
| `.surface-card` | Grey card look (`--color-surface`, `--color-border-subtle`, 16px corners). Add alongside the class that sets layout and padding: `.comparison-container`, `.solution-card`, `.solution-layout`, `.goals-container`, `.solution-grid-frame` |
| `.solution-layout` | CarGurus solution card: text left, phone screenshot right. Gap 64px → 24px at ≤768px; at ≤480px the image moves above the text |
| `.comparison-container` | Before/after card padding. Used as `surface-card split-grid comparison-container` |
| `.split-col` | Column inside a split-grid (merged from showcase-item + research-item) |
| `.col-image` | Flex-column image wrapper inside a split-col |
| `.process-banner` | Case study process banner (logo, short message, "Show process" / "Hide process" text link, `--color-border-subtle` edge that darkens on hover). Toggles `#process-content`, which is hidden by default. Behavior in `case-nav.js` |
| `.tag-pill` | Process sub-section tag (Research, Prototypes, Design). 14px, weight 400, all caps via CSS, secondary color on `--color-surface`, padding 4px 6px |
| `.playground.more-work` | "More work" cards at the bottom of each case study. Reuses the Playground markup; copied per page |
| `.metric-row` | Row of metric/info cards (merged from impact-container + problems-grid) |
| `.metric-card` | Individual card in a metric-row (merged from impact-card + problem-card) |
| `.section-content` | Vertical content stack with 16px gap (process, prototypes, design subsections) |
| `.section-large` | `padding-top: var(--spacing-section)` (128px) |
| `.section-medium` | `padding-top: var(--spacing-section)` (96px) |

Each page sets one brand color, `--accent`, on its body class (`page-jumbocode`, `page-cargurus`, `page-bodegabay`); shared rules use it for link hovers. To add a new case study: (1) add a new section at the bottom of `case.css` with `.page-newname { --accent: #...; }`, (2) add `<body class="page-newname">` and `<link rel="stylesheet" href="../assets/case.css">` to the HTML. Structural/layout classes that the new page shares with existing pages go in the Global section; anything unique to that page goes in its own scoped section.

---

## Agent Prompt Guide

### Quick Color Reference

```
Page background:   #F8F8F8  (var(--color-bg))
Primary text:      #0C0C0C  (var(--color-text-primary))
Secondary text:    #636363  (var(--color-text-secondary))
Border:            #CCCCCC  (var(--color-border-light))
```

### Example Component Prompts

**Page title (H1):**
> Use `.headline-global` on an `<h1>` — Inter 26px weight 500, line-height 1.15, letter-spacing -0.05em (-1.3px), color #0C0C0C, max-width 504px. One per page.

**Section heading:**
> Use `.subtitle-global` on `<h2>` (top-level section) or `<h3>` (sub-section within a section) — never `<p>` or `<h4>`. Inter 20px weight 500, line-height 1.33, letter-spacing -0.02em (-0.4px), color #0C0C0C, max-width 504px. For muted style, add `.color-grey`.

**Body paragraph:**
> Use `.paragraph-global` on `<p>` — Inter 16px weight 400, line-height 1.4, letter-spacing 0, color #636363, max-width 504px. No built-in margin; wrap with `.text-container` (under a heading) or `.p-container` (between sibling paragraphs) to control spacing.

**Caption / label:**
> Use `.caption-global` — Inter 14px weight 400, line-height 1.33, letter-spacing +0.01em (+0.14px), color #636363. Add `.caption-primary` to make it #0C0C0C.

**Work card frame:**
> `.work-preview`: border 1px solid #CCCCCC, border-radius 16px, aspect-ratio 900/475, max-width 768px, background matches the case study variant. Hover: box-shadow 0 4px 8px rgba(0,0,0,0.15) + enhanced border color.

**Case study section:**
> Section: `padding-top: 128px` (var(--spacing-section)) via `.section-large`. Label: `.caption-global` (secondary). Heading: `.subtitle-global`. Body: `.paragraph-global`. All max-width 504px. Images: `.media-frame` with 16px border-radius, 900/475 aspect ratio, max-width 768px.

**Navigation link (inline header):**
> Inter 16px weight 400, letter-spacing -0.32px, color #636363. Active/hover: color #0C0C0C. No underline. Transition: color 0.2s ease.

### Iteration Guide

- Reach for a global and utility class before writing any custom font rule 
- Letter-spacing compresses with size: -0.05em at 26px, -0.02em at 20px, 0 at 16px, +0.01em at 14px
- Two weights only: 400 reads, 500 announces
- Secondary color (#636363) is the default for body text — primary (#0C0C0C) is reserved for headings and active/hover states
- 504px is the maximum line width for any reading text — never wider
- Spacing is always a token — if it's not in the scale, round to the nearest one
