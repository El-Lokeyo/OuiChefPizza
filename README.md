# Oui Chef Pizza — Static Website

A mobile-first, accessible static website for **Oui Chef Pizza**, a food truck at Bolero's Brewery in Carlstadt, NJ. Built with plain HTML, CSS, and vanilla JavaScript — no build step, no frameworks. Easy to host anywhere (Netlify, GitHub Pages, Vercel, Apache, Nginx, etc.).

---

## 📁 File Structure

```
ouichefpizza/
├── index.html          # Home page
├── menu.html           # Regular menu page
├── catering.html       # Catering menu page
├── contact.html        # Contact page
├── favicon.ico         # Oui Chef Pizza logo tab icon (PNG versions in images/)
├── css/
│   └── style.css       # All styles (mobile-first, responsive)
├── js/
│   ├── menu.js         # Regular menu data (edit this to change items/prices)
│   ├── catering.js     # Catering menu data (edit this for catering)
│   ├── main.js         # Shared functionality (nav, sticky call, lazy load)
│   ├── menu-page.js    # Renders regular menu from menu.js
│   └── catering-page.js# Renders catering menu from catering.js
├── images/
│   ├── hero-placeholder.svg      # Hero background placeholder
│   ├── about-placeholder.svg     # About section placeholder
│   ├── menu-placeholder.svg      # Menu item placeholder
│   └── map-placeholder.svg       # Contact map placeholder
└── README.md           # This file
```

---

## 🎨 Design System

### Colors (from logo)
| Name | Hex | Usage |
|------|-----|-------|
| Italian Green | `#009245` | Primary CTAs, accents, active states |
| Italian Green Dark | `#007035` | Hover states |
| Italian Red | `#CE2B37` | Secondary CTAs, alerts |
| Italian Red Dark | `#A0202A` | Hover states |
| White | `#FFFFFF` | Headings, primary text |
| Cream | `#f5f0e8` | Body text |
| Cream Muted | `#d4c9b8` | Secondary text |
| Chalkboard | `#1a1a1a` | Page background |
| Chalkboard Light | `#2a2a2a` | Card backgrounds |

### Typography
- **Display/Headings**: `Rubik Dirt` (Google Fonts) → fallback: `Permanent Marker` → `Kalam` → `cursive`
- **Body/UI**: `Inter` (Google Fonts) → fallback: `DM Sans` → system UI stack

### Spacing Scale
`--space-xs: 0.25rem`, `--space-sm: 0.5rem`, `--space-md: 1rem`, `--space-lg: 1.5rem`, `--space-xl: 2rem`, `--space-2xl: 3rem`, `--space-3xl: 4rem`

---

## ✏️ How to Edit Menu Data

### Regular Menu (`js/menu.js`)
Edit the `MENU_DATA` object. Each category has:
- `title` — section heading
- `taxNote` — shown once per section (e.g., "Prices plus tax")
- `items` — array of objects with `name`, `price`, `description`
- Special categories: `pasta` (has `pastas`, `sauces`, `toppings` arrays), `sides` (has `note` for rotation disclaimer)

**Example — Change a pizza price:**
```js
{
  name: "Margherita",
  price: 16,        // was 15
  description: "..."
}
```

**Example — Add a new sandwich:**
```js
sandwiches: {
  items: [
    // ... existing items
    {
      name: "New Sandwich",
      price: 17,
      description: "Description here"
    }
  ]
}
```

### Catering Menu (`js/catering.js`)
Edit the `CATERING_DATA` object. Sections:
- `intro` — intro paragraph
- `diningPackage` / `pizzaPackage` — package details with `price`, `details[]`, `note`
- `pizzaOptions` — array of 16 catering pizzas with `name`, `description`
- `desserts` — catering desserts
- `pastaTrays` — tray options with `pastas`, `sauces`, `toppings`, `toppingsNote`
- `caesarSalad` — price and description
- `cta` — booking buttons config (phone, email, subject, prefilled body)

**Example — Change Dining Package price:**
```js
diningPackage: {
  price: 1500,  // was 1400
  // ...
}
```

---

## 📸 How to Add Real Photos

**Current state:** All images are SVG placeholders in `/images/`.

**To replace with real photos:**
1. Add your optimized images (WebP recommended, JPG/PNG fallback) to `/images/`
2. Update the HTML `src` attributes or CSS `background-image` URLs

### Where photos are used:

| Page | Location | Current Placeholder | Recommended Size |
|------|----------|---------------------|------------------|
| Home | Hero background | `hero-placeholder.svg` | 1200×800px |
| Home | About section | `about-placeholder.svg` | 800×600px |
| Home | Popular cards | `menu-placeholder.svg` | 400×300px each |
| Menu | (Optional) Item photos | None yet | 400×300px |
| Catering | (Optional) Package photos | None yet | 800×600px |
| Contact | Map | `map-placeholder.svg` | 800×450px or Google Maps embed |

### Quick swap example (Home hero):
```html
<!-- In index.html, replace: -->
<div class="hero-bg" aria-hidden="true"></div>
<!-- With: -->
<div class="hero-bg" aria-hidden="true" style="background-image: url('images/hero-real.webp');"></div>
```

Or in CSS (`css/style.css`):
```css
.hero-bg {
  background-image: url('../images/hero-real.webp');
}
```

**Tip:** Use `<picture>` with WebP + JPEG fallback for best performance:
```html
<picture>
  <source srcset="images/hero-real.webp" type="image/webp">
  <img src="images/hero-real.jpg" alt="Oui Chef Pizza truck at Bolero's Brewery" width="1200" height="800">
</picture>
```

---

## 🚀 Deployment

### Netlify (Recommended)
1. Push this folder to a Git repo (GitHub, GitLab, Bitbucket)
2. Go to [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import an existing project"
3. Connect your repo
4. Build settings: **Leave empty** (no build command, no publish directory — it's all static)
5. Deploy!

### GitHub Pages
1. Push to a GitHub repo
2. Settings → Pages → Source: "Deploy from a branch" → `main` / `root`
3. Site lives at `https://<username>.github.io/<repo>/`

### Vercel
1. `npm i -g vercel` then `vercel` in this folder
2. Or import via [vercel.com](https://vercel.com)

### Any Static Host (Apache, Nginx, cPanel, Firebase, Cloudflare Pages, etc.)
Just upload the entire `ouichefpizza/` folder contents to your web root.

---

## ✅ Items to Confirm with Owner

These are flagged in the code with `<!-- CONFIRM WITH OWNER: ... -->` comments:

1. **Opening hours** — Currently: Tue–Thu & Sun, 2–10 PM (in `index.html`, `contact.html`, JSON-LD)
2. **Uber Eats link** — Placeholder in `contact.html` and `index.html` footer
3. **Chalkboard sides rotation** — Which "Sides & Specials" are permanent vs. rotating? (in `js/menu.js` and `menu.html`)
4. **Catering pasta shapes** — Dining Package lists *fettuccine*; Pasta Trays list *linguine*. Which is correct? (in `js/catering.js`)
5. **Real photos & founder story** — Owner may want to add photos, a bio, or "our story" section later
6. **Apple touch icon** — Add `images/apple-touch-icon.png` (180×180px) for iOS home screen

---

## ♿ Accessibility Features

- Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`, `address`)
- Skip link for keyboard users
- ARIA labels, roles, and `aria-current` on active nav
- Focus-visible outlines (green)
- Sufficient color contrast (WCAG AA on chalkboard background)
- `alt` text on all meaningful images; decorative images have `alt=""` or `aria-hidden="true"`
- Keyboard-navigable category tabs on Menu page
- Mobile tap targets ≥ 44×44px
- `prefers-reduced-motion` support
- `prefers-contrast: high` support
- Responsive text scaling with `clamp()`

---

## 🔧 Customization Tips

### Change Fonts
Edit the Google Fonts `<link>` in each HTML file and update `--font-display` / `--font-body` in `css/style.css`.

### Change Colors
Modify the `:root` custom properties at the top of `css/style.css`.

### Add a New Page
1. Copy an existing `.html` file
2. Update `<title>`, meta tags, JSON-LD, and content
3. Add link in `nav` (desktop + mobile) and footer on all pages

### Add Menu Item Photos
In `js/menu.js`, add `image: 'images/my-photo.webp'` to any item, then update `menu-page.js` to render `<img>` in the card.

---

## 📄 License

This project is for Oui Chef Pizza. Feel free to adapt for your own food truck!

---

## 🆘 Need Help?

- **Menu not updating?** Check browser cache; `menu.js` / `catering.js` must load before the renderer scripts
- **Mobile nav not working?** Ensure `main.js` loads on all pages
- **Fonts not loading?** Check network tab for Google Fonts requests; fallback fonts will show if blocked
- **Sticky call button missing?** It only shows on mobile (<768px) after scrolling past the header

---

*Built with ❤️ for the Oui Chef Pizza team. Last updated: 2025.*