'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const ROOT = path.resolve(__dirname, '..');
const HTML_CACHE = new Map();

function readHtml(file = 'index.html') {
  if (!HTML_CACHE.has(file)) {
    HTML_CACHE.set(file, fs.readFileSync(path.join(ROOT, file), 'utf8'));
  }
  return HTML_CACHE.get(file);
}

function createCanvasCtxSpy() {
  const ops = [];
  const grad = () => ({ addColorStop: () => {} });
  return {
    ops,
    ctx: {
      save: () => ops.push('save'),
      restore: () => ops.push('restore'),
      translate: () => {},
      rotate: () => {},
      beginPath: () => {},
      closePath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      quadraticCurveTo: () => {},
      arc: () => {},
      roundRect: () => {},
      clip: () => {},
      fill: () => ops.push('fill'),
      stroke: () => ops.push('stroke'),
      fillRect: () => ops.push('fillRect'),
      strokeRect: () => {},
      clearRect: () => ops.push('clearRect'),
      setTransform: () => {},
      createRadialGradient: grad,
      createLinearGradient: grad,
      drawImage: () => ops.push('drawImage'),
      fillText: (txt) => ops.push(`fillText:${txt}`),
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      globalAlpha: 1,
      filter: '',
      font: '',
      textAlign: 'left',
    },
  };
}

function createAppHarness(opts = {}) {
  const {
    htmlFile = 'index.html',
    customHtml = null,
    innerWidth = 1280,
    innerHeight = 800,
    devicePixelRatio = 2,
    reducedMotion = false,
    cssSupports = () => false,
    hasViewTransition = 'async', // 'async' | 'sync' | 'throw' | 'none'
    hasClosedBy = false,
    hasMediaLoading = false,
    hasIntersectionObserver = true,
    audioPlayShouldReject = false,
    videoPlayShouldReject = false,
    audioContextMode = 'normal', // 'normal' | 'webkit' | 'suspended' | 'throw' | 'none'
    localStorageThrows = false,
    initialSavedEra = null,
    initialSavedChime = null,
    hasSpeechSynthesis = true,
    voices = [{ lang: 'en-US', name: 'Samantha' }],
    clipboardRejects = false,
    canvasToDataUrlThrows = false,
    dialogAnimationsMode = 'none', // 'none' | 'fast' | 'hang' | 'cleared'
    simulateDisplayTransition = false,
    hasGtag = true,
  } = opts;

  const html = customHtml ?? readHtml(htmlFile);
  const dom = new JSDOM(html, {
    url: 'https://lilybellmelody.com/',
    pretendToBeVisual: true,
    runScripts: 'outside-only',
  });
  const { window } = dom;
  const { document } = window;

  Object.defineProperty(window, 'innerWidth', { value: innerWidth, configurable: true, writable: true });
  Object.defineProperty(window, 'innerHeight', { value: innerHeight, configurable: true, writable: true });
  Object.defineProperty(window, 'devicePixelRatio', { value: devicePixelRatio, configurable: true, writable: true });
  Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: 3200, configurable: true });

  let hiddenState = false;
  Object.defineProperty(document, 'hidden', {
    get: () => hiddenState,
    set: (v) => { hiddenState = Boolean(v); },
    configurable: true,
  });

  // matchMedia
  const mqlListeners = new Set();
  const mql = {
    matches: reducedMotion,
    media: '(prefers-reduced-motion: reduce)',
    addEventListener: (_type, cb) => mqlListeners.add(cb),
    removeEventListener: (_type, cb) => mqlListeners.delete(cb),
  };
  window.matchMedia = () => mql;
  const setReducedMotion = (next, emit = true) => {
    mql.matches = Boolean(next);
    if (emit) mqlListeners.forEach((cb) => cb({ matches: mql.matches }));
  };

  // CSS.supports
  window.CSS = cssSupports === null ? undefined : { supports: cssSupports };

  // RAF management
  let nextRafId = 1;
  const rafQueue = new Map();
  window.requestAnimationFrame = (cb) => {
    const id = nextRafId++;
    rafQueue.set(id, cb);
    return id;
  };
  window.cancelAnimationFrame = (id) => {
    rafQueue.delete(id);
  };
  const stepRaf = (now = 16) => {
    const entries = Array.from(rafQueue.entries());
    rafQueue.clear();
    entries.forEach(([, cb]) => cb(now));
  };

  // IntersectionObserver
  const ioInstances = [];
  if (hasIntersectionObserver) {
    window.IntersectionObserver = class MockIO {
      constructor(cb) {
        this.cb = cb;
        this.observed = new Set();
        ioInstances.push(this);
      }
      observe(el) { this.observed.add(el); }
      unobserve(el) { this.observed.delete(el); }
      trigger(entries) { this.cb(entries, this); }
    };
  } else {
    delete window.IntersectionObserver;
  }

  // View Transitions
  if (hasViewTransition === 'async') {
    document.startViewTransition = (fn) => {
      Promise.resolve().then(fn);
      return {
        ready: Promise.reject(new Error('vt-ready-ignored')),
        finished: Promise.reject(new Error('vt-finished-ignored')),
      };
    };
  } else if (hasViewTransition === 'sync') {
    document.startViewTransition = (fn) => {
      fn();
      return {};
    };
  } else if (hasViewTransition === 'throw') {
    document.startViewTransition = () => {
      throw new Error('vt failed');
    };
  } else {
    delete document.startViewTransition;
  }

  // localStorage
  const store = new Map();
  if (initialSavedEra !== null) store.set('lilybell-era', initialSavedEra);
  if (initialSavedChime !== null) store.set('lilybell-chime', initialSavedChime);
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      getItem: (k) => {
        if (localStorageThrows) throw new Error('storage blocked');
        return store.has(k) ? store.get(k) : null;
      },
      setItem: (k, v) => {
        if (localStorageThrows) throw new Error('storage blocked');
        store.set(k, String(v));
      },
    },
  });

  // HTMLDialogElement enhancements
  if (hasClosedBy) {
    Object.defineProperty(window.HTMLDialogElement.prototype, 'closedBy', {
      value: 'any',
      configurable: true,
      writable: true,
    });
  } else {
    delete window.HTMLDialogElement.prototype.closedBy;
  }
  window.HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
    this.setAttribute('open', '');
  };
  window.HTMLDialogElement.prototype.close = function close(val = '') {
    this.open = false;
    this.removeAttribute('open');
    this.returnValue = val;
    this.dispatchEvent(new window.Event('close'));
  };
  window.HTMLDialogElement.prototype.getAnimations = function getAnimations() {
    if (dialogAnimationsMode === 'fast') {
      return [{ finished: Promise.resolve() }];
    }
    if (dialogAnimationsMode === 'hang') {
      return [{ finished: new Promise(() => {}) }];
    }
    if (dialogAnimationsMode === 'cleared') {
      this.removeAttribute('data-closing');
      return [{ finished: Promise.resolve() }];
    }
    return [];
  };
  window.HTMLDialogElement.prototype.getBoundingClientRect = function getBoundingClientRect() {
    return { left: 100, top: 100, right: 500, bottom: 500, width: 400, height: 400 };
  };

  // HTMLMediaElement
  if (hasMediaLoading) {
    Object.defineProperty(window.HTMLMediaElement.prototype, 'loading', {
      value: 'lazy',
      configurable: true,
      writable: true,
    });
  } else {
    delete window.HTMLMediaElement.prototype.loading;
  }
  window.HTMLMediaElement.prototype.load = function load() {};
  window.HTMLMediaElement.prototype.play = function play() {
    const isVideo = this.tagName === 'VIDEO';
    if ((isVideo && videoPlayShouldReject) || (!isVideo && audioPlayShouldReject)) {
      this.pausedState = true;
      return Promise.reject(new Error('NotAllowedError'));
    }
    this.pausedState = false;
    this.dispatchEvent(new window.Event('play'));
    return Promise.resolve();
  };
  window.HTMLMediaElement.prototype.pause = function pause() {
    this.pausedState = true;
    this.dispatchEvent(new window.Event('pause'));
  };
  Object.defineProperty(window.HTMLMediaElement.prototype, 'paused', {
    get() { return this.pausedState !== false; },
    configurable: true,
  });
  // Set initial video pause state safely for non-muted background loops
  document.querySelectorAll('video').forEach((v) => { v.pausedState = true; });

  // Element helpers missing in JSDOM
  const createdAnimations = [];
  window.Element.prototype.animate = function animate() {
    const anim = { currentTime: 0, pause: () => {} };
    createdAnimations.push(anim);
    return anim;
  };
  window.Element.prototype.scrollBy = function scrollBy(optsOrX) {
    this.lastScrollBy = optsOrX;
  };
  window.Element.prototype.scrollIntoView = function scrollIntoView(arg) {
    this.lastScrollIntoView = arg;
  };
  const anchorDownloads = [];
  const origAnchorClick = window.HTMLAnchorElement.prototype.click;
  window.HTMLAnchorElement.prototype.click = function anchorClick() {
    if (this.download) {
      anchorDownloads.push(this.download);
      return;
    }
    return origAnchorClick.call(this);
  };

  // Canvas spy
  const canvasSpy = createCanvasCtxSpy();
  window.HTMLCanvasElement.prototype.getContext = function getContext() {
    return canvasSpy.ctx;
  };
  window.HTMLCanvasElement.prototype.toDataURL = function toDataURL() {
    if (canvasToDataUrlThrows) throw new Error('tainted canvas');
    return 'data:image/png;base64,iVBORw0KGgo=';
  };

  // AudioContext mock
  const chimeNotesPlayed = [];
  const makeAudioCtx = (stateVal = 'running', rejectResume = false) => class MockAudioContext {
    constructor() {
      if (audioContextMode === 'throw') throw new Error('no audio ctx');
      this.state = stateVal;
      this.currentTime = 0;
      this.destination = {};
    }
    resume() { return rejectResume ? Promise.reject(new Error('resume blocked')) : Promise.resolve(); }
    createMediaElementSource() { return { connect: () => {} }; }
    createGain() {
      return {
        gain: {
          setValueAtTime: () => {},
          exponentialRampToValueAtTime: () => {},
        },
        connect: () => {},
      };
    }
    createOscillator() {
      return {
        type: 'sine',
        frequency: { setValueAtTime: (freq) => chimeNotesPlayed.push(freq) },
        connect: () => {},
        start: () => {},
        stop: () => {},
      };
    }
    createAnalyser() {
      return {
        fftSize: 32,
        frequencyBinCount: 4,
        connect: () => {},
        getByteFrequencyData: (arr) => { arr[0] = 180; arr[1] = 0; arr[2] = 255; arr[3] = 120; },
      };
    }
  };
  if (audioContextMode === 'normal' || audioContextMode === 'throw') {
    window.AudioContext = makeAudioCtx('running');
    delete window.webkitAudioContext;
  } else if (audioContextMode === 'webkit') {
    delete window.AudioContext;
    window.webkitAudioContext = makeAudioCtx('running');
  } else if (audioContextMode === 'suspended') {
    window.AudioContext = makeAudioCtx('suspended', true);
    delete window.webkitAudioContext;
  } else {
    delete window.AudioContext;
    delete window.webkitAudioContext;
  }

  // Image constructor spy
  const createdImages = [];
  class MockImage {
    constructor() {
      this.width = 800;
      this.height = 600;
      this.onload = null;
      this._src = '';
      createdImages.push(this);
    }
    set src(v) {
      this._src = v;
    }
    get src() {
      return this._src;
    }
  }
  window.Image = MockImage;

  // Clipboard + SpeechSynthesis
  Object.defineProperty(window.navigator, 'clipboard', {
    configurable: true,
    value: {
      writeText: (txt) => (clipboardRejects
        ? Promise.reject(new Error('denied'))
        : Promise.resolve(txt)),
    },
  });

  const spokenUtterances = [];
  if (hasSpeechSynthesis) {
    window.speechSynthesis = {
      cancel: () => {},
      getVoices: () => voices,
      speak: (u) => { spokenUtterances.push(u); },
    };
  } else {
    delete window.speechSynthesis;
  }
  class MockUtterance {
    constructor(text) {
      this.text = text;
      this.rate = 1;
      this.pitch = 1;
      this.voice = null;
      this.onend = null;
      this.onerror = null;
    }
  }

  const origGetComputedStyle = window.getComputedStyle.bind(window);
  const wrappedGetComputedStyle = (el, pseudo) => {
    const computed = origGetComputedStyle(el, pseudo);
    if (simulateDisplayTransition && el?.style?.cssText?.includes('allow-discrete')) {
      return new Proxy(computed, {
        get(target, prop) {
          if (prop === 'display') return 'block';
          const val = Reflect.get(target, prop, target);
          return typeof val === 'function' ? val.bind(target) : val;
        },
      });
    }
    return computed;
  };

  const gtagEvents = [];
  if (hasGtag) {
    window.gtag = (cmd, name, params) => {
      gtagEvents.push({ cmd, name, params });
    };
  } else {
    delete window.gtag;
  }

  // Bind required globals for app.js IIFE safely (handles getter-only globals like navigator)
  const injectedGlobals = {
    window,
    document,
    navigator: window.navigator,
    CSS: window.CSS,
    IntersectionObserver: window.IntersectionObserver,
    HTMLDialogElement: window.HTMLDialogElement,
    HTMLMediaElement: window.HTMLMediaElement,
    SpeechSynthesisUtterance: MockUtterance,
    Image: MockImage,
    localStorage: window.localStorage,
    getComputedStyle: wrappedGetComputedStyle,
    requestAnimationFrame: window.requestAnimationFrame,
    cancelAnimationFrame: window.cancelAnimationFrame,
    Event: window.Event,
  };
  const prevDescriptors = {};
  Object.keys(injectedGlobals).forEach((k) => {
    prevDescriptors[k] = Object.getOwnPropertyDescriptor(globalThis, k);
    Object.defineProperty(globalThis, k, {
      value: injectedGlobals[k],
      configurable: true,
      writable: true,
    });
  });

  const appPath = require.resolve('../js/app.js');
  delete require.cache[appPath];
  require(appPath);

  async function teardown() {
    await new Promise((r) => setTimeout(r, 15));
    window.dispatchEvent(new window.Event('beforeunload'));
    document.hidden = true;
    document.dispatchEvent(new window.Event('visibilitychange'));
    rafQueue.clear();
    dom.window.close();
    Object.keys(prevDescriptors).forEach((k) => {
      if (prevDescriptors[k]) Object.defineProperty(globalThis, k, prevDescriptors[k]);
      else delete globalThis[k];
    });
  }

  return {
    dom,
    window,
    document,
    stepRaf,
    setReducedMotion,
    ioInstances,
    canvasSpy,
    createdImages,
    createdAnimations,
    spokenUtterances,
    anchorDownloads,
    store,
    gtagEvents,
    chimeNotesPlayed,
    teardown,
  };
}

module.exports = {
  ROOT,
  createAppHarness,
};
