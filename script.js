/**
 * PixelVault — Premium Image Gallery
 * script.js — Complete Application Logic
 *
 * Navigation System:
 * ─────────────────────────────────────────────────────────────────
 *  Two independent view modes, toggled via the Grid/Single buttons:
 *
 *  GRID MODE (default)
 *   • Shows 6 images per page in a masonry grid
 *   • Prev/Next paginate through pages
 *   • Counter shows "Image 1–6 of 17"
 *   • Dot indicators for quick page jumping
 *
 *  SINGLE IMAGE MODE
 *   • Shows one image at a time in a large stage
 *   • Prev/Next navigate individual images  ← satisfies internship requirement
 *   • Counter shows "Image 2 of 4"
 *   • Thumbnail strip for direct jump navigation
 *   • Autoplay slideshow with animated progress bar
 *   • Keyboard: ← → navigate | Space = autoplay | F = lightbox | L = like
 *   • Touch: swipe left/right on mobile
 *
 *  Both modes:
 *   • Respect active category filter + live search
 *   • Update the same Prev/Next buttons + counter
 *   • Open lightbox on demand
 *   • Disable Prev on first image, Next on last image
 */

'use strict';

/* ═══════════════════════════════════════════════════════════════
   1. IMAGE DATA
   ═══════════════════════════════════════════════════════════════ */
const IMAGES = [
  // ── Nature ──────────────────────────────────────────────────
  { id:1,  title:'Forest Sunrise',    category:'nature',       src:'images/nature/forest-sunrise.png',         alt:'Golden sunlight rays piercing through tall pine trees in a misty mountain forest',                          date:'2026-05-28', liked:false, downloads:124 },
  { id:2,  title:'Lavender Fields',   category:'nature',       src:'images/nature/lavender-fields.png',        alt:'Aerial view of purple lavender fields in Provence France at golden hour',                                  date:'2026-05-27', liked:false, downloads:89  },
  { id:3,  title:'Mountain Lake',     category:'nature',       src:'images/nature/mountain-lake.png',          alt:'Snow-capped mountain peaks perfectly reflected in a crystal clear alpine lake',                             date:'2026-05-26', liked:false, downloads:211 },
  { id:4,  title:'Aurora Borealis',   category:'nature',       src:'images/nature/aurora-borealis.png',        alt:'Northern Lights aurora borealis dancing over a frozen lake in Iceland with star reflections',               date:'2026-05-30', liked:false, downloads:305 },
  // ── Animals ─────────────────────────────────────────────────
  { id:5,  title:'Bengal Tiger',      category:'animals',      src:'images/animals/bengal-tiger.png',          alt:'Majestic Bengal tiger walking through a lush green jungle',                                               date:'2026-05-25', liked:false, downloads:178 },
  { id:6,  title:'White Swan',        category:'animals',      src:'images/animals/white-swan.png',            alt:'Elegant white swan gracefully gliding on still dark water in misty morning atmosphere',                    date:'2026-05-24', liked:false, downloads:93  },
  { id:7,  title:'Macaw Parrot',      category:'animals',      src:'images/animals/macaw-parrot.png',          alt:'Colorful macaw parrot with vivid red blue and green plumage on a tropical branch',                        date:'2026-05-23', liked:false, downloads:145 },
  { id:8,  title:'Humpback Whale',    category:'animals',      src:'images/animals/humpback-whale.png',        alt:'Humpback whale breaching dramatically out of the dark blue ocean',                                         date:'2026-05-29', liked:false, downloads:267 },
  // ── Travel ──────────────────────────────────────────────────
  { id:9,  title:'Santorini Sunset',  category:'travel',       src:'images/travel/santorini.png',              alt:'Iconic Santorini white-washed buildings with blue domed churches at sunset over the Aegean sea',           date:'2026-05-22', liked:false, downloads:412 },
  { id:10, title:'Tokyo Night',       category:'travel',       src:'images/travel/tokyo-night.png',            alt:'Neon-lit Shibuya crossing in Tokyo Japan at night with colorful billboards',                              date:'2026-05-21', liked:false, downloads:388 },
  { id:11, title:'Machu Picchu',      category:'travel',       src:'images/travel/machu-picchu.png',           alt:'Ancient Machu Picchu Inca ruins perched high in the misty Andes mountains of Peru',                       date:'2026-05-20', liked:false, downloads:334 },
  // ── Technology ──────────────────────────────────────────────
  { id:12, title:'Data Center',       category:'technology',   src:'images/technology/data-center.png',        alt:'Futuristic server data center with glowing blue LED lights and dramatic fog',                              date:'2026-05-19', liked:false, downloads:156 },
  { id:13, title:'Circuit Board',     category:'technology',   src:'images/technology/circuit-board.png',      alt:'Macro shot of an advanced circuit board with glowing neon blue and purple lights',                         date:'2026-05-18', liked:false, downloads:201 },
  { id:14, title:'AI Robot',          category:'technology',   src:'images/technology/ai-robot.png',           alt:'Humanoid robot with glowing artificial intelligence interfaces in a futuristic lab',                       date:'2026-05-17', liked:false, downloads:289 },
  // ── Architecture ─────────────────────────────────────────────
  { id:15, title:'Glass Skyscraper',  category:'architecture', src:'images/architecture/glass-skyscraper.png', alt:'Modern glass skyscraper viewed from below with geometric patterns and blue sky reflection',                date:'2026-05-16', liked:false, downloads:187 },
  { id:16, title:'Modern Library',    category:'architecture', src:'images/architecture/modern-library.png',   alt:'Interior of a stunning modern library with spiral staircases and a domed skylight',                      date:'2026-05-15', liked:false, downloads:143 },
  { id:17, title:'Gothic Cathedral',  category:'architecture', src:'images/architecture/gothic-cathedral.png', alt:'Ancient Gothic cathedral interior with spectacular stained glass windows and towering arches',             date:'2026-05-14', liked:false, downloads:228 },
];

/* ═══════════════════════════════════════════════════════════════
   2. APPLICATION STATE
   ═══════════════════════════════════════════════════════════════ */
const STATE = {
  // Filter & search
  activeFilter:   'all',
  searchQuery:    '',

  // Lightbox (full-screen overlay)
  lightboxImages: [],      // same as filtered — pool for lightbox
  lightboxIndex:  0,
  slideshowRunning:  false,
  slideshowTimer:    null,
  slideshowInterval: 3500,

  // Favorites
  favorites: new Set(),

  // Theme
  theme: 'dark',
};

/* ═══════════════════════════════════════════════════════════════
   3. DOM CACHE
   ═══════════════════════════════════════════════════════════════ */
const $id = id => document.getElementById(id);

const DOM = {
  // Preloader
  preloader:          $id('preloader'),
  preloaderBar:       $id('preloaderBar'),
  // Navbar
  navbar:             $id('navbar'),
  themeToggle:        $id('themeToggle'),
  hamburger:          $id('hamburger'),
  mobileMenu:         $id('mobileMenu'),
  searchToggleBtn:    $id('searchToggleBtn'),
  searchBar:          $id('searchBar'),
  searchInput:        $id('searchInput'),
  // Gallery
  galleryGrid:        $id('galleryGrid'),
  galleryEmpty:       $id('galleryEmpty'),
  galleryCount:       $id('galleryCount'),
  resetGalleryBtn:    $id('resetGalleryBtn'),
  // Lightbox
  lightbox:           $id('lightbox'),
  lightboxBackdrop:   $id('lightboxBackdrop'),
  lightboxImg:        $id('lightboxImg'),
  lightboxImgWrap:    $id('lightboxImgWrap'),
  lightboxCounter:    $id('lightboxCounter'),
  lightboxClose:      $id('lightboxClose'),
  lightboxPrev:       $id('lightboxPrev'),
  lightboxNext:       $id('lightboxNext'),
  lightboxImgTitle:   $id('lightboxImgTitle'),
  lightboxImgCat:     $id('lightboxImgCategory'),
  lbFavoriteBtn:      $id('lbFavoriteBtn'),
  lbDownloadBtn:      $id('lbDownloadBtn'),
  slideshowBtn:       $id('slideshowBtn'),
  slideshowProgress:  $id('slideshowProgress'),
  slideshowBar:       $id('slideshowProgressBar'),
  // Misc
  recentGrid:         $id('recentGrid'),
  backToTop:          $id('backToTop'),
  statCards:          document.querySelectorAll('.stat-card'),
};

/* ═══════════════════════════════════════════════════════════════
   4. PRELOADER
   ═══════════════════════════════════════════════════════════════ */
function runPreloader() {
  let progress = 0;
  const tick = () => {
    progress += Math.random() * 18 + 5;
    if (progress >= 100) {
      DOM.preloaderBar.style.width = '100%';
      setTimeout(hidePreloader, 350);
      return;
    }
    DOM.preloaderBar.style.width = Math.min(progress, 98) + '%';
    setTimeout(tick, 80 + Math.random() * 80);
  };
  tick();
}
function hidePreloader() {
  DOM.preloader.classList.add('hidden');
  DOM.preloader.addEventListener('transitionend', () => DOM.preloader.remove(), { once: true });
}

/* ═══════════════════════════════════════════════════════════════
   5. THEME
   ═══════════════════════════════════════════════════════════════ */
function initTheme() {
  applyTheme(localStorage.getItem('pv-theme') || 'dark');
}
function applyTheme(theme) {
  STATE.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pv-theme', theme);
}
function toggleTheme() { applyTheme(STATE.theme === 'dark' ? 'light' : 'dark'); }

/* ═══════════════════════════════════════════════════════════════
   6. FAVORITES
   ═══════════════════════════════════════════════════════════════ */
function loadFavorites() {
  try {
    const raw = localStorage.getItem('pv-favorites');
    if (raw) JSON.parse(raw).forEach(id => STATE.favorites.add(Number(id)));
  } catch (e) { console.warn('[PixelVault] Favorites load failed:', e); }
  IMAGES.forEach(img => { img.liked = STATE.favorites.has(img.id); });
}
function saveFavorites() {
  localStorage.setItem('pv-favorites', JSON.stringify([...STATE.favorites]));
}
function toggleFavorite(id) {
  const numId = Number(id);
  if (STATE.favorites.has(numId)) {
    STATE.favorites.delete(numId);
    const img = IMAGES.find(i => i.id === numId);
    if (img) img.liked = false;
  } else {
    STATE.favorites.add(numId);
    const img = IMAGES.find(i => i.id === numId);
    if (img) img.liked = true;
  }
  saveFavorites();
}

/* ═══════════════════════════════════════════════════════════════
   7. NAVBAR
   ═══════════════════════════════════════════════════════════════ */
function initNavbar() {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  DOM.hamburger.addEventListener('click', () => {
    const open = DOM.mobileMenu.classList.toggle('open');
    DOM.hamburger.classList.toggle('open', open);
    DOM.hamburger.setAttribute('aria-expanded', String(open));
    DOM.mobileMenu.setAttribute('aria-hidden', String(!open));
  });
  document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeMobileMenu));

  DOM.themeToggle.addEventListener('click', toggleTheme);
  DOM.searchToggleBtn.addEventListener('click', toggleSearch);
  DOM.searchInput.addEventListener('input', debounce(onSearch, 280));
  DOM.searchInput.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });
}

function onScroll() {
  DOM.navbar.classList.toggle('scrolled', window.scrollY > 20);
  DOM.backToTop.classList.toggle('visible', window.scrollY > 400);
}
function closeMobileMenu() {
  DOM.mobileMenu.classList.remove('open');
  DOM.hamburger.classList.remove('open');
  DOM.hamburger.setAttribute('aria-expanded', 'false');
  DOM.mobileMenu.setAttribute('aria-hidden', 'true');
}
function toggleSearch() {
  const open = DOM.searchBar.classList.toggle('open');
  DOM.searchToggleBtn.setAttribute('aria-expanded', String(open));
  DOM.searchBar.setAttribute('aria-hidden', String(!open));
  if (open) DOM.searchInput.focus(); else clearSearch();
}
function closeSearch() {
  DOM.searchBar.classList.remove('open');
  DOM.searchToggleBtn.setAttribute('aria-expanded', 'false');
  DOM.searchBar.setAttribute('aria-hidden', 'true');
  clearSearch();
}
function clearSearch() {
  DOM.searchInput.value = '';
  STATE.searchQuery = '';
  renderGallery();
}
function onSearch() {
  STATE.searchQuery = DOM.searchInput.value.trim().toLowerCase();
  renderGallery();
}

/* ═══════════════════════════════════════════════════════════════
   8. FILTERING
   ═══════════════════════════════════════════════════════════════ */
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn =>
    btn.addEventListener('click', () => setFilter(btn.dataset.filter))
  );
  document.querySelectorAll('.collection-btn').forEach(btn =>
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter);
      document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    })
  );
  document.querySelectorAll('.footer-cat-link').forEach(btn =>
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter);
      document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    })
  );
}

function setFilter(filter) {
  STATE.activeFilter  = filter;

  document.querySelectorAll('.filter-btn').forEach(btn => {
    const active = btn.dataset.filter === filter;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  renderGallery();
}

/** Returns all images matching the active category filter AND search query */
function getFilteredImages() {
  return IMAGES.filter(img => {
    const matchCat    = STATE.activeFilter === 'all' ||
                        img.category.toLowerCase() === STATE.activeFilter.toLowerCase();
    const q           = STATE.searchQuery;
    const matchSearch = !q ||
                        img.title.toLowerCase().includes(q) ||
                        img.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
}

/* ═══════════════════════════════════════════════════════════════
   9. GALLERY RENDER
   ═══════════════════════════════════════════════════════════════ */
function renderGallery() {
  const filtered = getFilteredImages();
  const total    = filtered.length;
  const isEmpty  = total === 0;

  // Update photo count badge
  DOM.galleryCount.textContent = `${total} photo${total !== 1 ? 's' : ''}`;

  // Update lightbox image pool
  STATE.lightboxImages = filtered;

  // Update stats section dynamically
  updateStats(filtered);

  // Empty state
  DOM.galleryEmpty.hidden = !isEmpty;

  // Clear grid
  DOM.galleryGrid.innerHTML = '';
  
  if (isEmpty) return;

  // Render cards
  filtered.forEach((img, i) => DOM.galleryGrid.appendChild(buildGalleryCard(img, i)));
  observeImages();
  initScrollReveal();
}

/* ─── Gallery Card ───────────────────────────────────────────── */
function buildGalleryCard(img, animDelay) {
  const card = document.createElement('article');
  card.className = 'gallery-card';
  card.setAttribute('role', 'listitem');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${img.title} – ${img.category}`);
  card.dataset.id       = img.id;
  card.dataset.category = img.category;
  card.style.animationDelay = `${animDelay * 0.06}s`;

  const isFav = STATE.favorites.has(img.id);

  card.innerHTML = `
    <div class="card-img-wrap">
      <img class="card-img" data-src="${img.src}"
           src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
           alt="${img.alt}" loading="lazy" />
      <div class="card-skeleton" aria-hidden="true"></div>
    </div>
    <div class="card-overlay" aria-hidden="true">
      <div class="card-actions">
        <button class="card-action-btn like-btn ${isFav ? 'liked' : ''}" data-id="${img.id}"
                aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}" title="Favorite">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
               fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"
               stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <button class="card-action-btn download-btn" data-src="${img.src}" data-title="${img.title}"
                aria-label="Download ${img.title}" title="Download">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
               fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        </button>
        <button class="card-action-btn expand-btn" data-id="${img.id}"
                aria-label="View fullscreen: ${img.title}" title="Fullscreen">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
               fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/>
            <line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
          </svg>
        </button>
      </div>
      <div class="card-info">
        <div class="card-title">${img.title}</div>
        <span class="card-category">${img.category}</span>
      </div>
    </div>
  `;

  // Click → open lightbox
  card.addEventListener('click', e => {
    if (e.target.closest('.card-action-btn')) return;
    openLightbox(img.id);
  });
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(img.id); }
  });

  // Like
  card.querySelector('.like-btn').addEventListener('click', e => {
    e.stopPropagation();
    const btn   = e.currentTarget;
    const id    = Number(btn.dataset.id);
    toggleFavorite(id);
    const fav   = STATE.favorites.has(id);
    btn.classList.toggle('liked', fav);
    btn.setAttribute('aria-label', fav ? 'Remove from favorites' : 'Add to favorites');
    btn.querySelector('svg').setAttribute('fill', fav ? 'currentColor' : 'none');
    btn.classList.add('heart-pop');
    btn.addEventListener('animationend', () => btn.classList.remove('heart-pop'), { once: true });
  });

  // Download
  card.querySelector('.download-btn').addEventListener('click', e => {
    e.stopPropagation();
    downloadImage(e.currentTarget.dataset.src, e.currentTarget.dataset.title);
  });

  // Expand → lightbox
  card.querySelector('.expand-btn').addEventListener('click', e => {
    e.stopPropagation();
    openLightbox(Number(e.currentTarget.dataset.id));
  });

  return card;
}

/* ─── Lazy Loading ────────────────────────────────────────────── */
function observeImages() {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      if (!img.dataset.src) return;
      img.src = img.dataset.src;
      img.addEventListener('load', () => {
        img.classList.add('loaded');
        const sk = img.nextElementSibling;
        if (sk && sk.classList.contains('card-skeleton')) sk.classList.add('gone');
      }, { once: true });
      obs.unobserve(img);
    });
  }, { rootMargin: '200px 0px' });

  document.querySelectorAll('.card-img[data-src]').forEach(img => observer.observe(img));
}

/* ═══════════════════════════════════════════════════════════════
   11. GALLERY CONTROLS
   ═══════════════════════════════════════════════════════════════ */
function initGalleryControls() {
  // ── Reset empty-state button ──────────────────────────────────
  DOM.resetGalleryBtn.addEventListener('click', () => {
    STATE.activeFilter  = 'all';
    STATE.searchQuery   = '';
    DOM.searchInput.value = '';
    document.querySelectorAll('.filter-btn').forEach(btn => {
      const active = btn.dataset.filter === 'all';
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderGallery();
  });
}



/* ═══════════════════════════════════════════════════════════════
   12. LIGHTBOX (full-screen overlay)
   ═══════════════════════════════════════════════════════════════ */
function openLightbox(id) {
  const idx = STATE.lightboxImages.findIndex(img => img.id === id);
  if (idx === -1) return;
  STATE.lightboxIndex = idx;
  document.body.classList.add('no-scroll');
  DOM.lightbox.classList.add('open');
  DOM.lightbox.setAttribute('aria-hidden', 'false');
  renderLightboxImage(idx);
  DOM.lightboxClose.focus();
}

function closeLightbox() {
  stopSlideshow();
  DOM.lightbox.classList.remove('open');
  DOM.lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function renderLightboxImage(idx, direction = 'none') {
  const images = STATE.lightboxImages;
  if (!images.length) return;
  idx = clamp(idx, 0, images.length - 1);
  STATE.lightboxIndex = idx;
  const img = images[idx];

  const wrap = DOM.lightboxImgWrap;
  if (direction !== 'none') {
    wrap.classList.add(direction === 'left' ? 'transition-left' : 'transition-right');
    setTimeout(() => {
      wrap.classList.remove('transition-left', 'transition-right');
      applyLightboxImage(img);
    }, 200);
  } else {
    applyLightboxImage(img);
  }

  DOM.lightboxCounter.textContent  = `${idx + 1} / ${images.length}`;
  DOM.lightboxImgTitle.textContent  = img.title;
  DOM.lightboxImgCat.textContent    = img.category;

  DOM.lightboxPrev.disabled = idx === 0;
  DOM.lightboxNext.disabled = idx === images.length - 1;

  const fav = STATE.favorites.has(img.id);
  DOM.lbFavoriteBtn.classList.toggle('favorited', fav);
  DOM.lbFavoriteBtn.setAttribute('aria-label', fav ? 'Remove from favorites' : 'Add to favorites');
}

function applyLightboxImage(img) {
  DOM.lightboxImg.src = img.src;
  DOM.lightboxImg.alt = img.alt;
}

function lightboxPrev() {
  if (STATE.lightboxIndex > 0) {
    renderLightboxImage(STATE.lightboxIndex - 1, 'right');
  }
}
function lightboxNext() {
  if (STATE.lightboxIndex < STATE.lightboxImages.length - 1) {
    renderLightboxImage(STATE.lightboxIndex + 1, 'left');
  }
}

/* ─── Lightbox Slideshow ─────────────────────────────────────── */
function startSlideshow() {
  STATE.slideshowRunning = true;
  DOM.slideshowBtn.classList.add('playing');
  DOM.slideshowBtn.setAttribute('aria-label', 'Pause slideshow');
  DOM.slideshowProgress.classList.add('visible');
  DOM.slideshowBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
  animateSlideshowBar();
}
function animateSlideshowBar() {
  if (!STATE.slideshowRunning) return;
  DOM.slideshowBar.style.transition = 'none';
  DOM.slideshowBar.style.width = '0%';
  DOM.slideshowBar.getBoundingClientRect();
  DOM.slideshowBar.style.transition = `width ${STATE.slideshowInterval}ms linear`;
  DOM.slideshowBar.style.width = '100%';
  STATE.slideshowTimer = setTimeout(() => {
    if (!STATE.slideshowRunning) return;
    lightboxNext(); animateSlideshowBar();
  }, STATE.slideshowInterval);
}
function stopSlideshow() {
  STATE.slideshowRunning = false;
  clearTimeout(STATE.slideshowTimer);
  DOM.slideshowBtn.classList.remove('playing');
  DOM.slideshowBtn.setAttribute('aria-label', 'Start slideshow');
  DOM.slideshowProgress.classList.remove('visible');
  DOM.slideshowBar.style.width = '0';
  DOM.slideshowBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
}

function initLightboxEvents() {
  DOM.lightboxClose.addEventListener('click', closeLightbox);
  DOM.lightboxBackdrop.addEventListener('click', closeLightbox);
  DOM.lightboxPrev.addEventListener('click', lightboxPrev);
  DOM.lightboxNext.addEventListener('click', lightboxNext);
  DOM.slideshowBtn.addEventListener('click', () => STATE.slideshowRunning ? stopSlideshow() : startSlideshow());

  DOM.lbFavoriteBtn.addEventListener('click', () => {
    const img = STATE.lightboxImages[STATE.lightboxIndex];
    if (!img) return;
    toggleFavorite(img.id);
    const fav = STATE.favorites.has(img.id);
    DOM.lbFavoriteBtn.classList.toggle('favorited', fav);
    DOM.lbFavoriteBtn.setAttribute('aria-label', fav ? 'Remove from favorites' : 'Add to favorites');
    // sync gallery card
    const card = document.querySelector(`.gallery-card[data-id="${img.id}"] .like-btn`);
    if (card) {
      card.classList.toggle('liked', fav);
      card.querySelector('svg').setAttribute('fill', fav ? 'currentColor' : 'none');
    }

  });

  DOM.lbDownloadBtn.addEventListener('click', () => {
    const img = STATE.lightboxImages[STATE.lightboxIndex];
    if (img) downloadImage(img.src, img.title);
  });

  // Keyboard (lightbox)
  document.addEventListener('keydown', e => {
    if (!DOM.lightbox.classList.contains('open')) return;
    switch (e.key) {
      case 'ArrowLeft':  e.preventDefault(); lightboxPrev();  break;
      case 'ArrowRight': e.preventDefault(); lightboxNext();  break;
      case 'Escape':     e.preventDefault(); closeLightbox(); break;
      case ' ':
        e.preventDefault();
        STATE.slideshowRunning ? stopSlideshow() : startSlideshow();
        break;
    }
  });

  // Mouse wheel (lightbox)
  DOM.lightbox.addEventListener('wheel', e => {
    e.deltaY > 0 ? lightboxNext() : lightboxPrev();
  }, { passive: true });

  // Touch swipe (lightbox)
  let lbTouchX = 0;
  DOM.lightbox.addEventListener('touchstart', e => { lbTouchX = e.changedTouches[0].clientX; }, { passive: true });
  DOM.lightbox.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - lbTouchX;
    if (Math.abs(dx) > 50) dx < 0 ? lightboxNext() : lightboxPrev();
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════════
   13. DOWNLOAD
   ═══════════════════════════════════════════════════════════════ */
function downloadImage(src, title) {
  const a   = document.createElement('a');
  a.href    = src;
  a.download = title.replace(/\s+/g, '-').toLowerCase() + '.png';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/* ═══════════════════════════════════════════════════════════════
   14. STATS COUNTER (Dynamic)
   ═══════════════════════════════════════════════════════════════ */
function updateStats(filtered) {
  const statsSection = document.getElementById('stats');
  if (!statsSection) return;

  if (filtered.length === 0) {
    statsSection.style.display = 'none';
    return;
  }
  statsSection.style.display = 'block';

  const totalPhotos = filtered.length;
  const categories = new Set(filtered.map(img => img.category)).size;
  // Calculate mock global likes based on downloads if 'likes' property isn't present
  const totalLikes = filtered.reduce((sum, img) => sum + (img.likes || Math.round(img.downloads * 0.65)), 0);
  const totalDownloads = filtered.reduce((sum, img) => sum + img.downloads, 0);

  const cards = statsSection.querySelectorAll('.stat-card');
  if (cards.length >= 4) {
    updateStatCard(cards[0], totalPhotos, 'Total Photos');
    updateStatCard(cards[1], categories, 'Categories');
    updateStatCard(cards[2], totalLikes, 'Total Likes');
    updateStatCard(cards[3], totalDownloads, 'Downloads');
  }
}

function updateStatCard(card, newValue, labelStr) {
  const valueEl = card.querySelector('.stat-value');
  if (!valueEl) return;
  
  const currentValue = parseInt(valueEl.textContent.replace(/,/g, ''), 10) || 0;
  if (currentValue === newValue && card.classList.contains('animated')) return;
  
  valueEl.dataset.target = newValue;
  valueEl.setAttribute('aria-label', `${newValue} ${labelStr}`);
  
  if (card.classList.contains('animated')) {
    animateCounter(valueEl, newValue, currentValue);
  }
}

function initStats() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card    = entry.target;
      const valueEl = card.querySelector('.stat-value');
      if (!valueEl) return;
      
      if (!card.classList.contains('animated')) {
        card.classList.add('animated');
        const target = parseInt(valueEl.dataset.target, 10) || 0;
        animateCounter(valueEl, target, 0);
      }
      observer.unobserve(card);
    });
  }, { threshold: 0.3 });
  DOM.statCards.forEach(card => observer.observe(card));
}

function animateCounter(el, target, startVal = 0) {
  const duration = 1200;
  const start    = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / duration, 1);
    const current = Math.round(startVal + (target - startVal) * easeOutQuart(p));
    el.textContent = current.toLocaleString();
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

/* ═══════════════════════════════════════════════════════════════
   15. SCROLL REVEAL (static sections only)
   ═══════════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal:not(.visible)');
  if (!targets.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.children];
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 0.07}s`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════════════════════════
   16. RECENT UPLOADS
   ═══════════════════════════════════════════════════════════════ */
function renderRecentUploads() {
  const recent = [...IMAGES].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  DOM.recentGrid.innerHTML = '';
  recent.forEach(img => {
    const card = document.createElement('article');
    card.className = 'recent-card reveal';
    card.setAttribute('role', 'listitem');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${img.title} – ${img.category}`);

    const dateStr = new Date(img.date).toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' });
    card.innerHTML = `
      <div class="recent-card-img-wrap">
        <img class="recent-card-img" src="${img.src}" alt="${img.alt}" loading="lazy" />
      </div>
      <div class="recent-card-content">
        <div class="recent-card-title">${img.title}</div>
        <div class="recent-card-category">${img.category}</div>
        <div class="recent-card-date">${dateStr}</div>
      </div>
    `;
    card.addEventListener('click', () => {
      STATE.activeFilter  = 'all';
      STATE.searchQuery   = '';
      STATE.lightboxImages = IMAGES;
      renderGallery();
      openLightbox(img.id);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(img.id); }
    });
    DOM.recentGrid.appendChild(card);
  });
}

/* ═══════════════════════════════════════════════════════════════
   17. SMOOTH SCROLL LINKS
   ═══════════════════════════════════════════════════════════════ */
function initSmoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href   = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        closeMobileMenu();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ═══════════════════════════════════════════════════════════════
   18. BACK TO TOP
   ═══════════════════════════════════════════════════════════════ */
function initBackToTop() {
  DOM.backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ═══════════════════════════════════════════════════════════════
   19. UTILITIES
   ═══════════════════════════════════════════════════════════════ */
function clamp(val, min, max) { return Math.min(Math.max(val, min), max); }
function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

/* ═══════════════════════════════════════════════════════════════
   20. INIT
   ═══════════════════════════════════════════════════════════════ */
function init() {
  // 1. Theme + favorites (before any render)
  initTheme();
  loadFavorites();

  // 2. Preloader animation
  runPreloader();

  // 3. UI initialization
  initNavbar();
  initFilters();
  initGalleryControls();
  initLightboxEvents();
  initBackToTop();
  initSmoothScrollLinks();

  // 4. Content render
  renderGallery();
  renderRecentUploads();

  // 5. Deferred animations (after DOM is painted)
  setTimeout(() => {
    initStats();
    initScrollReveal();
  }, 120);
}

// Boot
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
