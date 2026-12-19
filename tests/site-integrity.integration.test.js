'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT } = require('./harness');

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Site Integrity: brand copy, no Velvet Light, no AI affirmation claims, no design-prompt captions', () => {
  const docs = [
    'index.html',
    '404.html',
    'css/styles.css',
    'js/app.js',
    'site.webmanifest',
    'sitemap.xml',
    'llms.txt',
    'assets/brand/logo.svg',
  ];

  const forbidden = [
    /velvet\s*light/i,
    /created\s+(by|using|with)\s+ai/i,
    /\bai[- ]generated/i,
    /affirmations\s+ai/i,
    /ai\s+affirmations/i,
    /silver\s*foil/i,
    /gold\s*diamonds/i,
    /gold\s*&\s*diamonds/i,
    /3d\s*gold\s*diamond/i,
    /sun.*moon\s*pha[sr]es/i,
    /ready\s*release/i,
    /no\s*changes\s*needed/i,
    /ready\s*song/i,
    /1:51\s*ready\s*video/i,
    /liked\s*pictures/i,
    /midnight\s*sterling/i,
    /from\s+beverly\s+hills\s+palms/i,
    /executed\s+on/i,
    /pause\s*celestial\s*sky/i,
    /poolside\s*cinema\s*&\s*affirmations/i,
    /complete\s*art\s*(&|&amp;)\s*photo\s*vault/i,
    /every\s*cover,\s*comic\s*(&|&amp;)\s*portrait/i,
    /browse\s*all\s*23\s*curated\s*pieces/i,
    /full-screen\s*lightbox/i,
    /bright\s*comic-book\s*glam/i,
    /#cartoonlovestory/i,
    /play\s*[“"]vision\s*dancing[”"]/i,
    /cruising\s*palm-lined\s*beverly\s*hills\s*boulevards/i,
    /#livinginlosangeles/i,
    /#dreamscometrue/i,
    /chapter\s*ii\s*·\s*the\s*dreamhouse/i,
    /white\s*grand\s*piano\s*(&|&amp;)\s*skyline\s*terrace/i,
    /inside\s*sunlit\s*marble\s*halls/i,
    /the\s+complete\s+[“"]vision\s+dancing[”"]\s+collection/i,
    /paired\s+directly\s+with\s+her\s+official\s+[“"]vision\s+dancing[”"]\s+release/i,
    /architectural\s+romance\s*(&|&amp;)\s*ocean\s+sunsets/i,
    /\bchapter\s+(i|iii|iv)\b/i,
    /#livinginadream|#losangelesanthem/i,
    /signature\s+singles\s*(&|&amp;)\s*abundance\s+audio/i,
    /stream\s+lily\s+bell's\s+prosperity-minded\s+anthem/i,
    /self-hosted\s+mp3/i,
    /soundtrack-deck/i,
  ];

  // Ensure orphaned Velvet Light image files were purged from assets/
  const imgFiles = fs.readdirSync(path.join(ROOT, 'assets/images'));
  assert.equal(imgFiles.some((f) => /velvet-light/i.test(f)), false, 'Orphaned velvet-light images should not exist');

  for (const rel of docs) {
    const text = read(rel);
    // Allow CSS/JS asset filename reference silver-foil.webp / silver-foil-dark.webp in css/styles.css and sitemap? Wait: no silver-foil filenames in HTML visible text or SEO docs
    const sanitized = rel === 'css/styles.css'
      ? text.replace(/silver-foil(-dark)?\.webp/g, '')
      : text;
    for (const pattern of forbidden) {
      assert.equal(
        pattern.test(sanitized),
        false,
        `${rel} matched forbidden pattern ${pattern}`,
      );
    }
  }
});

test('Site Integrity: index.html has unique IDs, valid JSON-LD (23 lookbook works), and all local asset URLs resolve', () => {
  const html = read('index.html');
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, 'All HTML IDs must be unique');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'JSON-LD script must exist');
  const graph = JSON.parse(ldMatch[1])['@graph'];
  const gallery = graph.find((node) => node['@type'] === 'ImageGallery');
  assert.equal(gallery.numberOfItems, 23);

  const cards = [...html.matchAll(/<article class="art-card[^"]*" data-cat="([^"]+)"/g)];
  assert.equal(cards.length, 23);

  // Verify every local asset referenced in HTML attributes exists on disk
  const assetRefs = [...html.matchAll(/(?:src|poster|href)="(assets\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(assetRefs.length > 40);
  for (const rel of assetRefs) {
    assert.equal(fs.existsSync(path.join(ROOT, rel)), true, `Missing asset referenced in HTML: ${rel}`);
  }
});

test('Site Integrity: velvet emerald green palette, luxury gold frames, white lilies, 3D calligraphic logo & Secret Garden book', () => {
  const html = read('index.html');
  const svg = read('assets/brand/logo.svg');
  const css = read('css/styles.css');

  for (const defId of ['white-lily-emblem', 'hdrInDia', 'heroInDia', 'ftrInDia', 'hdrGExtrude', 'hdrMExtrude', 'heroG3d', 'heroM3d', 'ftrG3d', 'ftrM3d']) {
    assert.equal(html.includes(`id="${defId}"`), true, `Missing SVG def #${defId} in index.html`);
  }
  assert.equal(svg.includes('id="inDia"'), true);
  assert.equal(svg.includes('paint-order="stroke"'), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/brand/og-cover.jpg')), true);

  // Velvet emerald green base (#072B20 -> #0D4735), gold frames (#D4AF37), soft champagne text (#F3ECE1), pure white lilies (#FFFFFF)
  assert.equal(css.includes('[data-era="velvet"]'), false);
  assert.equal(css.includes('#072B20'), true);
  assert.equal(css.includes('#0D4735'), true);
  assert.equal(/#d4af37/i.test(css), true);
  assert.equal(/#f3ece1/i.test(css), true);
  assert.equal(css.includes('silver-foil.webp'), false);
  assert.equal(css.includes('silver-foil-dark.webp'), false);
  assert.equal(html.includes('id="chime-toggle-btn"'), true);
  assert.equal(html.includes('id="secret-garden"'), true);

  // Secret Garden coloring book: only the front cover and $3 price on web (no downloads, no interior pictures or spoilers)
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/book/secret-garden-cover.webp')), true);
  assert.equal(fs.existsSync(path.join(ROOT, 'assets/book/secret-garden-cover.jpg')), true);
  const publicBookFiles = fs.readdirSync(path.join(ROOT, 'assets/book'));
  assert.equal(publicBookFiles.some((f) => /^page-|\.pdf$/i.test(f)), false, 'Public assets/book must not expose interior pages or full PDF');
  const secretSection = html.slice(html.indexOf('id="secret-garden"'), html.indexOf('id="vision-pop"'));
  assert.equal(secretSection.includes('$'), false, 'Price $ must be removed from Secret Garden section');
  assert.equal(/download|page-1|magnolia|camellia|jasmine|inspect front cover/i.test(secretSection), false, 'Secret Garden section must only show cover and title');
  assert.equal(html.includes('lily-bells-secret-garden.pdf'), false);
  assert.equal(html.includes('page-1-lily'), false);
  assert.equal(html.includes('Download Page PNG'), false);

  // Zero AI-created tags & proper standalone separation for Santa Monica ("One of Lily Bell's favorite places.")
  assert.equal(/class=["'][^"']*\b(eyebrow|era-tag|era-tags|art-card-cat|affirmation-item-tag)\b/i.test(html), false);
  assert.equal(html.includes('One of Lily Bell’s favorite places.'), true);
  assert.equal(html.includes('id="lightbox-cat"'), false);
});

test('Site Integrity: manifest, sitemap, robots, and llms.txt are valid and point to production origin', () => {
  const manifest = JSON.parse(read('site.webmanifest'));
  assert.equal(manifest.name, 'Lily Bell Melody — Official Music, Affirmations & Sanctuary');
  assert.equal(manifest.short_name, 'Lily Bell');
  for (const icon of manifest.icons) {
    const clean = icon.src.replace(/^\//, '');
    assert.equal(fs.existsSync(path.join(ROOT, clean)), true, `Missing icon ${clean}`);
  }

  const sitemap = read('sitemap.xml');
  assert.equal(sitemap.includes('<loc>https://lilybellmelody.com/</loc>'), true);
  assert.equal(sitemap.includes('secret-garden-cover.jpg'), true);
  assert.equal(sitemap.includes('velvet-light-cover'), false);
  assert.equal(sitemap.includes('page-1-lily'), false);

  const robots = read('robots.txt');
  assert.equal(robots.includes('https://lilybellmelody.com/sitemap.xml'), true);

  const llms = read('llms.txt');
  assert.equal(llms.includes('23-piece'), true);
  assert.equal(llms.includes('lilybellmelodymusic'), true);
  assert.equal(llms.includes('$3'), false);
  assert.equal(llms.includes('inside pages remain private'), true);
  assert.equal(llms.includes('lily-bells-secret-garden.pdf'), false);
  assert.equal(/\bAI\b/.test(llms), false);
});

test('Site Integrity: Google Analytics 4 (G-4JHRM6WM31) & second Music Only Instagram link configured cleanly', () => {
  const indexHtml = read('index.html');
  const notFoundHtml = read('404.html');
  const gtagInitJs = read('js/gtag-init.js');

  assert.equal(gtagInitJs.includes("const GA_MEASUREMENT_ID = 'G-4JHRM6WM31';"), true);
  assert.equal(gtagInitJs.includes("firebase_app_id: '1:623327767355:web:51a508ad6ab9ed8b81a51e'"), true);
  assert.equal(gtagInitJs.includes("gtag('event', 'page_not_found'"), true);

  for (const [name, html] of [['index.html', indexHtml], ['404.html', notFoundHtml]]) {
    assert.equal(
      html.includes('src="/js/gtag-init.js?v=20261218a"'),
      true,
      `${name} must load external SRI-verified GA4 initializer`,
    );
    assert.equal(
      /\?v=20261217[bcde]/.test(html),
      false,
      `${name} must not retain stale cache-bust query strings`,
    );
  }
  assert.equal(
    indexHtml.includes('https://www.instagram.com/lilybellmelodymusic?dmpr=ODY2amh3ajA4cjVt&amp;utm_source=qr'),
    true,
    'index.html must include second Instagram link (@lilybellmelodymusic)',
  );
  assert.equal(/Music only/i.test(indexHtml), true, 'index.html must include Music only description for second Instagram');
  assert.equal(notFoundHtml.includes('data-page="404"'), true);
});
