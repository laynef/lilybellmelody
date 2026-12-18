'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createAppHarness } = require('./harness');

const wait = (ms = 20) => new Promise((r) => setTimeout(r, ms));

test('Features Integration: Era theme switcher persists & updates meta/attributes across Platinum, Gilded, Midnight', async () => {
  const h = createAppHarness({
    hasViewTransition: 'async',
    initialSavedEra: 'midnight',
  });
  try {
    await wait(5);
    assert.equal(h.document.documentElement.getAttribute('data-era'), 'midnight');
    assert.equal(h.document.getElementById('theme-color-meta').getAttribute('content'), '#052018');

    const visionBtn = h.document.querySelector('[data-set-era="vision"]');
    visionBtn.click();
    await wait(5);
    assert.equal(h.document.documentElement.getAttribute('data-era'), 'vision');
    assert.equal(visionBtn.getAttribute('aria-pressed'), 'true');
    assert.equal(h.store.get('lilybell-era'), 'vision');
    assert.deepEqual(
      h.gtagEvents.find((e) => e.name === 'era_select'),
      { cmd: 'event', name: 'era_select', params: { era: 'vision' } },
    );

    // Also test unknown era value branch cleanly
    visionBtn.dataset.setEra = 'custom-unknown';
    visionBtn.click();
    await wait(5);
    assert.equal(h.document.documentElement.getAttribute('data-era'), 'custom-unknown');
  } finally {
    await h.teardown();
  }
});

test('Features Integration: Parallax gold fairy dust, 4/5-point stars, radial click burst & fairy chime toggle', async () => {
  const h = createAppHarness({
    innerWidth: 390,
    innerHeight: 844,
    devicePixelRatio: 0, // hits `|| 1` fallback
    initialSavedEra: 'midnight',
    audioContextMode: 'suspended',
    hasViewTransition: 'none',
  });
  const origRandom = Math.random;
  try {
    // Low Math.random (< 0.34 depth + < 0.28 streak + pointermove burst)
    Math.random = () => 0.1;
    h.window.dispatchEvent(new h.window.Event('resize'));
    h.window.scrollY = 120;
    h.stepRaf(100);
    h.stepRaf(200);
    for (let i = 0; i < 25; i++) {
      h.window.dispatchEvent(new h.window.MouseEvent('pointermove', { clientX: 120 + i, clientY: 160 }));
    }

    // Trigger interactive radial click burst + Web Audio fairy chime
    const titleEl = h.document.getElementById('main-content');
    titleEl.dispatchEvent(new h.window.MouseEvent('pointerdown', { bubbles: true, clientX: 200, clientY: 260 }));
    assert.equal(h.chimeNotesPlayed.length >= 6, true);

    // Clicking inside .cinema-video still spawns visual burst but skips chime
    const prevNotes = h.chimeNotesPlayed.length;
    h.document.querySelector('.cinema-video').dispatchEvent(new h.window.MouseEvent('pointerdown', { bubbles: true, clientX: 150, clientY: 300 }));
    assert.equal(h.chimeNotesPlayed.length, prevNotes);

    // Toggle corner chime sound button off -> mute suppresses chime -> toggle back on plays chime
    const chimeBtn = h.document.getElementById('chime-toggle-btn');
    const chimeLabel = h.document.getElementById('chime-toggle-label');
    assert.equal(chimeLabel.textContent.trim(), 'Chime On');
    chimeBtn.click(); // mute
    assert.equal(chimeLabel.textContent.trim(), 'Chime Muted');
    assert.equal(chimeBtn.classList.contains('is-muted'), true);
    assert.equal(h.store.get('lilybell-chime'), 'muted');
    titleEl.dispatchEvent(new h.window.MouseEvent('pointerdown', { bubbles: true, clientX: 180, clientY: 220 }));
    assert.equal(h.chimeNotesPlayed.length, prevNotes);
    chimeBtn.click(); // re-enable
    assert.equal(chimeLabel.textContent.trim(), 'Chime On');
    assert.equal(h.store.get('lilybell-chime'), 'on');
    assert.equal(h.chimeNotesPlayed.length > prevNotes, true);

    // Mid & High Math.random (> 0.34, > 0.68 depth + pointermove skip + fromBottom dust)
    Math.random = () => 0.45;
    h.stepRaf(260);
    Math.random = () => 0.95;
    h.window.dispatchEvent(new h.window.MouseEvent('pointermove', { clientX: 10, clientY: 10 }));

    // Toggle to light emerald nuance & resize to desktop width (>= 640) and step multiple frames so burst/ambient decay & wrap
    h.document.querySelector('[data-set-era="dream"]').click();
    h.window.innerWidth = 1440;
    h.window.innerHeight = 900;
    h.window.dispatchEvent(new h.window.Event('resize'));
    for (let i = 0; i < 6; i++) {
      Math.random = () => (i % 2 === 0 ? 0.2 : 0.9);
      h.stepRaf(300 + i * 2500);
    }

    // Exercise wrap-arounds / expiry & scroll parallax down+up across tiny viewport
    h.window.innerWidth = 40;
    h.window.innerHeight = 12;
    Math.random = () => 0.1;
    h.window.dispatchEvent(new h.window.Event('resize'));
    // Fill burstParticles cap (>= 160) & step down so stars + dust + burst expire & wrap both p.y < -28 and p.y > h + 28
    for (let k = 0; k < 8; k++) {
      titleEl.dispatchEvent(new h.window.MouseEvent('pointerdown', { bubbles: true, clientX: 20, clientY: 6 }));
    }
    for (let i = 0; i < 120; i++) {
      h.window.scrollY = i % 2 === 0 ? 200 : -200;
      Math.random = () => (i === 119 ? 0.9 : 0.1);
      h.stepRaf(20000 + i * 50);
    }
    Math.random = () => 0.95;
    h.window.dispatchEvent(new h.window.Event('resize'));
    for (let i = 0; i < 120; i++) {
      h.stepRaf(26500 + i * 50);
    }

    // Visibility change & fairy dust toggle & reduced motion listener
    const toggleBtn = h.document.getElementById('toggle-sparkles');
    assert.equal(toggleBtn.textContent.trim(), 'Pause Fairy Dust');
    toggleBtn.click();
    assert.equal(toggleBtn.textContent.trim(), 'Play Fairy Dust');
    // Calling start/pointerdown/pointermove while paused hits early returns
    h.window.dispatchEvent(new h.window.MouseEvent('pointerdown', { clientX: 50, clientY: 50 }));
    h.window.dispatchEvent(new h.window.MouseEvent('pointermove', { clientX: 50, clientY: 50 }));
    toggleBtn.click();
    assert.equal(toggleBtn.textContent.trim(), 'Pause Fairy Dust');

    // Hit early guard in tickCelestial when reduced-motion changes just as queued RAF fires
    h.setReducedMotion(true, false);
    h.stepRaf(26000);
    h.setReducedMotion(false, false);
    h.document.hidden = true;
    h.document.dispatchEvent(new h.window.Event('visibilitychange'));
    h.document.hidden = false;
    h.document.dispatchEvent(new h.window.Event('visibilitychange'));

    h.setReducedMotion(true);
    h.stepRaf(26100);
    h.setReducedMotion(false);
    h.stepRaf(26200);

    assert.equal(h.canvasSpy.ops.includes('fill'), true);
    assert.equal(h.canvasSpy.ops.includes('stroke'), true);
    const shimmerEvents = h.gtagEvents.filter((e) => e.name === 'shimmer_toggle').map((e) => e.params.enabled);
    assert.deepEqual(shimmerEvents, [false, true]);
    const chimeEvents = h.gtagEvents.filter((e) => e.name === 'chime_toggle').map((e) => e.params.enabled);
    assert.deepEqual(chimeEvents, [false, true]);
  } finally {
    Math.random = origRandom;
    await h.teardown();
  }
});

test('Features Integration: Music jukebox, blocked autoplay first-gesture unlock, cinema pause, and equalizer', async () => {
  const h = createAppHarness({
    audioPlayShouldReject: true,
    audioContextMode: 'suspended',
  });
  try {
    await wait(10);
    const audio = h.document.getElementById('jukebox-audio');
    assert.equal(audio.paused, true);

    // Ignored gesture targets first (.cinema-video and #dock-play-btn)
    const cinemaVid = h.document.querySelector('.cinema-video');
    cinemaVid.dispatchEvent(new h.window.MouseEvent('pointerdown', { bubbles: true }));
    const dockBtn = h.document.getElementById('dock-play-btn');
    dockBtn.dispatchEvent(new h.window.MouseEvent('pointerdown', { bubbles: true }));
  } finally {
    await h.teardown();
  }

  // Test clean gesture unlock after blocked autoplay
  const h2 = createAppHarness({
    audioPlayShouldReject: true,
    audioContextMode: 'suspended',
  });
  try {
    await wait(10);
    const audio = h2.document.getElementById('jukebox-audio');
    // Unblock audio before user gesture fires
    audio.play = function play() {
      this.pausedState = false;
      this.dispatchEvent(new h2.window.Event('play'));
      return Promise.resolve();
    };
    // First test ignored gesture on hero-stage -> still attaches `{ once: true }` wait: first pointerdown removes `{ once: true }` so test on hero directly!
    h2.document.getElementById('hero-stage').dispatchEvent(new h2.window.MouseEvent('pointerdown', { bubbles: true }));
    await wait(10);
    assert.equal(audio.paused, false);
    assert.equal(h2.document.getElementById('hero-play-btn').textContent.trim(), 'Pause Music');
    assert.equal(h2.document.getElementById('header-sound-btn').textContent.trim(), '♪ Music On');

    // Step equalizer RAF using AnalyserNode
    h2.stepRaf(50);

    // Muted autoplaying cinema reel keeps jukebox playing; unmuting or playing unmuted pauses jukebox
    const vids = [...h2.document.querySelectorAll('.cinema-video')];
    const vid = vids[0];
    const vid2 = vids[1];
    vid.muted = true;
    vid.pausedState = false;
    vid.dispatchEvent(new h2.window.Event('play'));
    assert.equal(audio.paused, false);

    // Unmuting an active reel pauses jukebox; volumechange while paused keeps audio playing
    vid2.muted = true;
    vid2.pausedState = true;
    vid2.dispatchEvent(new h2.window.Event('volumechange'));
    assert.equal(audio.paused, false);
    vid2.muted = false;
    vid2.pausedState = false;
    vid2.dispatchEvent(new h2.window.Event('volumechange'));
    assert.equal(audio.paused, true);

    // Starting jukebox keeps muted reel running and pauses unmuted reel
    h2.document.getElementById('hero-play-btn').click();
    await wait(5);
    assert.equal(audio.paused, false);
    assert.equal(vid.paused, false);
    assert.equal(vid2.paused, true);

    // Firing cinema unmuted play when audio is already playing pauses audio; second fire hits !audio.paused false branch
    vid.muted = false;
    vid.pausedState = false;
    vid.dispatchEvent(new h2.window.Event('play'));
    assert.equal(audio.paused, true);
    vid.dispatchEvent(new h2.window.Event('play'));
    vid.muted = true;

    // Next/prev track, minimize/expand, volume slider, track rows, data-play-track
    h2.document.getElementById('dock-next-btn').click();
    await wait(5);
    assert.equal(h2.document.getElementById('dock-title').textContent.trim(), 'Golden Hour in Los Angeles');
    h2.document.getElementById('dock-prev-btn').click();
    await wait(5);
    assert.equal(h2.document.getElementById('dock-title').textContent.trim(), 'Poolside Paradise (Ambient Synth)');

    h2.document.getElementById('dock-minimize-btn').click();
    assert.equal(h2.document.getElementById('vinyl-dock').classList.contains('is-minimized'), true);
    h2.document.getElementById('dock-expand-btn').click();
    assert.equal(h2.document.getElementById('vinyl-dock').classList.contains('is-minimized'), false);

    const slider = h2.document.getElementById('dock-volume');
    slider.value = '0.5';
    slider.dispatchEvent(new h2.window.Event('input'));
    assert.equal(audio.volume, 0.5);

    const secondRow = h2.document.querySelectorAll('.track-row')[2];
    secondRow.click();
    await wait(5);
    assert.equal(h2.document.getElementById('dock-title').textContent.trim(), 'Villa After Dusk');

    // Toggle play/pause via hero & dock button
    h2.document.getElementById('hero-play-btn').click();
    assert.equal(audio.paused, true);
    h2.stepRaf(80); // animateEq when audio.paused resets height to 20%
    h2.document.getElementById('dock-play-btn').click();
    await wait(5);
    assert.equal(audio.paused, false);

    const eventNames = h2.gtagEvents.map((e) => e.name);
    assert.equal(eventNames.includes('audio_play'), true);
    assert.equal(eventNames.includes('audio_pause'), true);
    assert.equal(eventNames.includes('track_select'), true);
    assert.equal(eventNames.includes('cinema_unmute_play'), true);
  } finally {
    await h2.teardown();
  }

  // Test userExplicitlyPaused guard inside pointerdown gesture unlock
  const h3 = createAppHarness({ audioPlayShouldReject: true });
  try {
    await wait(10);
    const audio3 = h3.document.getElementById('jukebox-audio');
    audio3.play = function play() {
      this.pausedState = false;
      this.dispatchEvent(new h3.window.Event('play'));
      return Promise.resolve();
    };
    h3.document.getElementById('hero-play-btn').click();
    await wait(5);
    h3.document.getElementById('hero-play-btn').click(); // pauseAudio(true) -> sets userExplicitlyPaused = true
    assert.equal(audio3.paused, true);
    h3.document.getElementById('hero-stage').dispatchEvent(new h3.window.MouseEvent('pointerdown', { bubbles: true }));
    await wait(5);
    assert.equal(audio3.paused, true); // stayed paused because userExplicitlyPaused prevented gesture unlock
  } finally {
    await h3.teardown();
  }
});

test('Features Integration: Lookbook 23-work filter, lightbox, carousel, cinema modal & synced Living in a Dream film', async () => {
  const h = createAppHarness({
    hasViewTransition: 'sync',
    videoPlayShouldReject: true,
  });
  try {
    // Filter lookbook to pop (8 works: daisy + 7 pop) and step lightbox within filtered category
    const popFilter = h.document.querySelector('.filter-btn[data-filter="pop"]');
    popFilter.click();
    assert.equal(popFilter.getAttribute('aria-pressed'), 'true');
    const visiblePop = [...h.document.querySelectorAll('#lookbook-grid .art-card')].filter((c) => !c.hidden);
    assert.equal(visiblePop.length, 8);

    // Step lightbox while activeFilter === 'pop' to test visibleArtworks() filtered branch
    h.document.querySelector('[data-open-art="vision-dancing-daisy-collage"]').click();
    h.document.getElementById('lightbox-next').click();
    assert.equal(h.document.getElementById('lightbox-title').textContent.trim(), 'Vision Dancing — 6-Panel Comic Spread');
    h.document.getElementById('lightbox-close').click();
    await wait(5);

    // Open Secret Garden coloring book official front cover in scoped book lightbox
    h.document.querySelector('[data-open-art="secret-garden-cover"]').click();
    assert.equal(h.document.getElementById('lightbox-title').textContent.trim(), "Lily Bell's Secret Garden — Official Cover");
    h.document.getElementById('lightbox-next').click();
    assert.equal(h.document.getElementById('lightbox-title').textContent.trim(), "Lily Bell's Secret Garden — Official Cover");
    h.document.getElementById('lightbox-close').click();
    await wait(5);

    // Filter back to all (23 works)
    h.document.querySelector('.filter-btn[data-filter="all"]').click();
    const visibleAll = [...h.document.querySelectorAll('#lookbook-grid .art-card')].filter((c) => !c.hidden);
    assert.equal(visibleAll.length, 23);

    // Open lightbox via [data-open-art] trigger, step prev/next & keyboard arrows
    const trigger = h.document.querySelector('[data-open-art="living-in-a-dream-cover"]');
    trigger.click();
    const lbDialog = h.document.getElementById('lightbox-dialog');
    assert.equal(lbDialog.open, true);
    assert.equal(h.document.getElementById('lightbox-title').textContent.trim(), 'Living in a Dream — Single Cover');

    // Open again while already open
    trigger.click();
    h.document.getElementById('lightbox-next').click();
    assert.equal(h.document.getElementById('lightbox-title').textContent.trim(), 'Living in a Dream — Vertical Poster');
    h.document.getElementById('lightbox-prev').click();
    assert.equal(h.document.getElementById('lightbox-title').textContent.trim(), 'Living in a Dream — Single Cover');

    lbDialog.dispatchEvent(new h.window.KeyboardEvent('keydown', { key: 'ArrowRight' }));
    lbDialog.dispatchEvent(new h.window.KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    lbDialog.dispatchEvent(new h.window.KeyboardEvent('keydown', { key: 'Tab' }));
    assert.equal(h.document.getElementById('lightbox-title').textContent.trim(), 'Living in a Dream — Single Cover');

    // Unknown slug guard & missing dialog click guard
    trigger.dataset.openArt = 'nonexistent-slug';
    trigger.click();
    h.document.getElementById('lightbox-close').click();
    await wait(5);
    assert.equal(lbDialog.open, false);

    // Carousel prev/next (both normal and reduced motion)
    h.document.getElementById('carousel-next').click();
    h.document.getElementById('carousel-prev').click();
    h.setReducedMotion(true);
    h.document.getElementById('carousel-next').click();
    h.document.getElementById('carousel-prev').click();
    h.setReducedMotion(false);

    // Synced Montage Play & Toggle Close + Stop
    const syncBtn = h.document.getElementById('montage-sync-btn');
    syncBtn.click();
    assert.equal(h.document.getElementById('montage-sync-tray').hidden, false);
    assert.equal(syncBtn.getAttribute('aria-expanded'), 'true');
    syncBtn.click();
    assert.equal(h.document.getElementById('montage-sync-tray').hidden, true);
    syncBtn.click();
    h.document.getElementById('montage-sync-stop').click();
    assert.equal(h.document.getElementById('montage-sync-tray').hidden, true);

    // YouTube Official Video Modal + Invalid Key Guard + Close clears iframe
    const ytBtn = h.document.querySelector('[data-open-yt="dream"]');
    ytBtn.click();
    const vDialog = h.document.getElementById('video-dialog');
    assert.equal(vDialog.open, true);
    assert.ok(h.document.getElementById('yt-embed-container').querySelector('iframe'));
    ytBtn.dataset.openYt = 'unknown-single';
    ytBtn.click();
    h.document.getElementById('video-dialog-close').click();
    await wait(5);
    assert.equal(vDialog.open, false);
    assert.equal(h.document.getElementById('yt-embed-container').innerHTML, '');

    // Mobile nav drawer open, link click, close button
    const navDialog = h.document.getElementById('mobile-nav-dialog');
    h.document.getElementById('mobile-menu-btn').click();
    assert.equal(navDialog.open, true);
    navDialog.querySelector('a').click();
    await wait(5);
    assert.equal(navDialog.open, false);
    h.document.getElementById('mobile-menu-btn').click();
    h.document.getElementById('mobile-nav-close').click();
    await wait(5);
    assert.equal(navDialog.open, false);

    const featureEventNames = new Set(h.gtagEvents.map((e) => e.name));
    assert.equal(featureEventNames.has('lookbook_filter'), true);
    assert.equal(featureEventNames.has('artwork_open'), true);
    assert.equal(featureEventNames.has('montage_sync_toggle'), true);
    assert.equal(featureEventNames.has('video_modal_open'), true);
  } finally {
    await h.teardown();
  }
});

test('Features Integration: Fan Postcard Studio + Guided Affirmations Studio (all 4 modes, speech, clipboard, postcard transfer)', async () => {
  const h = createAppHarness({
    voices: [{ lang: 'fr-FR', name: 'Amelie' }, { lang: 'en-US', name: 'Ava' }],
  });
  try {
    // Trigger initial MockImage onload for postcard preview -> renders canvas
    assert.equal(h.createdImages.length, 1);
    h.createdImages[0].onload();
    assert.equal(h.canvasSpy.ops.includes('drawImage'), true);

    // Empty artwork + quote fallbacks, uncached Secret Garden artwork (art.src branch) & cached fallback
    const select = h.document.getElementById('studio-artwork');
    const quote = h.document.getElementById('studio-quote');
    select.dispatchEvent(new h.window.Event('change')); // cached hit!
    select.value = 'secret-garden-cover';
    select.dispatchEvent(new h.window.Event('change'));
    assert.equal(h.createdImages.length, 2);
    h.createdImages[1].onload();
    const badOpt = h.document.createElement('option');
    badOpt.value = 'unknown-art';
    select.appendChild(badOpt);
    select.value = 'unknown-art';
    select.dispatchEvent(new h.window.Event('change'));
    const emptyOpt = h.document.createElement('option');
    emptyOpt.value = '';
    select.appendChild(emptyOpt);
    select.value = '';
    select.dispatchEvent(new h.window.Event('change'));
    quote.value = '';
    quote.dispatchEvent(new h.window.Event('input'));

    // Download PNG button click
    h.document.getElementById('studio-download').click();

    // Affirmations Studio: Presets, Chips, All 4 Modes, Sanitizing & Auto-theme
    const input = h.document.getElementById('ai-intention-input');
    const modeSelect = h.document.getElementById('ai-mode-select');
    const titleEl = h.document.getElementById('ai-output-title');
    const listEl = h.document.getElementById('ai-affirmations-list');

    const chip = h.document.querySelector('[data-ai-chip]');
    chip.click();
    assert.equal(listEl.querySelectorAll('li').length, 5);

    const preset = h.document.querySelectorAll('[data-ai-preset]')[2]; // Midnight Deep Reset
    preset.click();
    assert.equal(modeSelect.value, 'rest');
    assert.ok(titleEl.textContent.includes('Evening Rest · Signature Series'));

    // Wealth & Luxury theme + Long >72 chars + Send to Postcard clipping
    modeSelect.value = 'wealth';
    input.value = 'Abundance money wealth luxury success clarity beyond any horizon limit or test boundary string';
    h.document.getElementById('ai-composer-form').dispatchEvent(new h.window.Event('submit', { cancelable: true }));
    assert.ok(titleEl.textContent.includes('24k Gold Series'));

    const sendBtn = h.document.getElementById('ai-to-postcard-btn');
    sendBtn.click(); // > 32 chars uses fallbackSlogans.wealth
    assert.equal(quote.value, 'I Attract Abundance & Wealth ✦');

    // Short custom intention (<= 32 chars)
    input.value = 'Pure Joy';
    sendBtn.click();
    assert.equal(quote.value, 'I Welcome Pure Joy ✦');

    // Mode with long focus (32 chars so `I Welcome ` + 32 = 42, or `36` triggers boundary clip)
    // Wait: shortClaim requires focus.length <= 32, so max is `I Welcome ` (10) + 32 = 42 chars.
    // Unknown mode uses `'Living in a Dream · Abundance ✦'`, general focus -> `'Personalized · Lily Bell Edition'`
    modeSelect.value = 'meditation';
    modeSelect.dispatchEvent(new h.window.Event('change'));
    assert.equal(titleEl.textContent.includes('Personalized · Lily Bell Edition'), true);

    modeSelect.value = 'confidence';
    modeSelect.dispatchEvent(new h.window.Event('change'));

    // Unknown option appended to hit default fallback in renderAiSession & fallbackSlogans
    const opt = h.document.createElement('option');
    opt.value = 'invalid-mode';
    modeSelect.appendChild(opt);
    modeSelect.value = 'invalid-mode';
    modeSelect.dispatchEvent(new h.window.Event('change'));
    input.value = 'A'.repeat(45);
    sendBtn.click();
    assert.equal(quote.value, 'Living in a Dream · Abundance ✦');

    // Spoken Guided Session + Breath Guide interval + Audio volume duck & restore
    const speakBtn = h.document.getElementById('ai-speak-btn');
    speakBtn.click();
    assert.equal(speakBtn.textContent.trim(), '■ Stop Guided Session');
    assert.equal(h.spokenUtterances.length, 1);
    assert.equal(h.spokenUtterances[0].voice.name, 'Ava');

    // Advance breathing timer one tick + stop via utterance onend
    await wait(2050);
    h.spokenUtterances[0].onend();
    assert.equal(speakBtn.textContent.trim(), '▶ Listen Over Ambient Audio');

    // Mode rest + empty input default fallback + reducedMotion auto scrollIntoView
    modeSelect.value = 'rest';
    input.value = '   ';
    h.document.getElementById('ai-composer-form').dispatchEvent(new h.window.Event('submit', { cancelable: true }));
    assert.ok(titleEl.textContent.includes('Midnight Evening Unwind'));
    h.setReducedMotion(true);
    sendBtn.click();
    h.setReducedMotion(false);

    // Pause ambient audio first so speaking in 'rest' mode loads preferredTrack 2
    const ambientAudio = h.document.getElementById('jukebox-audio');
    if (!ambientAudio.paused) h.document.getElementById('hero-play-btn').click();
    speakBtn.click();
    assert.equal(h.document.getElementById('dock-title').textContent.trim(), 'Villa After Dusk');
    h.spokenUtterances[h.spokenUtterances.length - 1].onend();

    // Start again and stop via toggle click + onerror + mode/submit/chip/preset guards
    speakBtn.click();
    h.spokenUtterances[h.spokenUtterances.length - 1].onerror();
    speakBtn.click();
    speakBtn.click(); // stops via button click when isSpeakingSession === true
    speakBtn.click();
    modeSelect.value = 'wealth';
    modeSelect.dispatchEvent(new h.window.Event('change')); // stops active speech
    speakBtn.click();
    h.document.getElementById('ai-composer-form').dispatchEvent(new h.window.Event('submit', { cancelable: true }));
    speakBtn.click();
    chip.click();
    speakBtn.click();
    preset.click();

    // Clipboard copy + revert timer
    const copyBtn = h.document.getElementById('ai-copy-btn');
    copyBtn.click();
    await wait(10);
    assert.equal(copyBtn.textContent, 'Copied Script ✓');
    await wait(2250);
    assert.equal(copyBtn.textContent, 'Copy Script');

    // Verify GA4 events fired with non-PII categorical payloads only (no custom intention/quote strings)
    const names = new Set(h.gtagEvents.map((e) => e.name));
    assert.equal(names.has('postcard_download'), true);
    assert.equal(names.has('affirmation_generate'), true);
    assert.equal(names.has('affirmation_listen'), true);
    assert.equal(names.has('affirmation_send_to_postcard'), true);
    assert.equal(names.has('affirmation_copy'), true);
    const serializedPayloads = JSON.stringify(h.gtagEvents);
    assert.equal(serializedPayloads.includes('beyond any horizon limit'), false);
    assert.equal(serializedPayloads.includes('Pure Joy'), false);
  } finally {
    await h.teardown();
  }
});
