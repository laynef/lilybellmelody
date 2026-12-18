'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createAppHarness } = require('./harness');

const wait = (ms = 20) => new Promise((r) => setTimeout(r, ms));

test('Fallbacks Unit: 404 / minimal DOM initializes safely with zero errors when canvas, audio, lookbook & studio are absent', async () => {
  const h = createAppHarness({
    htmlFile: '404.html',
    cssSupports: () => true,
    hasClosedBy: true,
    hasMediaLoading: true,
    hasViewTransition: 'none',
    audioContextMode: 'none',
    hasSpeechSynthesis: false,
    localStorageThrows: true,
    initialSavedChime: 'muted',
  });
  try {
    assert.equal(h.document.title.includes('Page Not Found'), true);
    assert.equal(h.document.getElementById('sparkle-canvas'), null);
    h.window.dispatchEvent(new h.window.MouseEvent('pointerdown', { bubbles: true, clientX: 20, clientY: 20 }));
  } finally {
    await h.teardown();
  }
});

test('Fallbacks Unit: CSS fallbacks, IntersectionObserver lazy video, parallax, WAAPI carousel & top-layer dialog edge cases', async () => {
  const h = createAppHarness({
    reducedMotion: false,
    cssSupports: () => false, // forces scroll progress, header condensed, parallax & WAAPI carousel
    hasMediaLoading: false,
    hasClosedBy: false,
    hasIntersectionObserver: true,
    hasViewTransition: 'throw',
    localStorageThrows: true,
    audioContextMode: 'throw',
    dialogAnimationsMode: 'hang', // exercises 450ms animation timeout fallback
    clipboardRejects: true,
    canvasToDataUrlThrows: true,
    hasGtag: false,
    voices: [{ lang: 'en-GB', name: 'Daniel' }], // hits second .find() fallback voice
  });
  try {
    // AudioContext constructor throwing on click chime
    h.document.body.dispatchEvent(new h.window.MouseEvent('pointerdown', { bubbles: true, clientX: 100, clientY: 100 }));

    // Toggle chime off with throwing localStorage
    h.document.getElementById('chime-toggle-btn').click();
    assert.equal(h.document.getElementById('chime-toggle-label').textContent.trim(), 'Chime Muted');

    // Scroll down/up for progress bar, condensed header, parallax layer calculation, carousel WAAPI
    h.window.scrollY = 250;
    h.window.dispatchEvent(new h.window.Event('scroll'));
    assert.equal(h.document.getElementById('site-header').classList.contains('is-condensed'), true);
    assert.notEqual(h.document.getElementById('scroll-progress').style.transform, '');

    // Trigger lazy video IntersectionObserver + parallax IntersectionObserver
    for (const io of h.ioInstances) {
      const targets = [...io.observed];
      if (targets.length > 0) {
        io.trigger(targets.map((target) => ({ target, isIntersecting: false })));
        io.trigger(targets.map((target) => ({ target, isIntersecting: true })));
      }
    }
    h.window.dispatchEvent(new h.window.Event('scroll'));
    h.document.querySelector('.carousel-scroller').dispatchEvent(new h.window.Event('scroll'));

    // Test closedBy fallback backdrop pointerdown/pointerup outside dialog vs inside, and Esc cancel + 450ms hang timeout
    const lb = h.document.getElementById('lightbox-dialog');
    h.document.querySelector('[data-open-art]').click();
    assert.equal(lb.open, true);

    // Click inside dialog bounds -> stays open
    lb.dispatchEvent(new h.window.MouseEvent('pointerdown', { clientX: 250, clientY: 250 }));
    lb.dispatchEvent(new h.window.MouseEvent('pointerup', { clientX: 250, clientY: 250 }));
    assert.equal(lb.open, true);

    // Press outside (clientX < left), release outside -> closes after 450ms hang timeout
    lb.dispatchEvent(new h.window.MouseEvent('pointerdown', { clientX: 10, clientY: 250 }));
    lb.dispatchEvent(new h.window.MouseEvent('pointerup', { clientX: 10, clientY: 250 }));
    await wait(500);
    assert.equal(lb.open, false);

    // Cancel event (Esc key)
    h.document.querySelector('[data-open-art]').click();
    lb.dispatchEvent(new h.window.Event('cancel', { cancelable: true }));
    await wait(500);
    assert.equal(lb.open, false);

    // Close already-closed dialog safely
    h.document.getElementById('lightbox-close').click();

    // ViewTransition throwing falls back synchronously
    h.document.querySelector('[data-set-era="vision"]').click();
    assert.equal(h.document.documentElement.getAttribute('data-era'), 'vision');

    // Equalizer fallback cosine branch when AudioContext constructor threw + dock playing
    h.document.getElementById('dock-play-btn').click();
    await wait(5);
    h.stepRaf(50);

    // Clipboard error, Canvas toDataURL error, fallback voice match
    h.document.getElementById('ai-copy-btn').click();
    h.document.getElementById('studio-download').click();
    h.document.getElementById('ai-speak-btn').click();
    assert.equal(h.spokenUtterances[0].voice.name, 'Daniel');
    await wait(5);
  } finally {
    await h.teardown();
  }
});

test('Fallbacks Unit: Supports native overlay & allow-discrete transitions, cleared data-closing guard, lazy video fallback, [data-play-track], no-voice TTS, webkitAudioContext, missing sub-elements', async () => {
  const customHtml = `<!DOCTYPE html>
  <html lang="en" data-era="dream">
  <head><title>Slim</title></head>
  <body>
    <canvas id="sparkle-canvas"></canvas>
    <button id="chime-toggle-btn">Chime On</button>
    <audio id="jukebox-audio"></audio>
    <button id="dock-play-btn">Play</button>
    <button data-play-track="1">Play Track 1</button>
    <button data-play-track="invalid">Play Default Track</button>
    <button id="montage-sync-btn">Sync</button>
    <video class="cinema-video" loading="lazy" poster="a.webp" preload="metadata" data-bg-autoplay></video>
    <video class="cinema-video" loading="lazy" preload="none"></video>
    <button class="filter-btn" data-filter="x">Filter X</button>
    <div id="lookbook-grid">
      <div class="art-card">No data-cat</div>
    </div>
    <dialog id="lightbox-dialog"></dialog>
    <button id="lightbox-close">Close</button>
    <form id="ai-composer-form">
      <input id="ai-intention-input" value="Wealth">
      <select id="ai-mode-select"><option value="wealth">Wealth</option></select>
      <ul id="ai-affirmations-list"></ul>
      <button id="ai-speak-btn" type="button">Speak</button>
      <button id="ai-to-postcard-btn" type="button">Send</button>
      <button data-ai-chip="">Empty Chip</button>
      <button data-ai-preset="" data-ai-topic="">Preset</button>
    </form>
  </body>
  </html>`;

  const h = createAppHarness({
    customHtml,
    cssSupports: () => true,
    simulateDisplayTransition: true,
    hasViewTransition: 'none',
    hasMediaLoading: false,
    hasIntersectionObserver: true,
    audioContextMode: 'webkit',
    dialogAnimationsMode: 'fast',
    hasSpeechSynthesis: false,
    reducedMotion: true,
    localStorageThrows: false,
    initialSavedEra: 'not-an-era',
    initialSavedChime: 'muted',
  });
  try {
    // Also exercise muted localStorage restore branch without toggle button (`#chime-toggle-btn` absent in slim customHtml)
    h.document.body.dispatchEvent(new h.window.MouseEvent('pointerdown', { bubbles: true, clientX: 15, clientY: 15 }));
    // Trigger lazy video IntersectionObserver entries (non-intersecting + intersecting with & without poster/preload)
    for (const io of h.ioInstances) {
      const targets = [...io.observed];
      if (targets.length > 0) {
        io.trigger(targets.map((target) => ({ target, isIntersecting: false })));
        io.trigger(targets.map((target) => ({ target, isIntersecting: true })));
      }
    }

    // Video already playing (not reduced motion -> toggle to false with video pausedState = false)
    const vid = h.document.querySelector('video');
    vid.pausedState = false;
    h.setReducedMotion(false);
    // And reducedMotion false when paused
    vid.pausedState = true;
    h.setReducedMotion(true);
    h.setReducedMotion(false);

    // webkitAudioContext equalizer + [data-play-track] valid & invalid fallback + missing themeColorMeta setEra
    h.document.querySelector('[data-play-track="1"]').click();
    h.document.querySelector('[data-play-track="invalid"]').click();
    await wait(5);
    h.stepRaf(30);

    // Missing studio-quote early return on aiToPostcard
    h.document.getElementById('ai-to-postcard-btn').click();
    // Missing speechSynthesis + track 0
    h.document.getElementById('ai-speak-btn').click();
    // Empty chip & empty preset attribute + missing montage tray + art-card missing data-cat
    h.document.querySelector('[data-ai-chip]').click();
    h.document.querySelector('[data-ai-preset]').click();
    h.document.getElementById('montage-sync-btn').click();
    h.document.querySelector('.filter-btn').click();

    // Dialog open -> close TWICE with supportsTopLayerExit() returning true (hits cached supportsDisplayTransition)
    const dlg = h.document.getElementById('lightbox-dialog');
    dlg.showModal();
    h.document.getElementById('lightbox-close').click();
    await wait(10);
    assert.equal(dlg.open, false);
    dlg.showModal();
    h.document.getElementById('lightbox-close').click();
    await wait(10);
    assert.equal(dlg.open, false);

    // Unconditional click not targeting [data-open-art]
    h.document.body.click();
  } finally {
    await h.teardown();
  }

  // Test data-closing cleared guard + CSS.supports('overlay') true while transition-behavior false (lines 100-102)
  const h2 = createAppHarness({
    customHtml,
    cssSupports: (prop) => prop === 'overlay',
    dialogAnimationsMode: 'cleared',
    hasIntersectionObserver: true,
    audioContextMode: 'none',
    audioPlayShouldReject: true,
  });
  try {
    const dlg = h2.document.getElementById('lightbox-dialog');
    dlg.showModal();
    h2.document.getElementById('lightbox-close').click();
    await wait(10);
    assert.equal(dlg.open, true); // remained open because data-closing cleared before close
    // Exercise !AC setupAnalyser & !AC playFairyChime branch (`audioContextMode: 'none'`)
    h2.document.body.dispatchEvent(new h2.window.MouseEvent('pointerdown', { bubbles: true, clientX: 40, clientY: 40 }));
    h2.document.getElementById('dock-play-btn').click();
    await wait(5);
  } finally {
    await h2.teardown();
  }

  // Exercise !audio guards on loadTrack, pauseAudio & non-matching SpeechSynthesis voice list
  const noAudioHtml = `<!DOCTYPE html><html><body>
    <button data-play-track="0">Track</button>
    <button data-open-yt="dream">YT</button>
    <dialog id="video-dialog"><div id="yt-embed-container"></div></dialog>
    <form id="ai-composer-form">
      <input id="ai-intention-input" value="Calm">
      <select id="ai-mode-select"><option value="wealth">Wealth</option></select>
      <ul id="ai-affirmations-list"></ul>
      <button id="ai-speak-btn" type="button">Speak</button>
    </form>
  </body></html>`;
  const h3 = createAppHarness({
    customHtml: noAudioHtml,
    cssSupports: () => true,
    hasSpeechSynthesis: true,
    voices: [{ lang: 'ja-JP', name: 'Kyoko' }],
  });
  try {
    h3.document.querySelector('[data-play-track]').click();
    h3.document.querySelector('[data-open-yt]').click();
    assert.equal(h3.document.getElementById('video-dialog').open, true);
    h3.document.getElementById('ai-speak-btn').click();
    assert.equal(h3.spokenUtterances[0].voice, null);
  } finally {
    await h3.teardown();
  }
});
