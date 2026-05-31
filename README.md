# PixelVault — Premium Image Gallery

A production-ready, premium image gallery built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, zero dependencies.

---

## ✨ Features

### Core
- ✅ Responsive masonry-style CSS Grid gallery
- ✅ Category-based filtering (Nature, Animals, Travel, Technology, Architecture)
- ✅ Live search by title or category
- ✅ Previous / Next navigation
- ✅ Full-screen lightbox mode
- ✅ Hover animations on all images
- ✅ Smooth transitions throughout

### Modern UI/UX
- ✅ Dark / Light mode toggle (persisted in `localStorage`)
- ✅ Glassmorphism design elements
- ✅ Premium Outfit + DM Sans typography
- ✅ Animated hero section with floating blobs
- ✅ Professional skeleton + progress-bar preloader
- ✅ Sticky glassmorphic navbar

### Enhanced Gallery
- ✅ Masonry-style image layout (CSS `columns`)
- ✅ Animated category filter pills
- ✅ Real-time search
- ✅ Favorite / Like button (persisted in `localStorage`)
- ✅ Image info overlay on hover
- ✅ Download image button
- ✅ Skeleton loading per card
- ✅ Lazy loading via `IntersectionObserver`

### Premium Lightbox
- ✅ Keyboard navigation (`←` `→` `Esc` `Space`)
- ✅ Mouse-wheel image switching
- ✅ Touch swipe support on mobile
- ✅ Smooth directional slide transitions
- ✅ Image counter (e.g. `5 / 17`)
- ✅ Auto-slideshow with animated progress bar
- ✅ Favorite & Download inside lightbox

### Professional Extras
- ✅ Animated statistics counter section
- ✅ Featured collections section
- ✅ Recent uploads section
- ✅ Back-to-top button
- ✅ Footer with social links & category quick-links
- ✅ Responsive hamburger menu
- ✅ Scroll-reveal animations (IntersectionObserver)
- ✅ Pagination with dot indicators

### Accessibility
- ✅ Semantic HTML5 (`article`, `nav`, `header`, `main`, `footer`, `section`)
- ✅ Full ARIA labels and roles
- ✅ Full keyboard accessibility
- ✅ `aria-live` regions for dynamic content
- ✅ Accessible color contrast

---

## 📁 Folder Structure

```
image-gallery/
│
├── index.html              # Main HTML (semantic, SEO-optimised)
├── style.css               # Complete design system (no Bootstrap)
├── script.js               # Vanilla JS application logic
├── images/
│   ├── nature/
│   │   ├── forest-sunrise.png
│   │   ├── lavender-fields.png
│   │   ├── mountain-lake.png
│   │   └── aurora-borealis.png
│   ├── animals/
│   │   ├── bengal-tiger.png
│   │   ├── white-swan.png
│   │   ├── macaw-parrot.png
│   │   └── humpback-whale.png
│   ├── travel/
│   │   ├── santorini.png
│   │   ├── tokyo-night.png
│   │   └── machu-picchu.png
│   ├── technology/
│   │   ├── data-center.png
│   │   ├── circuit-board.png
│   │   └── ai-robot.png
│   └── architecture/
│       ├── glass-skyscraper.png
│       ├── modern-library.png
│       └── gothic-cathedral.png
└── README.md
```

---

## 🚀 How to Run

### Locally
Simply open `index.html` in any modern browser — no build step required.

```bash
# With VS Code Live Server (recommended)
Right-click index.html → Open with Live Server

# With Python
python -m http.server 8080
# Then visit http://localhost:8080
```

### GitHub Pages
1. Push the entire `image-gallery/` folder to a GitHub repository.
2. Go to **Settings → Pages → Source → main branch / root**.
3. Your gallery will be live at `https://<username>.github.io/<repo>/`.

---

## 🛠️ Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Structure   | HTML5 (semantic)                    |
| Styling     | CSS3 — custom properties, Grid, columns masonry, animations |
| Logic       | Vanilla JavaScript (ES2020, no frameworks) |
| Fonts       | Google Fonts — Outfit + DM Sans     |
| Images      | AI-generated (AI Image Generator)   |

---

## ⌨️ Keyboard Shortcuts

| Key         | Action                  |
|-------------|-------------------------|
| `←`         | Previous image          |
| `→`         | Next image              |
| `Esc`       | Close lightbox          |
| `Space`     | Toggle slideshow        |
| `Tab`       | Navigate focusable elements |

---

## 📝 Code Highlights

- **Zero dependencies** — no jQuery, no lodash, no Bootstrap
- **Intersection Observer** for lazy loading, scroll-reveal, and stat counters
- **localStorage** for theme and favorites persistence
- **CSS Custom Properties** for instant theme switching
- **Debounced search** for smooth real-time filtering
- **Touch swipe** implemented with native touch events
- **Accessible focus management** inside the lightbox modal

---

*Crafted with ❤️ for visual storytelling.*
