'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const { ROOT } = require('./harness');

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const sriSha384 = (rel) => `sha384-${crypto.createHash('sha384').update(fs.readFileSync(path.join(ROOT, rel))).digest('base64')}`;

function runGtagInit({ pageAttr = null, withTrustedTypes = true, noHead = false } = {}) {
  const attr = pageAttr ? `data-page="${pageAttr}"` : '';
  const html = noHead
    ? `<!DOCTYPE html><html ${attr}></html>`
    : `<!DOCTYPE html><html ${attr}><head></head><body></body></html>`;
  const dom = new JSDOM(html, { url: 'https://lilybellmelody.com/missing-route' });
  const { window } = dom;
  const { document } = window;
  if (noHead) {
    document.head?.remove();
  }

  const createdPolicies = [];
  if (withTrustedTypes) {
    window.trustedTypes = {
      createPolicy: (name, rules) => {
        createdPolicies.push({ name, rules });
        return {
          createScriptURL: (u) => `trusted:${rules.createScriptURL(u)}`,
        };
      },
    };
  }

  const injected = {
    window,
    document,
  };
  const prev = {};
  for (const k of Object.keys(injected)) {
    prev[k] = Object.getOwnPropertyDescriptor(globalThis, k);
    Object.defineProperty(globalThis, k, {
      value: injected[k],
      configurable: true,
      writable: true,
    });
  }

  try {
    const modPath = require.resolve('../js/gtag-init.js');
    delete require.cache[modPath];
    require(modPath);
    return {
      dataLayer: window.dataLayer.map((args) => Array.from(args)),
      createdPolicies,
      scriptEl: document.querySelector('script'),
    };
  } finally {
    dom.window.close();
    for (const k of Object.keys(prev)) {
      if (prev[k]) Object.defineProperty(globalThis, k, prev[k]);
      else delete globalThis[k];
    }
  }
}

test('Security Unit: gtag-init loads G-4JHRM6WM31 cleanly with Trusted Types and on 404 routes', () => {
  const mainRun = runGtagInit({ withTrustedTypes: true });
  assert.equal(mainRun.createdPolicies.length, 1);
  assert.equal(mainRun.createdPolicies[0].name, 'ga-loader');
  // Policy enforces exact pinned URL even if an arbitrary argument were passed
  assert.equal(
    mainRun.createdPolicies[0].rules.createScriptURL('https://evil.example/x.js'),
    'https://www.googletagmanager.com/gtag/js?id=G-4JHRM6WM31',
  );
  assert.equal(mainRun.scriptEl.async, true);
  assert.equal(mainRun.scriptEl.src, 'trusted:https://www.googletagmanager.com/gtag/js?id=G-4JHRM6WM31');
  assert.equal(mainRun.dataLayer.some((entry) => entry[0] === 'event' && entry[1] === 'page_not_found'), false);

  const notFoundRun = runGtagInit({ pageAttr: '404', withTrustedTypes: false, noHead: true });
  assert.equal(notFoundRun.scriptEl.src, 'https://www.googletagmanager.com/gtag/js?id=G-4JHRM6WM31');
  assert.deepEqual(
    notFoundRun.dataLayer.find((entry) => entry[0] === 'event' && entry[1] === 'page_not_found'),
    ['event', 'page_not_found', { page_path: '/missing-route' }],
  );
});

test('Security Integration: Zero XSS sinks, zero inline scripts/styles, SRI hashes & CSP headers synchronized', () => {
  const indexHtml = read('index.html');
  const notFoundHtml = read('404.html');
  const appJs = read('js/app.js');
  const gtagInitJs = read('js/gtag-init.js');
  const firebaseCfg = JSON.parse(read('firebase.json'));

  // 1. Zero unsafe DOM XSS patterns in client JS
  for (const [name, src] of [['js/app.js', appJs], ['js/gtag-init.js', gtagInitJs]]) {
    assert.equal(/\.(innerHTML|outerHTML)\b|document\.write\s*\(|\beval\s*\(|new\s+Function\s*\(/.test(src), false, `Unsafe sink detected in ${name}`);
  }

  // 2. Zero inline executable scripts & zero inline style attributes in HTML
  for (const [name, html] of [['index.html', indexHtml], ['404.html', notFoundHtml]]) {
    const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)].map((m) => m[1]);
    for (const attrs of scripts) {
      const isJsonLd = /type=["']application\/ld\+json["']/i.test(attrs);
      const hasExternalSrc = /\bsrc=["'][^"']+["']/i.test(attrs);
      assert.equal(isJsonLd || hasExternalSrc, true, `Unexpected inline script in ${name}: <script ${attrs}>`);
    }
    assert.equal(/\sstyle=["']/i.test(html), false, `${name} must not contain inline style attributes`);
    assert.equal(/\son[a-z]+=/i.test(html), false, `${name} must not contain inline event handlers`);

    // Every target="_blank" link must include rel="noopener noreferrer"
    const blanks = [...html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)].map((m) => m[0]);
    if (name === 'index.html') assert.ok(blanks.length > 0);
    for (const tag of blanks) {
      assert.equal(/rel=["']noopener noreferrer["']/i.test(tag), true, `Missing noopener noreferrer in ${name}: ${tag}`);
    }
  }

  // 3. SRI hashes on index.html & 404.html match exact disk bytes
  const cssHash = sriSha384('css/styles.css');
  const gtagHash = sriSha384('js/gtag-init.js');
  const appHash = sriSha384('js/app.js');

  assert.equal(indexHtml.includes(`integrity="${cssHash}"`), true, 'index.html CSS SRI hash mismatch');
  assert.equal(notFoundHtml.includes(`integrity="${cssHash}"`), true, '404.html CSS SRI hash mismatch');
  assert.equal(indexHtml.includes(`integrity="${gtagHash}"`), true, 'index.html gtag-init.js SRI hash mismatch');
  assert.equal(notFoundHtml.includes(`integrity="${gtagHash}"`), true, '404.html gtag-init.js SRI hash mismatch');
  assert.equal(indexHtml.includes(`integrity="${appHash}"`), true, 'index.html app.js SRI hash mismatch');

  // 4. Firebase Hosting security headers + CSP hash synchronization
  const globalBlock = firebaseCfg.hosting.headers.find((h) => h.source === '**');
  assert.ok(globalBlock, 'Global ** security headers rule missing');
  const hdrs = Object.fromEntries(globalBlock.headers.map((h) => [h.key, h.value]));

  assert.equal(hdrs['Strict-Transport-Security'], 'max-age=31536000; includeSubDomains; preload');
  assert.equal(hdrs['X-Content-Type-Options'], 'nosniff');
  assert.equal(hdrs['X-Frame-Options'], 'DENY');
  assert.equal(hdrs['X-Permitted-Cross-Domain-Policies'], 'none');
  assert.equal(hdrs['Referrer-Policy'], 'strict-origin-when-cross-origin');
  assert.equal(hdrs['Cross-Origin-Opener-Policy'], 'same-origin-allow-popups');
  assert.equal(hdrs['Cross-Origin-Resource-Policy'], 'same-origin');
  assert.ok(hdrs['Permissions-Policy'].includes('camera=()'));
  assert.ok(hdrs['Permissions-Policy'].includes('microphone=()'));
  assert.ok(hdrs['Permissions-Policy'].includes('geolocation=()'));

  const csp = hdrs['Content-Security-Policy'];
  for (const requiredToken of [
    "default-src 'self'",
    `'${gtagHash}'`,
    `'${appHash}'`,
    "'strict-dynamic'",
    "style-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "require-trusted-types-for 'script'",
    'trusted-types ga-loader goog#html',
    'upgrade-insecure-requests',
  ]) {
    assert.equal(csp.includes(requiredToken), true, `CSP missing required token: ${requiredToken}`);
  }
  assert.equal(/'unsafe-inline'|'unsafe-eval'/.test(csp), false, 'CSP must forbid unsafe-inline and unsafe-eval');

  // Ensure hidden / dev / raw / private staging files are excluded in firebase.json
  for (const ignored of ['**/.*', '**/.*/**', '.git/**', '**/.git/**', '.firebaserc', '.gitignore', '.github/**', 'tests/**', 'coverage/**', 'publishing/**', 'package.json', '*.py']) {
    assert.equal(firebaseCfg.hosting.ignore.includes(ignored), true, `Missing ignore entry ${ignored}`);
  }
});
