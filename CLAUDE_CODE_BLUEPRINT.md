# Oui Chef Pizza — Repair & Enhancement Blueprint

This document is a complete record of all repairs and enhancements made to the Oui Chef Pizza website (repo: `El-Lokeyo/OuiChefPizza`, live at https://ouichefpizza.netlify.app). Use it as a reference to reproduce or re-apply changes quickly.

---

## Repository State (as of latest commit)

- **Branch**: `main`
- **Last commit**: Premium loading screen (`a893e19`)
- **Working tree**: Clean
- **Netlify deployment**: Auto-deploys on push to `main`

---

## Files Modified

| File | Purpose of Changes |
|------|-------------------|
| `index.html` | Popular Picks restore, About photo fix, Location map fix, Logo replacement, Loading overlay, Duplicate header removal |
| `menu.html` | Text-only Menu restore, Italian tricolor heading, Logo replacement |
| `contact.html` | Logo replacement, Location map fix (Google Maps embed) |
| `catering.html` | Logo replacement (header + footer) |
| `css/style.css` | Popular Picks grid, About image CSS, Brand logo CSS, Italian tricolor classes, Horizontal overflow prevention, Loading overlay styles, Carousel overflow fix |
| `js/menu-page.js` | Text-only menu renderer restored, scroll-reveal removed, tricolor category headings |
| `CLAUDE_CODE_BLUEPRINT.md` | This document |

---

## Fix 1 — Popular Picks (Homepage)

### Problem
The Popular Picks section was blank because:
- `reveal-ready` class set `opacity: 0` on cards
- Scroll-reveal IntersectionObserver wasn't triggering reliably
- Inline script used `reveal-ready` + transition delays

### Fix Applied
1. **HTML**: Removed `reveal-ready` class from `.section.popular` and `.section-header`
2. **Inline script**: Removed `reveal-ready` class and `transition-delay` from card markup
3. **CSS**: Added `.popular-grid > *` override forcing `opacity: 1`, `visibility: visible`
4. **CSS**: Responsive grid — 3-col (≥900px), 2-col (600–900px), 1-col (<600px)

### Images Used (verified in repo)
- `images/margherita.webp` — Margherita Pizza
- `images/burger.webp` — Mexican Smash Burger
- `images/fusion-pizza.webp` — La Mexicana
- `images/pasta.webp` — Build Your Own Pasta
- `images/sandwich.webp` — Chorizo Sandwich
- `images/nutella-pizza.webp` — Nutella Pizza

### Key CSS
```css
.popular-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  width: 100%;
}
.popular-grid > * {
  min-width: 0;
  opacity: 1;
  visibility: visible;
}
```

---

## Fix 2 — Text-Only Menu Page

### Problem
The Menu page showed heading/category nav but no food items because:
- `menu-page.js` added `reveal-ready` class + `opacity: 0` on menu sections/items
- `switchCategory()` had complex smooth-scroll logic that could break rendering
- New design introduced food photographs not in original design

### Fix Applied
1. **`js/menu-page.js`**: Restored working text-only renderer from commit `97dfb58`
   - Removed `reveal-ready` from all sections, items, titles
   - Removed transition delays from menu items
   - Simplified `switchCategory()` (mobile scroll only, no sticky-header offset logic)
   - Removed `index` parameter from `renderMenuSection`/`renderItemGrid`
2. **`menu.html`**: Added Italian tricolor heading:
   ```html
   <h1 class="menu-title">
     <span class="italian-green">Our</span>
     <span class="italian-white">Me</span><span class="italian-red">nu</span>
   </h1>
   ```
3. **CSS**: Added `.italian-green` (#35b975), `.italian-white` (#ffffff), `.italian-red` (#ff5555)
4. **CSS**: Category heading colors via `--section-heading-color` custom property

### Categories Preserved
Pizzas, Pasta, Sandwiches, Wings, Sides & Specials, Desserts

---

## Fix 3 — Official Logo

### Problem
Green circular pizza emoji (`🍕`) was used as the logo instead of the official brand logo.

### Fix Applied
1. Replaced `<span class="logo-icon">🍕</span>` with:
   ```html
   <img src="images/oui-chef-pizza-logo.webp" alt="Oui Chef Pizza logo" class="brand-logo" width="58" height="58">
   ```
2. Applied across all 4 HTML files in both header and footer
3. Added `.brand-logo` CSS:
   ```css
   .brand-logo {
     display: block;
     width: 58px;
     height: 58px;
     object-fit: contain;
     flex-shrink: 0;
     background: transparent;
   }
   @media (max-width: 600px) {
     .brand-logo { width: 46px; height: 46px; }
   }
   ```

### Locations Updated
- `index.html` — header + footer
- `menu.html` — header + footer
- `contact.html` — header + footer
- `catering.html` — header + footer

---

## Fix 4 — About Us Photograph

### Problem
The About section photo was cropped (faces cut off) due to:
- `aspect-ratio: 4/3` forcing fixed dimensions
- `object-fit: cover` cropping edges
- Absolute positioning overlay

### Fix Applied
1. **HTML**: Simplified to plain `` inside `.about-image` (removed placeholder SVG/span wrapper)
2. **CSS**: Replaced `.about-image` with:
   ```css
   .about-image {
     width: 100%;
     min-width: 0;
     height: auto;
     overflow: hidden;
     border-radius: 14px;
     background: #202020;
   }
   .about-image img {
     display: block;
     width: 100%;
     height: auto;
     max-height: 600px;
     object-fit: contain;
     object-position: center;
     border-radius: 14px;
   }
   ```
3. **Layout**: Desktop — image left, text right (`grid-template-columns: 1fr 1fr` at 768px+). Mobile — stacked (`1fr 1fr` → `1fr`).

### Image Used
- `images/oui-chef-pizza-team.webp` (existing file in repo)

---

## Fix 5 — Location & Map

### Problem
The map placeholder showed overlapping/clipped instructional text with a broken SVG placeholder.

### Fix Applied
1. Replaced `.map-placeholder` div with clickable map link:
   ```html
   <a class="location-map-link" href="https://www.google.com/maps/search/?api=1&query=316+20th+Street+Carlstadt+NJ+07072" target="_blank" rel="noopener noreferrer" aria-label="Open Oui Chef Pizza location in Google Maps">
     <img src="images/oui-chef-pizza-map.webp" alt="Map showing..." class="location-map-image" loading="lazy">
   </a>
   ```
2. Applied in both `index.html` (Hours & Location section) and `contact.html` (Location card)
3. Preserved existing "Open in Google Maps" button and business address
4. Added CSS `.location-map-link` / `.location-map-image` classes

### Image Used
- `images/oui-chef-pizza-map.webp`

---

## Fix 6 — Horizontal Overflow Prevention

### Problem
Unwanted horizontal scrolling on the website.

### Fix Applied
Added CSS preventing overflow on all major layout containers:
```css
.container, .section, .hero, .about-grid, .popular-grid,
.hours-location-grid, .contact-grid, .menu-grid, .pasta-options,
.catering-pizza-grid, .catering-desserts, .pasta-tray-options,
.category-list, .footer-grid, .social-links, .hero-cta-group,
.hero-info, .about-highlights, .catering-booking-buttons,
.mobile-nav-cta, .contact-social, .reviews-controls {
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
}
```
Also added `min-width: 0` to grid/flex children and `max-width: 100%` / `height: auto` to media elements.

**Carousel fix**: Removed `.review-track` and `.review-group` from the overflow list so the review carousel can scroll horizontally.

---

## Fix 7 — Premium Loading Screen

### Problem
No loading feedback on initial page visit; users saw unstyled content flash.

### Fix Applied

**HTML** (in `index.html`, after `<body>`):
```html
<div id="loading-overlay" class="loading-overlay" role="status" aria-label="Loading" aria-live="polite">
  <div class="loading-content">
    <div class="loading-ring" aria-hidden="true">
      <div class="loading-ring-segment loading-ring-green"></div>
      <div class="loading-ring-segment loading-ring-white"></div>
      <div class="loading-ring-segment loading-ring-red"></div>
    </div>
    <div class="loading-logo">
      <img src="images/oui-chef-pizza-logo.webp" alt="Oui Chef Pizza" width="120" height="120" loading="eager">
    </div>
    <p class="loading-title">LOADING...</p>
    <p class="loading-catchphrase">Italian roots. Mexican soul.</p>
    <div class="loading-bar" aria-hidden="true">
      <div class="loading-bar-fill"></div>
    </div>
  </div>
</div>
```

**CSS**: Full-screen charcoal background, rotating tricolor ring, pulsing logo, distressed heading font ("Rubik Dirt"), animated Italian tricolor progress bar.

**JavaScript**:
- `sessionStorage['oui-chef-loaded']` prevents replay on navigation between pages
- 2.5s maximum timeout (never blocks permanently)
- 500ms fade-out transition
- Hidden by default (`display: none`), shown only when JS executes (graceful if JS fails)
- 5s hard fallback timeout
- Respects `prefers-reduced-motion` (disables all animations)

---

## Missing Assets (Reported — Not Created as Broken References)

These files were referenced in code but did not exist at time of writing. If uploaded to `images/`, update the HTML `src` accordingly:

| File | Used For | Current Fallback |
|------|----------|-----------------|
| `images/oui-chef-pizza-logo-transparent.webp` | Loading screen + nav logo | `oui-chef-pizza-logo.webp` |
| `images/oui-chef-pizza-logo.webp` | Nav + footer logo | `oui-chef-pizza-logo.webp` ✅ (now exists) |
| `images/oui-chef-pizza-map.webp` | Location map | `oui-chef-pizza-map.webp` ✅ (now exists) |
| `images/oui-chef-pizza-team-full.webp` | About photo (uncropped) | `oui-chef-pizza-team.webp` |

---

## Preserved (Not Modified)

Per restrictions, the following were left untouched:
- Hero photograph (`images/oui-chef-pizza-truck.webp`)
- Customer reviews carousel (3 rows, alternating directions, pause/resume, manual drag)
- Contact information, phone, email, hours
- Social media links (Instagram, TikTok, Facebook, Linktree)
- Footer
- Catering page (hidden with `noindex` + Coming Soon)
- Scroll-reveal animations on hero/about sections only (not Popular Picks or Menu)

---

## Quick Re-apply Checklist

If you need to re-apply or reproduce these changes:

1. **Clone repo**: `git clone https://github.com/El-Lokeyo/OuiChefPizza.git`
2. **Checkout main**: `git checkout main`
3. **Apply CSS changes** to `css/style.css`:
   - Popular Picks grid + overrides
   - About image `object-fit: contain`
   - `.brand-logo` class
   - Italian tricolor color classes
   - Horizontal overflow prevention
   - Loading overlay styles
   - Remove carousel from overflow list
4. **Apply JS changes** to `js/menu-page.js`:
   - Restore text-only renderer (no `reveal-ready`, no transition delays)
   - Simplified `switchCategory()`
   - Tricolor `--section-heading-color`
5. **Update HTML files** (`index.html`, `menu.html`, `contact.html`, `catering.html`):
   - Replace emoji logo with `.brand-logo`
   - Popular Picks: remove `reveal-ready`, use actual image files
   - About: simplify to `` with `object-fit: contain`
   - Location: clickable map link or iframe
   - Menu: Italian tricolor heading spans
   - Add loading overlay (index.html only, or all pages)
6. **Add loading overlay JS** to `index.html` (sessionStorage + timeout logic)
7. **Test**: Verify no console errors, all images load, carousel works, no horizontal overflow
8. **Commit & push**: `git add -A && git commit -m "..." && git push origin main`

---

## Testing Checklist (Final Verification)

- [ ] Six Popular Picks cards visible with photographs
- [ ] All six Popular Picks images return 200 (no 404)
- [ ] All menu categories display food items (text-only)
- [ ] No food photographs on Menu page
- [ ] Official logo loads in header and footer on all pages
- [ ] Italian tricolor heading renders (green/white/red)
- [ ] About photo displays all faces (not cropped)
- [ ] Location map loads and opens Google Maps when clicked
- [ ] No placeholder instructional text visible
- [ ] Customer review carousel still functions (3 rows, pause/resume)
- [ ] No JavaScript console errors
- [ ] No broken image links
- [ ] No horizontal page overflow
- [ ] Works on desktop, tablet, mobile
- [ ] Loading overlay shows on first visit, not on navigation
- [ ] Loading overlay hides within 2.5s max

---

*Generated from session work on Oui Chef Pizza website repairs (Dec 2026).*
