/* ==========================================================================
   Lily Bell Melody — Interactive Music, Visuals, Parallax & Accessibility
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => reducedMotionQuery.matches;
  const closestTarget = (event, selector) => event.target?.closest?.(selector) || null;

  function trackEvent(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }

  // --------------------------------------------------------------------------
  // 1. Artwork & Track Catalog (100% synced with assets/ in repo)
  // --------------------------------------------------------------------------
  const ARTWORKS = [
    { slug: 'living-in-a-dream-cover', title: 'Living in a Dream — Single Cover', cat: 'covers', label: 'Single Cover', desc: 'Golden hour palm avenue in Los Angeles illuminated by an ethereal winged fairy scattering stardust above Living in a Dream.' },
    { slug: 'living-in-a-dream-poster', title: 'Living in a Dream — Vertical Poster', cat: 'covers', label: 'Single Cover', desc: 'Vertical edition artwork for Living in a Dream featuring tall California palms at sunset and golden sparkle.' },
    { slug: 'vision-dancing-daisy-collage', title: 'Vision Dancing — Official Cover (Daisy Pop)', cat: 'covers pop', label: 'Official Song Cover', desc: 'Official cover artwork for Vision Dancing featuring Lily Bell wearing a denim jacket with white daisies woven through her hair and glowing neon notes.' },
    { slug: 'vision-dancing-comic-spread', title: 'Vision Dancing — 6-Panel Comic Spread', cat: 'pop', label: 'Vision Dancing Pop', desc: 'Vibrant multi-panel pop comic spread showing Lily Bell in a pastel rainbow dress surrounded by DANCE! and WOWE! bursts.' },
    { slug: 'vision-dancing-sunburst', title: 'Vision Dancing — Sunburst Portrait', cat: 'pop', label: 'Vision Dancing Pop', desc: 'Smiling pop-art portrait of Lily Bell with daisies in her hair, daisy-embroidered denim, and glowing treble clefs.' },
    { slug: 'vision-dancing-marquee', title: 'Vision Dancing — Marquee Lights', cat: 'pop', label: 'Vision Dancing Pop', desc: 'Broadway bulb marquee framing Vision Dancing above Lily Bell with comic starbursts and neon musical staves.' },
    { slug: 'vision-dancing-starburst', title: 'Vision Dancing — Starburst Edition', cat: 'pop', label: 'Vision Dancing Pop', desc: 'Illuminated marquee letters above Lily Bell smiling skyward with daisies in her flowing hair and rainbow musical trails.' },
    { slug: 'vision-dancing-rainbow-pop', title: 'Vision Dancing — Prism Pop Art', cat: 'pop', label: 'Vision Dancing Pop', desc: 'Bold rainbow-shaded pop-art edition of Vision Dancing with glowing pastel music staves.' },
    { slug: 'vision-dancing-halftone', title: 'Vision Dancing — Halftone Smile', cat: 'pop', label: 'Vision Dancing Pop', desc: 'Ben-Day halftone comic edition of Lily Bell beaming amidst pink, cyan, and gold starburst panels.' },
    { slug: 'vision-dancing-electric-aura', title: 'Vision Dancing — Electric Aura', cat: 'pop', label: 'Vision Dancing Pop', desc: 'Centered comic portrait of Lily Bell glowing with neon musical staves and daisy blossoms.' },
    { slug: 'enchanted-castle-waltz', title: 'Enchanted Castle Waltz', cat: 'fairytale', label: 'Fantasy & Dusk', desc: 'Fantasy illustration of Lily Bell in an iridescent pastel gown dancing in a sunlit flower meadow before a castle.' },
    { slug: 'sunset-shore-duet', title: 'Sunset Shore Duet', cat: 'fairytale', label: 'Fantasy & Dusk', desc: 'Romantic illustrated scene of a couple dancing hand-in-hand along pastel ocean waves at golden sunset.' },
    { slug: 'fairy-dust-convertible', title: 'Fairy Dust Cruise', cat: 'luxe', label: 'LA Dream & Luxe', desc: 'A winged fairy driving a vintage silver convertible along a sunlit Beverly Hills palm boulevard trailing golden stardust.' },
    { slug: 'beverly-hills-rolls', title: 'Beverly Hills White Dawn', cat: 'luxe', label: 'LA Dream & Luxe', desc: 'Lily Bell cruising in a white Rolls-Royce convertible down a palm-lined Beverly Hills street.' },
    { slug: 'rodeo-drive-glow', title: 'Rodeo Drive Stroll', cat: 'luxe', label: 'LA Dream & Luxe', desc: 'Lily Bell walking along sunny Rodeo Drive past luxury boutiques in Beverly Hills.' },
    { slug: 'white-grand-piano', title: 'Conservatory Grand Piano', cat: 'luxe', label: 'LA Dream & Luxe', desc: 'Lily Bell standing beside a gleaming white grand piano inside a sunlit marble conservatory framed by palms.' },
    { slug: 'skyline-infinity-pool', title: 'Hollywood Hills Infinity Pool', cat: 'luxe', label: 'LA Dream & Luxe', desc: 'Swimming across a crystal-clear turquoise infinity pool overlooking the sunlit Hollywood Hills.' },
    { slug: 'glass-villa-sanctuary', title: 'Glass Villa Sanctuary', cat: 'luxe', label: 'LA Dream & Luxe', desc: 'Architectural white glass estate and poolside terrace framed by California palms.' },
    { slug: 'champagne-closet-atelier', title: 'Dream Closet Atelier', cat: 'luxe', label: 'LA Dream & Luxe', desc: 'Lily Bell in a flowing white robe inside an illuminated designer walk-in dressing room opening onto an infinity pool.' },
    { slug: 'twilight-villa-arrival', title: 'Twilight Villa Arrival', cat: 'luxe', label: 'LA Dream & Luxe', desc: 'Evening silhouette of Lily Bell in a black dress walking up the lantern-lit stone path of a Mediterranean estate.' },
    { slug: 'golden-palm-avenue', title: 'Golden Palm Avenue', cat: 'luxe', label: 'LA Dream & Luxe', desc: 'Iconic Los Angeles palm-tree boulevard glowing in warm California afternoon light.' },
    { slug: 'pastel-heart-portrait', title: 'Pastel Heart Aura', cat: 'portraits', label: 'Portrait', desc: 'Real portrait of Lily Bell wearing dark sunglasses centered inside a layered pastel rainbow heart.' },
    { slug: 'pier-sunset-portrait', title: 'Santa Monica Pier Dusk', cat: 'portraits', label: 'Portrait', desc: 'Candid sunset portrait of Lily Bell on a glowing California oceanfront pier at cotton-candy dusk.' },
  ];

  const BOOK_ARTWORKS = [
    { slug: 'secret-garden-cover', src: 'assets/book/secret-garden-cover.webp', title: "Lily Bell's Secret Garden — Official Cover", label: 'Coloring Book Cover', desc: 'Deep velvet emerald green cover with pure white Queen of the Garden lily, golden crown halo, fine #D4AF37 borders, and ornate 3D calligraphic gold lettering.' },
    { slug: 'book-page-1-lily', src: 'assets/book/page-1-lily.png', title: 'Page 1 — Lily (Queen)', label: 'Secret Garden · Page 1', desc: 'Lily — Queen of the garden, pure light, and regal grace. A name for those who command attention effortlessly, set the mood in every room, and turn every entrance into a celebration.' },
    { slug: 'book-page-2-rose', src: 'assets/book/page-2-rose.png', title: 'Page 2 — Rose', label: 'Secret Garden · Page 2', desc: 'Rose — Passion, honor, and magnetism. A name with a warm heart and strong spirit—loving deeply, choosing the finest things, and leaving an unforgettable trail.' },
    { slug: 'book-page-3-jasmine', src: 'assets/book/page-3-jasmine.png', title: 'Page 3 — Jasmine', label: 'Secret Garden · Page 3', desc: "Jasmine — Heaven's gift and midnight charm. A name for dreamers whose intuition works sharper than a compass and whose smile can open any door." },
    { slug: 'book-page-4-iris', src: 'assets/book/page-4-iris.png', title: 'Page 4 — Iris', label: 'Secret Garden · Page 4', desc: 'Iris — Messenger of wisdom and inspiration. A name for souls who notice every delicate detail, keep their word, and always find their way to the top.' },
    { slug: 'book-page-5-daisy', src: 'assets/book/page-5-daisy.png', title: 'Page 5 — Daisy', label: 'Secret Garden · Page 5', desc: 'Daisy — Morning sun and effortless lightness. A name for bright eyes that bring laughter, renewal, and the certainty that everything will work out.' },
    { slug: 'book-page-6-violet', src: 'assets/book/page-6-violet.png', title: 'Page 6 — Violet', label: 'Secret Garden · Page 6', desc: 'Violet — Quiet strength and devotion to oneself. A name for those who never need to shout—their depth and taste are felt from the very first moment.' },
    { slug: 'book-page-7-magnolia', src: 'assets/book/page-7-magnolia.png', title: 'Page 7 — Magnolia', label: 'Secret Garden · Page 7', desc: 'Magnolia — Nobility and grand scale. A name for generous, poised, confident spirits made for big stages and bold milestones.' },
    { slug: 'book-page-8-camellia', src: 'assets/book/page-8-camellia.png', title: 'Page 8 — Camellia', label: 'Secret Garden · Page 8', desc: 'Camellia — Perfection, loyalty, and quiet triumph. A name for those who polish every detail to a shine and harvest abundance where others doubted.' },
  ];

  const ALL_MODAL_ART = [...ARTWORKS, ...BOOK_ARTWORKS];

  const TRACKS = [
    {
      id: 'poolside-paradise',
      title: 'Poolside Paradise (Ambient Synth)',
      subtitle: 'Lily Bell · Villa Soundscape',
      src: 'assets/audio/poolside-paradise.mp3',
      cover: 'assets/images/living-in-a-dream-cover-640.webp',
      era: 'dream',
    },
    {
      id: 'la-morning',
      title: 'Golden Hour in Los Angeles',
      subtitle: 'Lily Bell · Sunrise Breeze',
      src: 'assets/audio/la-morning.mp3',
      cover: 'assets/images/golden-palm-avenue-640.webp',
      era: 'vision',
    },
    {
      id: 'villa-dream',
      title: 'Villa After Dusk',
      subtitle: 'Lily Bell · Midnight Suite',
      src: 'assets/audio/villa-dream.mp3',
      cover: 'assets/images/twilight-villa-arrival-640.webp',
      era: 'midnight',
    },
    {
      id: 'dream-closet',
      title: 'Dream Closet & Bouquet Suite',
      subtitle: 'Lily Bell · Beverly Hills Villa',
      src: 'assets/audio/dream-closet.mp3',
      cover: 'assets/images/champagne-closet-atelier-640.webp',
      era: 'dream',
    },
  ];

  const YOUTUBE_SINGLES = {
    dream: {
      title: '“Living in a Dream” — Official Music Video (2:01)',
      embedId: 'vZqWUq6WP1E',
      watchUrl: 'https://www.youtube.com/watch?v=vZqWUq6WP1E',
    },
    vision: {
      title: '“Vision Dancing” — Love Story Official Video (1:51)',
      embedId: '3ClnylENM_s',
      watchUrl: 'https://www.youtube.com/watch?v=3ClnylENM_s',
    },
    la: {
      title: '“Living in Los Angeles” — Official Short (0:31)',
      embedId: '73B0sO0cHFQ',
      watchUrl: 'https://www.youtube.com/shorts/73B0sO0cHFQ',
    },
  };

  // --------------------------------------------------------------------------
  // 2. Reduced Motion & Top-Layer Dialog Helpers (Modern Web Guidance)
  // --------------------------------------------------------------------------
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      supportsDisplayTransition = false;
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  async function closeTopLayer(dialog) {
    if (!dialog?.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 450)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function wireDialogEnhancements(dialog) {
    if (!dialog) return;

    // Intercept Esc / request-close so exit transitions animate smoothly
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    // Fallback for browsers without closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
      });
    }

    dialog.addEventListener('close', () => {
      dialog.removeAttribute('data-closing');
      dialog.returnValue = '';
    });
  }

  // Sync reduced motion on autoplaying background video
  function syncReducedMotion(isReduced) {
    for (const video of document.querySelectorAll('video[data-bg-autoplay]')) {
      if (isReduced) {
        video.removeAttribute('autoplay');
        video.pause();
      } else if (!video.paused) {
        // already playing
      } else {
        video.setAttribute('autoplay', '');
        video.play().catch(() => {});
      }
    }
  }
  syncReducedMotion(prefersReducedMotion());
  reducedMotionQuery.addEventListener('change', (e) => syncReducedMotion(e.matches));

  // Lazy media fallback when native <video loading="lazy"> is unsupported
  if (!Object.hasOwn(HTMLMediaElement.prototype, 'loading')) {
    const lazyVideos = document.querySelectorAll('video[loading="lazy"]');
    if (lazyVideos.length > 0 && 'IntersectionObserver' in window) {
      const vidObserver = new IntersectionObserver((entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const v = entry.target;
          if (v.dataset.poster) {
            v.poster = v.dataset.poster;
            delete v.dataset.poster;
          }
          if (v.dataset.preload) {
            v.preload = v.dataset.preload;
            delete v.dataset.preload;
          }
          v.load();
          obs.unobserve(v);
        }
      }, { rootMargin: '250px 0px' });

      for (const v of lazyVideos) {
        if (v.hasAttribute('poster')) {
          v.dataset.poster = v.getAttribute('poster');
          v.removeAttribute('poster');
        }
        if (v.hasAttribute('preload') && v.getAttribute('preload') !== 'none') {
          v.dataset.preload = v.getAttribute('preload');
        }
        v.preload = 'none';
        vidObserver.observe(v);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3. Scroll-Driven Animation Fallbacks (Only when native CSS unsupported)
  // --------------------------------------------------------------------------
  const progressEl = document.getElementById('scroll-progress');
  const headerEl = document.getElementById('site-header');

  if (!CSS.supports('animation-timeline', 'scroll()') && progressEl) {
    const updateProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / max));
      progressEl.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  if (!CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)') && headerEl) {
    const updateHeader = () => {
      headerEl.classList.toggle('is-condensed', window.scrollY > 40);
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)') && !prefersReducedMotion()) {
    const wrappers = document.querySelectorAll('.parallax-wrapper');
    const activeWrappers = new Set();

    const updateParallax = () => {
      const vh = window.innerHeight;
      for (const w of activeWrappers) {
        const rect = w.getBoundingClientRect();
        const ratio = (vh - rect.top) / (vh + rect.height);
        const clamped = Math.min(1, Math.max(0, ratio));
        w.querySelectorAll('.parallax-layer').forEach((layer, idx) => {
          const offset = idx % 2 === 0 ? 24 : 46;
          const y = offset * (1 - clamped * 1.45);
          layer.style.transform = `translateY(${y.toFixed(1)}px)`;
        });
      }
    };

    const pObserver = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) activeWrappers.add(e.target);
        else activeWrappers.delete(e.target);
      }
      if (activeWrappers.size > 0) updateParallax();
    }, { threshold: 0 });

    wrappers.forEach((w) => pObserver.observe(w));
    window.addEventListener('scroll', () => {
      if (activeWrappers.size > 0) updateParallax();
    }, { passive: true });

    // Carousel WAAPI scale fallback
    const scroller = document.querySelector('.carousel-scroller');
    const items = document.querySelectorAll('.carousel-scroller > .carousel-item');
    if (scroller && items.length > 0) {
      const anims = new Map();
      items.forEach((item) => {
        const a = item.animate(
          { transform: ['scale(0.86)', 'scale(1)', 'scale(0.86)'], opacity: [0.72, 1, 0.72] },
          { duration: 1, fill: 'both' }
        );
        a.pause();
        anims.set(item, a);
      });
      const tickCarousel = () => {
        const sr = scroller.getBoundingClientRect();
        items.forEach((item) => {
          const r = item.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (r.left + r.width / 2 - sr.left) / sr.width));
          anims.get(item).currentTime = p;
        });
      };
      scroller.addEventListener('scroll', tickCarousel, { passive: true });
      tickCarousel();
    }
  }

  // --------------------------------------------------------------------------
  // 4. Era Mood Theme Switcher (View Transitions + Persisted Choice)
  // --------------------------------------------------------------------------
  const eraButtons = document.querySelectorAll('[data-set-era]');
  const themeColorMeta = document.getElementById('theme-color-meta');
  const ERA_THEME_COLORS = {
    dream: '#072B20',
    vision: '#0D4735',
    midnight: '#052018'
  };

  function runViewTransition(updateFn) {
    if (document.startViewTransition && !prefersReducedMotion()) {
      try {
        const vt = document.startViewTransition(updateFn);
        vt.ready?.catch(() => {});
        vt.finished?.catch(() => {});
        return;
      } catch {
        // fallback below
      }
    }
    updateFn();
  }

  function setEra(era) {
    const apply = () => {
      document.documentElement.setAttribute('data-era', era);
      if (themeColorMeta && ERA_THEME_COLORS[era]) {
        themeColorMeta.setAttribute('content', ERA_THEME_COLORS[era]);
      }
      eraButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.setEra === era));
      });
      try {
        localStorage.setItem('lilybell-era', era);
      } catch {
        // storage disabled
      }
    };

    runViewTransition(apply);
  }

  eraButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const era = btn.dataset.setEra;
      setEra(era);
      trackEvent('era_select', { era });
    });
  });

  try {
    const savedEra = localStorage.getItem('lilybell-era');
    if (savedEra && ['dream', 'vision', 'midnight'].includes(savedEra)) {
      setEra(savedEra);
    }
  } catch {
    // ignore
  }

  // --------------------------------------------------------------------------
  // 5. Golden Fairy Dust, Parallax Gold Stars, Click Burst & Fairy Chime Audio
  // --------------------------------------------------------------------------
  const chimeToggleBtn = document.getElementById('chime-toggle-btn');
  let chimeEnabled = true;
  let chimeCtx = null;

  function syncChimeUi() {
    if (!chimeToggleBtn) return;
    chimeToggleBtn.textContent = chimeEnabled ? '✦ Chime On' : '✦ Chime Muted';
    chimeToggleBtn.classList.toggle('is-muted', !chimeEnabled);
    chimeToggleBtn.setAttribute(
      'aria-label',
      chimeEnabled ? 'Mute fairy chime click sound' : 'Enable fairy chime click sound'
    );
  }

  try {
    if (localStorage.getItem('lilybell-chime') === 'muted') {
      chimeEnabled = false;
    }
  } catch {
    // storage disabled
  }
  syncChimeUi();

  function playFairyChime() {
    if (!chimeEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!chimeCtx) chimeCtx = new AC();
      if (chimeCtx.state === 'suspended') {
        chimeCtx.resume().catch(() => {});
      }
      const now = chimeCtx.currentTime;
      const master = chimeCtx.createGain();
      master.gain.setValueAtTime(0.06, now);
      master.connect(chimeCtx.destination);
      const glissando = [1318.51, 1567.98, 1975.53, 2349.32, 2637.02, 3135.96];
      glissando.forEach((freq, i) => {
        const start = now + i * 0.032;
        const osc = chimeCtx.createOscillator();
        const gain = chimeCtx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.24 / (1 + i * 0.14), start + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
        osc.connect(gain);
        gain.connect(master);
        osc.start(start);
        osc.stop(start + 0.44);
      });
    } catch {
      // audio context blocked or unavailable
    }
  }

  chimeToggleBtn?.addEventListener('click', () => {
    chimeEnabled = !chimeEnabled;
    try {
      localStorage.setItem('lilybell-chime', chimeEnabled ? 'on' : 'muted');
    } catch {
      // storage disabled
    }
    syncChimeUi();
    trackEvent('chime_toggle', { enabled: chimeEnabled });
    if (chimeEnabled) playFairyChime();
  });

  const canvas = document.getElementById('sparkle-canvas');
  const sparkleToggleBtn = document.getElementById('toggle-sparkles');
  let sparklesUserEnabled = true;

  if (canvas) {
    const ctx = canvas.getContext('2d');
    const dustParticles = [];
    const movingStars = [];
    const burstParticles = [];
    let rafId = null;
    let lastFrameTime = 0;
    let lastScrollY = window.scrollY;
    let pageVisible = !document.hidden;

    const goldStars = ['#fff7cc', '#ffe375', '#d4af37', '#f7cf60', '#ffec9e'];
    const goldDust = ['#fff3b8', '#f3cf68', '#d4af37', '#ffe27a', '#f7e49c'];

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function pickDepth(seedVal) {
      if (seedVal < 0.34) return 0.25;
      if (seedVal < 0.68) return 0.55;
      return 0.95;
    }

    function initAmbientSky() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const small = w < 640;

      movingStars.length = 0;
      const starCount = small ? 30 : 54;
      for (let i = 0; i < starCount; i++) {
        const depth = pickDepth(Math.random());
        movingStars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (0.22 + Math.random() * 0.45) * depth,
          vy: (Math.random() - 0.55) * 0.18 * depth,
          depth,
          spikes: i % 2 === 0 ? 4 : 5,
          size: (2.6 + Math.random() * 3.0) * (0.7 + depth * 0.45),
          angle: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.014,
          twinklePhase: Math.random() * Math.PI * 2,
          alpha: 0.72 + Math.random() * 0.26,
          color: goldStars[Math.floor(Math.random() * goldStars.length)],
        });
      }

      dustParticles.length = 0;
      const dustSeed = small ? 96 : 165;
      for (let i = 0; i < dustSeed; i++) {
        spawnGoldenDust(Math.random() * w, Math.random() * h, false);
      }
    }

    function spawnGoldenDust(x, y, burst = false) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cap = w < 640 ? 115 : 195;
      if (dustParticles.length >= cap) dustParticles.shift();

      const depth = pickDepth(Math.random());
      const fromLeft = x === undefined && Math.random() < 0.6;
      dustParticles.push({
        x: x ?? (fromLeft ? -14 - Math.random() * 24 : Math.random() * w),
        y: y ?? (fromLeft ? Math.random() * h : h + 12 + Math.random() * 24),
        vx: burst ? (Math.random() - 0.5) * 2.8 : (0.55 + Math.random() * 1.05) * depth,
        vy: burst ? (Math.random() - 0.7) * 2.1 : -(0.14 + Math.random() * 0.36) * depth,
        depth,
        size: (burst ? 2.2 + Math.random() * 2.4 : 1.7 + Math.random() * 2.6) * (0.75 + depth * 0.4),
        streak: Math.random() < 0.28,
        alpha: burst ? 0.96 : 0.68 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        decay: burst ? 0.015 : 0.00048,
        color: goldDust[Math.floor(Math.random() * goldDust.length)],
      });
    }

    function spawnClickBurst(cx, cy) {
      const count = 24;
      for (let i = 0; i < count; i++) {
        if (burstParticles.length >= 160) burstParticles.shift();
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.32;
        const speed = 1.6 + Math.random() * 3.8;
        const isStar = i % 2 === 0;
        burstParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.55,
          isStar,
          spikes: i % 4 === 0 ? 5 : 4,
          size: isStar ? 2.8 + Math.random() * 2.8 : 2.4 + Math.random() * 2.6,
          angle: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.09,
          alpha: 1,
          decay: 0.018 + Math.random() * 0.012,
          phase: Math.random() * Math.PI * 2,
          color: goldStars[Math.floor(Math.random() * goldStars.length)],
        });
      }
    }

    function drawGoldStar(p, now) {
      const twinkle = 0.58 + 0.42 * Math.abs(Math.sin(now * 0.0038 + p.twinklePhase));
      const spikes = p.spikes;
      const outer = p.size * 1.95;
      const inner = spikes === 4 ? outer * 0.30 : outer * 0.42;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);

      ctx.globalAlpha = Math.max(0, p.alpha * twinkle * 0.35);
      const glow = ctx.createRadialGradient(0, 0, outer * 0.1, 0, 0, outer * 2.1);
      glow.addColorStop(0, '#fff7cc');
      glow.addColorStop(0.45, p.color);
      glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, outer * 2.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = Math.max(0, p.alpha * twinkle);
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const theta = (i * Math.PI) / spikes - Math.PI / 2;
        const sx = Math.cos(theta) * r;
        const sy = Math.sin(theta) * r;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.closePath();

      const starGrad = ctx.createRadialGradient(-outer * 0.15, -outer * 0.15, outer * 0.05, 0, 0, outer);
      starGrad.addColorStop(0, '#ffffff');
      starGrad.addColorStop(0.32, '#fff0a8');
      starGrad.addColorStop(0.75, p.color);
      starGrad.addColorStop(1, '#9c7112');
      ctx.fillStyle = starGrad;
      ctx.fill();

      ctx.lineWidth = 0.65;
      ctx.strokeStyle = 'rgba(255, 245, 196, 0.85)';
      ctx.stroke();
      ctx.restore();
    }

    function drawGoldenDust(p, now) {
      const twinkle = 0.56 + 0.44 * Math.abs(Math.sin(now * 0.005 + p.phase));
      ctx.save();
      if (p.streak) {
        ctx.globalAlpha = Math.max(0, p.alpha * twinkle * 0.34);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * 1.5;
        ctx.beginPath();
        ctx.moveTo(p.x - p.vx * 3.0, p.y - p.vy * 3.0);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.globalAlpha = Math.max(0, p.alpha * twinkle);
        ctx.lineWidth = Math.max(1.1, p.size * 0.82);
        ctx.beginPath();
        ctx.moveTo(p.x - p.vx * 2.3, p.y - p.vy * 2.3);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      } else {
        ctx.globalAlpha = Math.max(0, p.alpha * twinkle * 0.34);
        ctx.fillStyle = '#fff0a8';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = Math.max(0, p.alpha * twinkle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function tickCelestial(now) {
      if (!pageVisible || !sparklesUserEnabled || prefersReducedMotion()) {
        rafId = null;
        return;
      }
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 16.6667, 2.5) : 1;
      lastFrameTime = now;

      const curScrollY = window.scrollY;
      const scrollDelta = curScrollY - lastScrollY;
      lastScrollY = curScrollY;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < movingStars.length; i++) {
        const s = movingStars[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt - scrollDelta * s.depth * 0.25;
        s.angle += s.spin * dt;
        if (s.x > w + 18) s.x = -18;
        if (s.y < -18) s.y = h + 18;
        if (s.y > h + 18) s.y = -18;
        drawGoldStar(s, now);
      }

      const targetDust = w < 640 ? 96 : 165;
      if (dustParticles.length < targetDust) {
        spawnGoldenDust();
      }
      for (let i = dustParticles.length - 1; i >= 0; i--) {
        const p = dustParticles[i];
        p.x += p.vx * dt;
        p.y += (p.vy + Math.sin(now * 0.0018 + p.phase) * 0.16) * dt - scrollDelta * p.depth * 0.28;
        p.alpha -= p.decay * dt;

        if (p.alpha <= 0 || p.y < -28 || p.x > w + 28) {
          dustParticles.splice(i, 1);
          continue;
        }
        if (p.y > h + 28) p.y = -16;
        drawGoldenDust(p, now);
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const b = burstParticles[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vx *= 0.96;
        b.vy = b.vy * 0.96 + 0.035 * dt;
        b.angle += b.spin * dt;
        b.alpha -= b.decay * dt;
        if (b.alpha <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }
        if (b.isStar) {
          drawGoldStar({ ...b, twinklePhase: b.phase }, now);
        } else {
          drawGoldenDust({ ...b, streak: false }, now);
        }
      }

      rafId = requestAnimationFrame(tickCelestial);
    }

    function startSparkles() {
      if (rafId || !pageVisible || !sparklesUserEnabled || prefersReducedMotion()) return;
      resizeCanvas();
      if (movingStars.length === 0) initAmbientSky();
      lastScrollY = window.scrollY;
      lastFrameTime = 0;
      rafId = requestAnimationFrame(tickCelestial);
    }

    function stopSparkles() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    window.addEventListener('pointerdown', (e) => {
      if (sparklesUserEnabled && !prefersReducedMotion()) {
        spawnClickBurst(e.clientX, e.clientY);
      }
      if (!closestTarget(e, '#chime-toggle-btn') && !closestTarget(e, '.cinema-video')) {
        playFairyChime();
      }
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
      if (!sparklesUserEnabled || prefersReducedMotion() || Math.random() > 0.3) return;
      spawnGoldenDust(e.clientX, e.clientY, true);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      pageVisible = !document.hidden;
      if (pageVisible) startSparkles();
      else stopSparkles();
    });

    window.addEventListener('resize', () => {
      resizeCanvas();
      initAmbientSky();
    }, { passive: true });
    reducedMotionQuery.addEventListener('change', (e) => {
      if (e.matches) stopSparkles();
      else startSparkles();
    });

    if (sparkleToggleBtn) {
      sparkleToggleBtn.addEventListener('click', () => {
        sparklesUserEnabled = !sparklesUserEnabled;
        sparkleToggleBtn.textContent = sparklesUserEnabled ? 'Pause Fairy Dust' : 'Play Fairy Dust';
        if (sparklesUserEnabled) startSparkles();
        else stopSparkles();
        trackEvent('shimmer_toggle', { enabled: sparklesUserEnabled });
      });
    }

    startSparkles();
  }

  // --------------------------------------------------------------------------
  // 6. Music Jukebox, Autoplay Attempt & Web Audio Equalizer
  // --------------------------------------------------------------------------
  const audio = document.getElementById('jukebox-audio');
  const vinylDock = document.getElementById('vinyl-dock');
  const heroStage = document.getElementById('hero-stage');
  const deckVisual = document.getElementById('deck-visual');
  const dockTitle = document.getElementById('dock-title');
  const dockSub = document.getElementById('dock-sub');
  const dockCover = document.getElementById('dock-cover');
  const deckTitle = document.getElementById('deck-title');
  const deckSub = document.getElementById('deck-sub');
  const deckVinylImg = document.getElementById('deck-vinyl-img');
  const dockPrompt = document.getElementById('dock-prompt');
  const volumeSlider = document.getElementById('dock-volume');
  const eqBars = Array.from(document.querySelectorAll('#eq-bars .eq-bar'));
  const playToggleButtons = [
    document.getElementById('dock-play-btn'),
    document.getElementById('hero-play-btn'),
    document.getElementById('header-sound-btn'),
  ].filter(Boolean);

  let currentTrackIndex = 0;
  let userExplicitlyPaused = false;
  let audioCtx = null;
  let analyser = null;
  let eqData = null;
  let eqRaf = null;

  function setupAnalyser() {
    if (audioCtx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      const srcNode = audioCtx.createMediaElementSource(audio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 32;
      srcNode.connect(analyser);
      analyser.connect(audioCtx.destination);
      eqData = new Uint8Array(analyser.frequencyBinCount);
    } catch {
      analyser = null;
    }
  }

  function animateEq() {
    if (audio.paused) {
      eqBars.forEach((b) => { b.style.height = '20%'; });
      eqRaf = null;
      return;
    }
    if (analyser && eqData) {
      analyser.getByteFrequencyData(eqData);
      eqBars.forEach((b, i) => {
        const val = eqData[i % eqData.length] || 40;
        const pct = Math.max(18, Math.min(100, (val / 255) * 100));
        b.style.height = `${pct.toFixed(0)}%`;
      });
    } else {
      const t = performance.now() * 0.006;
      eqBars.forEach((b, i) => {
        const pct = 28 + Math.abs(Math.sin(t + i * 0.85)) * 68;
        b.style.height = `${pct.toFixed(0)}%`;
      });
    }
    eqRaf = requestAnimationFrame(animateEq);
  }

  function createPlayToggleSvg(isPlaying) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    if (isPlaying) {
      for (const x of ['6', '14']) {
        const rect = document.createElementNS(svgNS, 'rect');
        rect.setAttribute('x', x);
        rect.setAttribute('y', '5');
        rect.setAttribute('width', '4');
        rect.setAttribute('height', '14');
        rect.setAttribute('rx', '1');
        svg.appendChild(rect);
      }
    } else {
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', 'M8 5v14l11-7z');
      svg.appendChild(path);
    }
    return svg;
  }

  function syncPlayUI(isPlaying) {
    vinylDock?.classList.toggle('is-playing', isPlaying);
    heroStage?.classList.toggle('is-playing', isPlaying);
    deckVisual?.classList.toggle('is-playing', isPlaying);

    const dockBtn = document.getElementById('dock-play-btn');
    if (dockBtn) {
      dockBtn.replaceChildren(createPlayToggleSvg(isPlaying));
      dockBtn.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
    }
    const heroBtn = document.getElementById('hero-play-btn');
    if (heroBtn) {
      heroBtn.textContent = isPlaying ? 'Pause Music' : '▶ Play Music';
    }
    const headerBtn = document.getElementById('header-sound-btn');
    if (headerBtn) {
      headerBtn.textContent = isPlaying ? '♪ Music On' : '♪ Play Music';
    }
    if (dockPrompt) {
      dockPrompt.textContent = isPlaying
        ? '♪ Now playing Lily Bell’s emerald & gold soundtrack'
        : '✦ Tap anywhere or press Play for Lily Bell’s music';
    }
    if (isPlaying && !eqRaf && !prefersReducedMotion()) {
      eqRaf = requestAnimationFrame(animateEq);
    }
  }

  function loadTrack(index, shouldPlay = false) {
    currentTrackIndex = (index + TRACKS.length) % TRACKS.length;
    const t = TRACKS[currentTrackIndex];
    if (!audio) return;

    audio.src = t.src;
    if (dockTitle) dockTitle.textContent = t.title;
    if (dockSub) dockSub.textContent = t.subtitle;
    if (dockCover) dockCover.src = t.cover;
    if (deckTitle) deckTitle.textContent = t.title;
    if (deckSub) deckSub.textContent = t.subtitle;
    if (deckVinylImg) deckVinylImg.src = t.cover;

    document.querySelectorAll('.track-row').forEach((row, idx) => {
      row.setAttribute('aria-current', String(idx === currentTrackIndex));
    });

    if (shouldPlay) {
      trackEvent('track_select', { track_id: t.id, era: t.era });
      playAudio();
    }
  }

  async function playAudio(fromUserGesture = true) {
    userExplicitlyPaused = false;
    // Pause unmuted playing local video so audio tracks don't clash
    document.querySelectorAll('.cinema-video').forEach((v) => {
      if (!v.muted) v.pause();
    });

    if (fromUserGesture) {
      setupAnalyser();
      if (audioCtx?.state === 'suspended') {
        await audioCtx.resume().catch(() => {});
      }
    }
    try {
      await audio.play();
      if (!audioCtx && fromUserGesture) setupAnalyser();
      syncPlayUI(true);
      trackEvent('audio_play', {
        track_id: TRACKS[currentTrackIndex].id,
        user_initiated: fromUserGesture,
      });
    } catch {
      syncPlayUI(false);
    }
  }

  function pauseAudio(byUser = true) {
    if (!audio) return;
    if (byUser) userExplicitlyPaused = true;
    audio.pause();
    syncPlayUI(false);
    if (byUser) {
      trackEvent('audio_pause', { track_id: TRACKS[currentTrackIndex].id });
    }
  }

  playToggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (audio.paused) playAudio();
      else pauseAudio(true);
    });
  });

  document.getElementById('dock-prev-btn')?.addEventListener('click', () => loadTrack(currentTrackIndex - 1, true));
  document.getElementById('dock-next-btn')?.addEventListener('click', () => loadTrack(currentTrackIndex + 1, true));
  document.getElementById('dock-minimize-btn')?.addEventListener('click', () => vinylDock?.classList.add('is-minimized'));
  document.getElementById('dock-expand-btn')?.addEventListener('click', () => vinylDock?.classList.remove('is-minimized'));

  document.querySelectorAll('.track-row').forEach((row, idx) => {
    row.addEventListener('click', () => loadTrack(idx, true));
  });

  document.querySelectorAll('[data-play-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.playTrack) || 0;
      loadTrack(idx, true);
    });
  });

  if (volumeSlider && audio) {
    audio.volume = Number(volumeSlider.value);
    volumeSlider.addEventListener('input', () => {
      audio.volume = Number(volumeSlider.value);
    });
  }

  if (audio) {
    audio.addEventListener('play', () => syncPlayUI(true));
    audio.addEventListener('pause', () => syncPlayUI(false));
    loadTrack(0, false);

    // Attempt autoplay; if browser blocks unmuted autoplay, arm first-gesture unlock
    playAudio(false).then(() => {
      if (audio.paused) {
        const unlockOnGesture = (e) => {
          if (userExplicitlyPaused) return;
          if (closestTarget(e, '.cinema-video') || closestTarget(e, '#dock-play-btn')) return;
          playAudio(true);
        };
        window.addEventListener('pointerdown', unlockOnGesture, { once: true });
      }
    });
  }

  // Ensure muted Cinema reels autoplay smoothly & pause jukebox only when unmuted
  document.querySelectorAll('.cinema-video').forEach((video) => {
    const syncReelPauseAudio = () => {
      if (!video.muted && !video.paused) {
        if (audio && !audio.paused) pauseAudio(false);
        trackEvent('cinema_unmute_play', { reel_poster: video.getAttribute('poster') });
      }
    };
    video.addEventListener('play', syncReelPauseAudio);
    video.addEventListener('volumechange', syncReelPauseAudio);
  });

  // --------------------------------------------------------------------------
  // 7. Filterable Lookbook + Lightbox Gallery (<dialog closedby="any">)
  // --------------------------------------------------------------------------
  const lookbookGrid = document.getElementById('lookbook-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const lightboxDialog = document.getElementById('lightbox-dialog');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxCat = document.getElementById('lightbox-cat');

  wireDialogEnhancements(lightboxDialog);

  let activeFilter = 'all';
  let currentArtIndex = 0;

  function visibleArtworks() {
    return activeFilter === 'all'
      ? ARTWORKS
      : ARTWORKS.filter((a) => a.cat.split(/\s+/).includes(activeFilter));
  }

  function lightboxListFor(item) {
    return BOOK_ARTWORKS.includes(item) ? BOOK_ARTWORKS : visibleArtworks();
  }

  function renderLightbox(slug) {
    const idx = ALL_MODAL_ART.findIndex((a) => a.slug === slug);
    if (idx === -1) return;
    currentArtIndex = idx;
    const item = ALL_MODAL_ART[idx];
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCat) lightboxCat.textContent = item.label;
    if (lightboxDesc) lightboxDesc.textContent = item.desc;
    if (lightboxImg) {
      lightboxImg.src = item.src || `assets/images/${item.slug}.webp`;
      lightboxImg.alt = item.desc;
    }
  }

  function openLightbox(slug) {
    renderLightbox(slug);
    if (lightboxDialog && !lightboxDialog.open) {
      lightboxDialog.showModal();
      trackEvent('artwork_open', { artwork_slug: slug });
    }
  }

  function stepLightbox(delta) {
    const curItem = ALL_MODAL_ART[currentArtIndex];
    const list = lightboxListFor(curItem);
    const pos = Math.max(0, list.findIndex((a) => a.slug === curItem?.slug));
    const nextItem = list[(pos + delta + list.length) % list.length];
    if (nextItem) renderLightbox(nextItem.slug);
  }

  document.getElementById('lightbox-prev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => stepLightbox(1));
  document.getElementById('lightbox-close')?.addEventListener('click', () => closeTopLayer(lightboxDialog));

  lightboxDialog?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepLightbox(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepLightbox(1);
    }
  });

  document.addEventListener('click', (e) => {
    const trigger = closestTarget(e, '[data-open-art]');
    if (trigger) {
      openLightbox(trigger.dataset.openArt);
    }
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      trackEvent('lookbook_filter', { filter: activeFilter });
      const updateCards = () => {
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        lookbookGrid?.querySelectorAll('.art-card').forEach((card) => {
          const cats = (card.dataset.cat || '').split(/\s+/);
          const match = activeFilter === 'all' || cats.includes(activeFilter);
          card.hidden = !match;
        });
      };

      runViewTransition(updateCards);
    });
  });

  // Carousel scroll buttons
  const carouselScroller = document.getElementById('vision-carousel');
  document.getElementById('carousel-prev')?.addEventListener('click', () => {
    carouselScroller?.scrollBy({ left: -320, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });
  document.getElementById('carousel-next')?.addEventListener('click', () => {
    carouselScroller?.scrollBy({ left: 320, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  // --------------------------------------------------------------------------
  // 8. Official Music Video Modal (<dialog closedby="any">)
  // --------------------------------------------------------------------------
  const videoDialog = document.getElementById('video-dialog');
  const videoDialogTitle = document.getElementById('video-dialog-title');
  const ytContainer = document.getElementById('yt-embed-container');
  const ytExternalLink = document.getElementById('yt-external-link');

  wireDialogEnhancements(videoDialog);

  function openOfficialVideo(key) {
    const item = YOUTUBE_SINGLES[key];
    if (!item || !videoDialog || !ytContainer) return;
    stopMontageSync();
    pauseAudio(false);
    document.querySelectorAll('.cinema-video').forEach((v) => v.pause());

    if (videoDialogTitle) videoDialogTitle.textContent = item.title;
    if (ytExternalLink) ytExternalLink.href = item.watchUrl;

    ytContainer.replaceChildren();
    const iframe = document.createElement('iframe');
    iframe.className = 'yt-embed-frame';
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.embedId)}?autoplay=1&rel=0`;
    iframe.title = item.title;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    ytContainer.appendChild(iframe);

    videoDialog.showModal();
    trackEvent('video_modal_open', { single_key: key, embed_id: item.embedId });
  }

  videoDialog?.addEventListener('close', () => {
    if (ytContainer) ytContainer.replaceChildren();
  });

  document.getElementById('video-dialog-close')?.addEventListener('click', () => closeTopLayer(videoDialog));

  document.querySelectorAll('[data-open-yt]').forEach((btn) => {
    btn.addEventListener('click', () => openOfficialVideo(btn.dataset.openYt));
  });

  // Synced 90s "Living in a Dream" Combined Film + Official Single Song Mode
  const montageVideo = document.getElementById('montage-video');
  const montageSyncBtn = document.getElementById('montage-sync-btn');
  const montageSyncTray = document.getElementById('montage-sync-tray');
  const montageSyncStop = document.getElementById('montage-sync-stop');
  const montageSyncFrameWrap = document.getElementById('montage-sync-frame-wrap');

  function stopMontageSync() {
    if (montageSyncTray) montageSyncTray.hidden = true;
    if (montageSyncFrameWrap) montageSyncFrameWrap.replaceChildren();
    if (montageSyncBtn) montageSyncBtn.setAttribute('aria-expanded', 'false');
    if (montageVideo) montageVideo.muted = false;
  }

  montageSyncBtn?.addEventListener('click', () => {
    if (!montageSyncTray || !montageSyncFrameWrap) return;
    if (!montageSyncTray.hidden) {
      stopMontageSync();
      trackEvent('montage_sync_toggle', { enabled: false });
      return;
    }
    pauseAudio(false);
    document.querySelectorAll('.cinema-video').forEach((v) => {
      if (v !== montageVideo) v.pause();
    });

    montageSyncFrameWrap.replaceChildren();
    const iframe = document.createElement('iframe');
    iframe.className = 'cinema-sync-frame';
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(YOUTUBE_SINGLES.dream.embedId)}?autoplay=1&rel=0`;
    iframe.title = 'Living in a Dream — Official Soundtrack Player';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    montageSyncFrameWrap.appendChild(iframe);

    montageSyncTray.hidden = false;
    montageSyncBtn.setAttribute('aria-expanded', 'true');
    if (montageVideo) {
      montageVideo.muted = true;
      montageVideo.loop = true;
      montageVideo.currentTime = 0;
      montageVideo.play().catch(() => {});
    }
    trackEvent('montage_sync_toggle', { enabled: true });
  });

  montageSyncStop?.addEventListener('click', stopMontageSync);

  // --------------------------------------------------------------------------
  // 9. Mobile Navigation Drawer Dialog
  // --------------------------------------------------------------------------
  const mobileNavDialog = document.getElementById('mobile-nav-dialog');
  wireDialogEnhancements(mobileNavDialog);

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    mobileNavDialog?.showModal();
  });
  document.getElementById('mobile-nav-close')?.addEventListener('click', () => {
    closeTopLayer(mobileNavDialog);
  });
  mobileNavDialog?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => closeTopLayer(mobileNavDialog));
  });

  // --------------------------------------------------------------------------
  // 10. Interactive Fan Era Postcard Studio (Client-Side PNG Export)
  // --------------------------------------------------------------------------
  const studioCanvas = document.getElementById('postcard-preview');
  const studioArtSelect = document.getElementById('studio-artwork');
  const studioQuoteInput = document.getElementById('studio-quote');
  const studioDownloadBtn = document.getElementById('studio-download');

  if (studioCanvas && studioArtSelect && studioQuoteInput) {
    const sctx = studioCanvas.getContext('2d');
    const imgCache = new Map();

    function drawPostcard() {
      const slug = studioArtSelect.value || 'living-in-a-dream-cover';
      const quote = (studioQuoteInput.value || 'Living in a Dream · Abundance ✦').slice(0, 44);
      const art = ALL_MODAL_ART.find((a) => a.slug === slug) || ARTWORKS[0];
      const src = art.src || `assets/images/${art.slug}.webp`;

      const renderWithImg = (img) => {
        const w = studioCanvas.width;
        const h = studioCanvas.height;
        const grad = sctx.createRadialGradient(w * 0.5, h * 0.42, 40, w * 0.5, h * 0.5, w * 0.72);
        grad.addColorStop(0, '#0D4735');
        grad.addColorStop(1, '#072B20');
        sctx.fillStyle = grad;
        sctx.fillRect(0, 0, w, h);

        sctx.strokeStyle = '#d4af37';
        sctx.lineWidth = 4;
        sctx.strokeRect(10, 10, w - 20, h - 20);

        // Inner card frame with soft ambient background + crisp uncropped artwork
        const pad = 28;
        const boxW = w - pad * 2;
        const boxH = h - 122;
        sctx.save();
        sctx.beginPath();
        sctx.roundRect(pad, pad, boxW, boxH, 24);
        sctx.clip();

        const bgScale = Math.max(boxW / img.width, boxH / img.height);
        sctx.save();
        sctx.filter = 'blur(18px) brightness(0.92)';
        sctx.drawImage(img, pad + (boxW - img.width * bgScale) / 2, pad + (boxH - img.height * bgScale) / 2, img.width * bgScale, img.height * bgScale);
        sctx.restore();

        const fitScale = Math.min(boxW / img.width, boxH / img.height);
        const fw = img.width * fitScale;
        const fh = img.height * fitScale;
        sctx.drawImage(img, pad + (boxW - fw) / 2, pad + (boxH - fh) / 2, fw, fh);
        sctx.restore();

        // Gold hairline border around artwork
        sctx.strokeStyle = '#d4af37';
        sctx.lineWidth = 2.5;
        sctx.beginPath();
        sctx.roundRect(pad, pad, boxW, boxH, 24);
        sctx.stroke();

        // Signature caption bar
        sctx.fillStyle = '#ffffff';
        sctx.font = 'italic 700 30px Georgia, serif';
        sctx.textAlign = 'left';
        sctx.fillText(quote, pad + 6, h - 56);

        sctx.fillStyle = '#f3cf68';
        sctx.font = '700 17px system-ui, sans-serif';
        sctx.fillText(`LILY BELL · ${art.title.toUpperCase()}`, pad + 6, h - 26);

        sctx.textAlign = 'right';
        sctx.fillStyle = '#f3ece1';
        sctx.font = '700 16px system-ui, sans-serif';
        sctx.fillText('lilybellmelody.com', w - pad - 4, h - 26);
      };

      if (imgCache.has(src)) {
        renderWithImg(imgCache.get(src));
      } else {
        const img = new Image();
        img.onload = () => {
          imgCache.set(src, img);
          renderWithImg(img);
        };
        img.src = src;
      }
    }

    studioArtSelect.addEventListener('change', drawPostcard);
    studioQuoteInput.addEventListener('input', drawPostcard);
    studioDownloadBtn?.addEventListener('click', () => {
      try {
        const url = studioCanvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `lily-bell-${studioArtSelect.value}.png`;
        link.href = url;
        link.click();
        trackEvent('postcard_download', { artwork_slug: studioArtSelect.value });
      } catch {
        // fallback ignored
      }
    });

    drawPostcard();
  }

  // --------------------------------------------------------------------------
  // 11. Interactive Guided Affirmations & Meditations Studio
  // --------------------------------------------------------------------------
  const aiForm = document.getElementById('ai-composer-form');
  const aiInput = document.getElementById('ai-intention-input');
  const aiMode = document.getElementById('ai-mode-select');
  const aiOutputTitle = document.getElementById('ai-output-title');
  const aiBreathPill = document.getElementById('ai-breath-pill');
  const aiScriptIntro = document.getElementById('ai-script-intro');
  const aiAffirmationsList = document.getElementById('ai-affirmations-list');
  const aiScriptClosing = document.getElementById('ai-script-closing');
  const aiSpeakBtn = document.getElementById('ai-speak-btn');
  const aiCopyBtn = document.getElementById('ai-copy-btn');
  const aiToPostcardBtn = document.getElementById('ai-to-postcard-btn');
  const aiPresetButtons = document.querySelectorAll('[data-ai-preset]');
  const aiChipButtons = document.querySelectorAll('[data-ai-chip]');

  if (aiForm && aiInput && aiMode && aiAffirmationsList) {
    let lastGeneratedLines = [];
    let lastFullScript = '';
    let isSpeakingSession = false;
    let breathTimer = null;
    let savedAudioVolume = null;

    const MODE_TEMPLATES = {
      wealth: {
        label: 'Wealth & Abundance Session',
        intro: (focus) => `Drop your shoulders away from your ears, inhale slowly for four seconds, and focus your mind on ${focus}.`,
        lines: (focus) => [
          `I welcome consistent financial abundance, clean agreements, and high-value opportunities aligned with ${focus}.`,
          'Money circulates toward me smoothly as I deliver disciplined, creative work with calm executive clarity.',
          'I release scarcity habits and make clear, confident decisions that strengthen my long-term prosperity.',
          'Every room I enter reflects dignity, self-respect, and mutual abundance.',
          `My daily rituals naturally turn vision into tangible results centered around ${focus}.`,
        ],
        closing: 'Exhale slowly for six seconds. Keep one calm, decisive next step in front of you today.',
      },
      meditation: {
        label: 'Guided Luxury Meditation',
        intro: (focus) => `Close your eyes softly or rest your gaze on a steady point. Let each breath anchor you in peaceful clarity around ${focus}.`,
        lines: (focus) => [
          `With every slow exhale, tension leaves my body and my mind settles into stillness around ${focus}.`,
          'I do not need to rush what is already unfolding through steady focus and quiet composure.',
          'My nervous system is balanced, grounded, and receptive to clear insight.',
          'I give myself permission to rest cleanly without guilt and move only from aligned strength.',
          `Silence fuels my clearest vision as I cultivate ${focus} from a place of ease.`,
        ],
        closing: 'Complete three slow 4-4-6 breaths in silence before returning to your day.',
      },
      confidence: {
        label: 'Executive Confidence Reset',
        intro: (focus) => `Sit tall, soften your jaw, and breathe deeply into your diaphragm while claiming clarity over ${focus}.`,
        lines: (focus) => [
          `I carry poised, unshakeable self-respect in everything connected to ${focus}.`,
          'My voice, craft, and standards require no exaggeration — my consistency speaks cleanly.',
          'I honor my time, protect my boundaries, and invest energy only where it compounds.',
          'Obstacles are simply clarity checkpoints; I respond with composure and sharp discernment.',
          `I walk forward today grounded, focused, and ready to elevate ${focus}.`,
        ],
        closing: 'Take one steady breath in gratitude for the discipline you already embody.',
      },
      rest: {
        label: 'Midnight Evening Unwind',
        intro: (focus) => `Dim your surroundings beneath calm evening light. Release today’s noise and soften your attention around ${focus}.`,
        lines: (focus) => [
          `Everything required of me today is complete; I surrender stress and rest peacefully with ${focus}.`,
          'My mind slows effortlessly while deep sleep restores my focus, creativity, and energy.',
          'I release comparisons and trust the unhurried rhythm of my growth.',
          'Quiet gratitude fills this evening space as my body unwinds completely.',
          `Tomorrow greets me refreshed, lucid, and effortlessly aligned with ${focus}.`,
        ],
        closing: 'Let your shoulders drop heavily as the instrumental soundscape carries you into rest.',
      },
    };

    function sanitizeFocus(raw) {
      const cleaned = raw.replace(/[\u0000-\u001f\u007f<>]+/g, ' ').replace(/\s+/g, ' ').trim();
      return cleaned.slice(0, 72) || 'financial abundance and serene confidence';
    }

    function detectAutoThemeNote(focus) {
      const lower = focus.toLowerCase();
      if (/money|wealth|income|rich|cash|prosper|million|luxur|career|business/.test(lower)) {
        return 'Prosperity Focus · 24k Gold Series';
      }
      if (/sleep|rest|night|calm|peace|anxiety|stress|heal|meditat/.test(lower)) {
        return 'Evening Rest · Signature Series';
      }
      return 'Personalized · Lily Bell Edition';
    }

    function renderAiSession() {
      const focus = sanitizeFocus(aiInput.value);
      const modeKey = MODE_TEMPLATES[aiMode.value] ? aiMode.value : 'wealth';
      const tpl = MODE_TEMPLATES[modeKey];
      const intro = tpl.intro(focus);
      const lines = tpl.lines(focus);
      const closing = tpl.closing;

      lastGeneratedLines = lines;
      lastFullScript = `${tpl.label}. ${intro} ${lines.join(' ')} ${closing}`;

      if (aiOutputTitle) aiOutputTitle.textContent = `${tpl.label} · ${detectAutoThemeNote(focus)}`;
      if (aiBreathPill) aiBreathPill.textContent = '4-4-6 Breath · Ready';
      if (aiScriptIntro) aiScriptIntro.textContent = intro;
      if (aiScriptClosing) aiScriptClosing.textContent = closing;

      aiAffirmationsList.textContent = '';
      lines.forEach((line) => {
        const li = document.createElement('li');
        li.textContent = line;
        aiAffirmationsList.appendChild(li);
      });
    }

    function stopBreathGuide() {
      if (breathTimer) {
        clearInterval(breathTimer);
        breathTimer = null;
      }
      if (aiBreathPill) aiBreathPill.textContent = '4-4-6 Breath · Ready';
    }

    function startBreathGuide() {
      stopBreathGuide();
      const phases = ['Inhale · 4s', 'Inhale · 4s', 'Hold · 4s', 'Hold · 4s', 'Exhale · 6s', 'Exhale · 6s', 'Exhale · 6s'];
      let step = 0;
      if (aiBreathPill) aiBreathPill.textContent = phases[0];
      breathTimer = setInterval(() => {
        step = (step + 1) % phases.length;
        if (aiBreathPill) aiBreathPill.textContent = phases[step];
      }, 2000);
    }

    function restoreAmbientVolume() {
      if (audio && savedAudioVolume !== null) {
        audio.volume = savedAudioVolume;
        savedAudioVolume = null;
      }
    }

    function stopSpokenSession() {
      isSpeakingSession = false;
      stopBreathGuide();
      restoreAmbientVolume();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (aiSpeakBtn) aiSpeakBtn.textContent = '▶ Listen Over Ambient Audio';
    }

    aiSpeakBtn?.addEventListener('click', () => {
      if (isSpeakingSession) {
        stopSpokenSession();
        return;
      }
      isSpeakingSession = true;
      aiSpeakBtn.textContent = '■ Stop Guided Session';
      startBreathGuide();
      trackEvent('affirmation_listen', { mode: aiMode.value });

      if (audio) {
        savedAudioVolume = audio.volume;
        audio.volume = Math.min(audio.volume, 0.22);
        if (audio.paused) {
          const preferredTrack = aiMode.value === 'rest' ? 2 : 0;
          loadTrack(preferredTrack, true);
        }
      }

      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(lastFullScript);
        const voices = window.speechSynthesis.getVoices();
        const preferred = voices.find((v) => /en/i.test(v.lang) && /samantha|serena|ava|allison|karen|google us english/i.test(v.name))
          || voices.find((v) => /en-US|en/i.test(v.lang));
        if (preferred) utter.voice = preferred;
        utter.rate = 0.88;
        utter.pitch = 0.98;
        utter.onend = () => stopSpokenSession();
        utter.onerror = () => stopSpokenSession();
        window.speechSynthesis.speak(utter);
      }
    });

    aiCopyBtn?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(lastFullScript);
        trackEvent('affirmation_copy', { mode: aiMode.value });
        const orig = aiCopyBtn.textContent;
        aiCopyBtn.textContent = 'Copied Script ✓';
        setTimeout(() => { aiCopyBtn.textContent = orig; }, 2200);
      } catch {
        // clipboard blocked silently
      }
    });

    aiToPostcardBtn?.addEventListener('click', () => {
      const studioQuote = document.getElementById('studio-quote');
      if (!studioQuote) return;
      const fallbackSlogans = {
        wealth: 'I Attract Abundance & Wealth ✦',
        meditation: 'Still Mind · Inner Luxury ☾',
        confidence: 'Poised Strength & Clarity ◆',
        rest: 'Moonlit Peace & Gratitude ☾',
      };
      const focus = sanitizeFocus(aiInput.value);
      const shortClaim = focus.length <= 32 ? `I Welcome ${focus} ✦` : '';
      const rawLine = shortClaim || fallbackSlogans[aiMode.value] || 'Living in a Dream · Abundance ✦';
      studioQuote.value = rawLine.slice(0, 44);
      studioQuote.dispatchEvent(new Event('input'));
      trackEvent('affirmation_send_to_postcard', { mode: aiMode.value });
      document.getElementById('connect')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });

    aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSpeakingSession) stopSpokenSession();
      renderAiSession();
      trackEvent('affirmation_generate', { mode: aiMode.value, source: 'form' });
    });

    aiMode.addEventListener('change', () => {
      if (isSpeakingSession) stopSpokenSession();
      renderAiSession();
      trackEvent('affirmation_generate', { mode: aiMode.value, source: 'mode_select' });
    });

    aiChipButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isSpeakingSession) stopSpokenSession();
        aiInput.value = btn.dataset.aiChip || '';
        renderAiSession();
        trackEvent('affirmation_generate', { mode: aiMode.value, source: 'chip' });
      });
    });

    aiPresetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isSpeakingSession) stopSpokenSession();
        aiPresetButtons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        btn.setAttribute('aria-pressed', 'true');
        if (btn.dataset.aiPreset) aiMode.value = btn.dataset.aiPreset;
        if (btn.dataset.aiTopic) aiInput.value = btn.dataset.aiTopic;
        renderAiSession();
        trackEvent('affirmation_generate', { mode: aiMode.value, source: 'preset' });
      });
    });

    window.addEventListener('beforeunload', stopSpokenSession);
    renderAiSession();
  }
})();
