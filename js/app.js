/* ==========================================================================
   Lily Bell Melody — Interactive Music, Visuals, Parallax & Accessibility
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  // --------------------------------------------------------------------------
  // 1. Artwork & Track Catalog (100% synced with assets/ in repo)
  // --------------------------------------------------------------------------
  const ARTWORKS = [
    { slug: 'living-in-a-dream-cover', title: 'Living in a Dream — Single Cover', cat: 'covers', label: 'Single Cover', desc: 'Golden hour palm avenue in Los Angeles illuminated by an ethereal winged fairy scattering stardust above Living in a Dream.' },
    { slug: 'living-in-a-dream-poster', title: 'Living in a Dream — Vertical Poster', cat: 'covers', label: 'Single Cover', desc: 'Vertical edition artwork for Living in a Dream featuring tall California palms at sunset and golden fairy shimmer.' },
    { slug: 'velvet-light-cover', title: 'Velvet Light — Neon Skyline Artwork', cat: 'visuals', label: 'Visual Art', desc: 'Standalone midnight skyline artwork with glowing magenta, peach, and electric cyan light ribbons — separated from music per Lily Bell.' },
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
      era: 'velvet',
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
    dream: '#825600',
    vision: '#b5841c',
    velvet: '#0b0d13'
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
    btn.addEventListener('click', () => setEra(btn.dataset.setEra));
  });

  try {
    const savedEra = localStorage.getItem('lilybell-era');
    if (savedEra && ['dream', 'vision', 'velvet'].includes(savedEra)) {
      setEra(savedEra);
    }
  } catch {
    // ignore
  }

  // --------------------------------------------------------------------------
  // 5. Celestial Moons, Stars & Gold/Silver Glitter Dust Canvas
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('sparkle-canvas');
  const sparkleToggleBtn = document.getElementById('toggle-sparkles');
  let sparklesUserEnabled = true;

  if (canvas) {
    const ctx = canvas.getContext('2d');
    const particles = [];
    let rafId = null;
    let pageVisible = !document.hidden;
    const isDarkTheme = () => document.documentElement.getAttribute('data-era') === 'velvet';
    const goldLight = ['#c58d19', '#a87209', '#d9a42e', '#f3c85c'];
    const silverLight = ['#64748b', '#94a3b8', '#ffffff', '#e2e8f0'];
    const goldDark = ['#ffe89e', '#f3c85c', '#d9a42e', '#e7ba4b'];
    const silverDark = ['#ffffff', '#eef2f8', '#cbd5e1', '#94a3b8'];

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnParticle(x, y, burst = false) {
      const cap = window.innerWidth < 640 ? 96 : 155;
      if (particles.length > cap) particles.shift();
      const roll = Math.random();
      const kind = burst
        ? (roll < 0.78 ? 'dust' : 'star')
        : (roll < 0.13 ? 'moon' : roll < 0.36 ? 'star' : 'dust');
      const useGold = Math.random() < 0.56;
      const palette = isDarkTheme()
        ? (useGold ? goldDark : silverDark)
        : (useGold ? goldLight : silverLight);

      particles.push({
        kind,
        points: roll > 0.25 ? 6 : 4,
        x: x ?? Math.random() * window.innerWidth,
        y: y ?? (burst ? window.innerHeight * 0.5 : window.innerHeight + Math.random() * 40),
        vx: (Math.random() - 0.5) * (burst ? 1.8 : 0.36),
        vy: burst ? -Math.random() * 1.6 - 0.4 : -(Math.random() * 0.48 + 0.14),
        size: kind === 'moon'
          ? Math.random() * 5.8 + 5.8
          : kind === 'star'
            ? Math.random() * 3.1 + 2.1
            : Math.random() * 2.2 + 0.85,
        angle: (Math.random() - 0.5) * 0.8,
        spin: (Math.random() - 0.5) * 0.008,
        alpha: burst ? 0.94 : Math.random() * 0.48 + 0.46,
        phase: Math.random() * Math.PI * 2,
        decay: burst ? 0.015 : 0.0012,
        useGold,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }

    function drawCrescentMoon(p) {
      const r = p.size;
      ctx.beginPath();
      ctx.arc(0, 0, r, -Math.PI * 0.35, Math.PI * 0.85, false);
      ctx.quadraticCurveTo(-r * 0.18, r * 0.12, Math.cos(-Math.PI * 0.35) * r, Math.sin(-Math.PI * 0.35) * r);
      ctx.closePath();
      ctx.fill();
    }

    function drawCelestialStar(p) {
      const arms = p.points || 4;
      const outer = p.size * 2.15;
      const inner = p.size * 0.42;
      ctx.beginPath();
      for (let i = 0; i < arms; i++) {
        ctx.rotate((Math.PI * 2) / arms);
        ctx.lineTo(0, outer);
        ctx.quadraticCurveTo(inner * 0.4, inner * 0.4, outer * 0.72, 0);
      }
      ctx.closePath();
      ctx.fill();
    }

    function drawGlitterDust(p, now) {
      const twinkle = 0.42 + 0.58 * Math.abs(Math.sin(now * 0.0045 + p.phase));
      ctx.globalAlpha = Math.max(0, p.alpha * twinkle);
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    function seedInitialParticles() {
      const seedCount = window.innerWidth < 640 ? 58 : 96;
      for (let i = 0; i < seedCount; i++) {
        spawnParticle(Math.random() * window.innerWidth, Math.random() * window.innerHeight, false);
      }
    }

    function tickParticles(now) {
      if (!pageVisible || !sparklesUserEnabled || prefersReducedMotion()) {
        rafId = null;
        return;
      }
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const target = w < 640 ? 64 : 114;
      if (particles.length < target && Math.random() < 0.6) {
        spawnParticle();
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y < -28 || p.x < -28 || p.x > w + 28) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        if (p.kind !== 'dust') {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 7;
        }
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        if (p.kind === 'moon') drawCrescentMoon(p);
        else if (p.kind === 'star') drawCelestialStar(p);
        else drawGlitterDust(p, now);
        ctx.restore();
      }
      rafId = requestAnimationFrame(tickParticles);
    }

    function startSparkles() {
      if (rafId || !pageVisible || !sparklesUserEnabled || prefersReducedMotion()) return;
      resizeCanvas();
      if (particles.length === 0) seedInitialParticles();
      rafId = requestAnimationFrame(tickParticles);
    }

    function stopSparkles() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    window.addEventListener('pointermove', (e) => {
      if (!sparklesUserEnabled || prefersReducedMotion() || Math.random() > 0.35) return;
      spawnParticle(e.clientX, e.clientY, true);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      pageVisible = !document.hidden;
      if (pageVisible) startSparkles();
      else stopSparkles();
    });

    window.addEventListener('resize', resizeCanvas, { passive: true });
    reducedMotionQuery.addEventListener('change', (e) => {
      if (e.matches) stopSparkles();
      else startSparkles();
    });

    if (sparkleToggleBtn) {
      sparkleToggleBtn.addEventListener('click', () => {
        sparklesUserEnabled = !sparklesUserEnabled;
        sparkleToggleBtn.textContent = sparklesUserEnabled ? 'Pause Stars & Dust' : 'Play Stars & Dust';
        if (sparklesUserEnabled) startSparkles();
        else stopSparkles();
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
    if (audioCtx || !audio) return;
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
    if (!audio || audio.paused) {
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

  function syncPlayUI(isPlaying) {
    vinylDock?.classList.toggle('is-playing', isPlaying);
    heroStage?.classList.toggle('is-playing', isPlaying);
    deckVisual?.classList.toggle('is-playing', isPlaying);

    const dockBtn = document.getElementById('dock-play-btn');
    if (dockBtn) {
      dockBtn.innerHTML = isPlaying
        ? '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
        : '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
      dockBtn.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
    }
    const heroBtn = document.getElementById('hero-play-btn');
    if (heroBtn) {
      heroBtn.textContent = isPlaying ? 'Pause Music' : 'Drop the Needle · Play Music';
    }
    const headerBtn = document.getElementById('header-sound-btn');
    if (headerBtn) {
      headerBtn.textContent = isPlaying ? '♪ Music On' : '♪ Play Music';
    }
    if (dockPrompt) {
      dockPrompt.textContent = isPlaying
        ? '♪ Now playing Lily Bell’s silver & gold soundtrack'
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
      playAudio();
    }
  }

  async function playAudio(fromUserGesture = true) {
    if (!audio) return;
    userExplicitlyPaused = false;
    // Pause any playing local video so audio tracks don't clash
    document.querySelectorAll('.cinema-video').forEach((v) => v.pause());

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
    } catch {
      syncPlayUI(false);
    }
  }

  function pauseAudio(byUser = true) {
    if (!audio) return;
    if (byUser) userExplicitlyPaused = true;
    audio.pause();
    syncPlayUI(false);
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
      if (audio.paused && !userExplicitlyPaused) {
        const unlockOnGesture = (e) => {
          if (userExplicitlyPaused) return;
          if (e.target.closest('.cinema-video') || e.target.closest('#dock-play-btn')) return;
          playAudio(true);
        };
        window.addEventListener('pointerdown', unlockOnGesture, { once: true });
      }
    });
  }

  // Pause background jukebox when a user plays a Cinema video reel
  document.querySelectorAll('.cinema-video').forEach((video) => {
    video.addEventListener('play', () => {
      if (audio && !audio.paused) pauseAudio(false);
    });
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

  function renderLightbox(slug) {
    const idx = ARTWORKS.findIndex((a) => a.slug === slug);
    if (idx === -1) return;
    currentArtIndex = idx;
    const item = ARTWORKS[idx];
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCat) lightboxCat.textContent = item.label;
    if (lightboxDesc) lightboxDesc.textContent = item.desc;
    if (lightboxImg) {
      lightboxImg.src = `assets/images/${item.slug}.webp`;
      lightboxImg.alt = item.desc;
    }
  }

  function openLightbox(slug) {
    renderLightbox(slug);
    if (lightboxDialog && !lightboxDialog.open) {
      lightboxDialog.showModal();
    }
  }

  function stepLightbox(delta) {
    const list = visibleArtworks();
    const curItem = ARTWORKS[currentArtIndex];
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
    const trigger = e.target.closest('[data-open-art]');
    if (trigger) {
      openLightbox(trigger.dataset.openArt);
    }
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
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

    ytContainer.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.className = 'yt-embed-frame';
    iframe.src = `https://www.youtube-nocookie.com/embed/${item.embedId}?autoplay=1&rel=0`;
    iframe.title = item.title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    ytContainer.appendChild(iframe);

    videoDialog.showModal();
  }

  videoDialog?.addEventListener('close', () => {
    if (ytContainer) ytContainer.innerHTML = '';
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
    if (montageSyncFrameWrap) montageSyncFrameWrap.innerHTML = '';
    if (montageSyncBtn) montageSyncBtn.setAttribute('aria-expanded', 'false');
    if (montageVideo) montageVideo.muted = false;
  }

  montageSyncBtn?.addEventListener('click', () => {
    if (!montageSyncTray || !montageSyncFrameWrap) return;
    if (!montageSyncTray.hidden) {
      stopMontageSync();
      return;
    }
    pauseAudio(false);
    document.querySelectorAll('.cinema-video').forEach((v) => {
      if (v !== montageVideo) v.pause();
    });

    montageSyncFrameWrap.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.className = 'cinema-sync-frame';
    iframe.src = `https://www.youtube-nocookie.com/embed/${YOUTUBE_SINGLES.dream.embedId}?autoplay=1&rel=0`;
    iframe.title = 'Living in a Dream — Official Soundtrack Player';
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
      const art = ARTWORKS.find((a) => a.slug === slug) || ARTWORKS[0];
      const src = `assets/images/${slug}.webp`;

      const renderWithImg = (img) => {
        const w = studioCanvas.width;
        const h = studioCanvas.height;
        const grad = sctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#eef2f7');
        grad.addColorStop(0.5, '#d5dce7');
        grad.addColorStop(1, '#ede3c6');
        sctx.fillStyle = grad;
        sctx.fillRect(0, 0, w, h);

        sctx.strokeStyle = '#c58d19';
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
        sctx.strokeStyle = '#d49b1a';
        sctx.lineWidth = 2.5;
        sctx.beginPath();
        sctx.roundRect(pad, pad, boxW, boxH, 24);
        sctx.stroke();

        // Signature caption bar
        sctx.fillStyle = '#111319';
        sctx.font = 'italic 700 30px Georgia, serif';
        sctx.textAlign = 'left';
        sctx.fillText(quote, pad + 6, h - 56);

        sctx.fillStyle = '#7a5200';
        sctx.font = '700 17px system-ui, sans-serif';
        sctx.fillText(`LILY BELL · ${art.title.toUpperCase()}`, pad + 6, h - 26);

        sctx.textAlign = 'right';
        sctx.fillStyle = '#39404f';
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
      } catch {
        // fallback ignored
      }
    });

    drawPostcard();
  }

  // --------------------------------------------------------------------------
  // 11. Interactive AI Affirmation & Guided Meditation Composer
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
        label: 'Midnight Sterling Evening Unwind',
        intro: (focus) => `Dim your surroundings beneath silver moonlight. Release today’s noise and soften your attention around ${focus}.`,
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
      const cleaned = (raw || '').replace(/[\r\n<>]+/g, ' ').replace(/\s+/g, ' ').trim();
      return cleaned.slice(0, 72) || 'financial abundance and serene confidence';
    }

    function detectAutoThemeNote(focus) {
      const lower = focus.toLowerCase();
      if (/money|wealth|income|rich|cash|prosper|million|luxur|career|business/.test(lower)) {
        return 'Prosperity Focus · 24k Gold Series';
      }
      if (/sleep|rest|night|calm|peace|anxiety|stress|heal|meditat/.test(lower)) {
        return 'Evening Rest · Sterling Moon Series';
      }
      return 'Personalized · Silver & Gold Studio';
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
      if (aiBreathPill && !isSpeakingSession) aiBreathPill.textContent = '4-4-6 Breath · Ready';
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
      if (!lastFullScript) renderAiSession();
      isSpeakingSession = true;
      aiSpeakBtn.textContent = '■ Stop Guided Session';
      startBreathGuide();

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
      if (!lastFullScript) renderAiSession();
      try {
        await navigator.clipboard.writeText(lastFullScript);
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
      const clipped = rawLine.length <= 44
        ? rawLine
        : rawLine.slice(0, 44).replace(/\s+\S*$/, '').trim();
      studioQuote.value = clipped || rawLine.slice(0, 44);
      studioQuote.dispatchEvent(new Event('input'));
      document.getElementById('connect')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });

    aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSpeakingSession) stopSpokenSession();
      renderAiSession();
    });

    aiMode.addEventListener('change', () => {
      if (isSpeakingSession) stopSpokenSession();
      renderAiSession();
    });

    aiChipButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isSpeakingSession) stopSpokenSession();
        aiInput.value = btn.dataset.aiChip || '';
        renderAiSession();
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
      });
    });

    window.addEventListener('beforeunload', stopSpokenSession);
    renderAiSession();
  }
})();
