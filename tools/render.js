/**
 * Fine-art group-product main images (Naver Smart Store)
 * Premium / minimal gallery-label concept.
 * Elements: (1) soft studio background  (2) size text only.  No logo, no product cut.
 *
 * Pipeline: HTML/CSS  ->  Playwright headless Chromium  ->  1000x1000 PNG @2x.
 *
 * Usage:
 *   node render.js            # render all 11
 *   node render.js A2         # render a single id (preview)
 *   node render.js --montage  # also emit a contact-sheet montage
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const TOOLS_DIR = __dirname;
const OUT_DIR = path.resolve(TOOLS_DIR, '..', '메인이미지_액자');
const CANVAS = 1000;

// ---- size catalogue (11) ------------------------------------------------
// hero = the dimensional identity (the star). tag = size context. unit = footer.
const ITEMS = [
  { id: 'A4',   tag: 'A4 · 표준규격',   a: '210', b: '297', unit: 'mm' },
  { id: 'A3',   tag: 'A3 · 표준규격',   a: '297', b: '420', unit: 'mm' },
  { id: 'A2',   tag: 'A2 · 표준규격',   a: '420', b: '594', unit: 'mm' },
  { id: 'A1',   tag: 'A1 · 표준규격',   a: '594', b: '841', unit: 'mm' },
  { id: '500x500', tag: '정사각',       a: '500', b: '500', unit: 'mm' },
  { id: '600x600', tag: '정사각',       a: '600', b: '600', unit: 'mm' },
  { id: '550x800', tag: '세로형',       a: '550', b: '800', unit: 'mm' },
  { id: '500x700', tag: '세로형',       a: '500', b: '700', unit: 'mm' },
  { id: 'SET-A', tag: '포토테이블 세트', word: 'SET  A', unit: '탁상 세트' },
  { id: 'SET-B', tag: '포토테이블 세트', word: 'SET  B', unit: '탁상 세트' },
  { id: 'SET-C', tag: '포토테이블 세트', word: 'SET  C', unit: '탁상 세트' },
];

function heroHtml(it) {
  if (it.word) {
    return `<div class="hero word">${it.word.replace(/ /g, '&nbsp;')}</div>`;
  }
  return `<div class="hero"><span class="n">${it.a}</span><span class="x">×</span><span class="n">${it.b}</span></div>`;
}

function buildHtml(it) {
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8">
<link rel="stylesheet" href="file://${path.join(TOOLS_DIR, 'fonts.css')}">
<style>
  :root{
    --ivory:#F4F1EA; --glow:#FBF9F3; --low:#ECE7DC;
    --ink:#2C2C2E; --ink-soft:#3A3A3D; --muted:#A29B8D; --hair:rgba(44,44,46,.22);
  }
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:${CANVAS}px;height:${CANVAS}px}
  body{
    font-family:'Pretendard',sans-serif; color:var(--ink);
    -webkit-font-smoothing:antialiased; text-rendering:geometricPrecision;
    position:relative; overflow:hidden;
    background:
      radial-gradient(118% 86% at 50% 20%, var(--glow) 0%, var(--ivory) 48%, var(--low) 100%);
  }
  /* barely-there floor vignette to ground the type */
  .floor{position:absolute;inset:0;pointer-events:none;
    background:radial-gradient(70% 42% at 50% 108%, rgba(40,38,32,.06), rgba(40,38,32,0) 70%);}
  /* whisper of paper grain */
  .grain{position:absolute;inset:0;pointer-events:none;opacity:.05;mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");}

  .stage{position:absolute;inset:0;display:flex;flex-direction:column;
    align-items:center;justify-content:center;padding:120px;transform:translateY(-8px)}

  .tag{font-weight:500;font-size:26px;letter-spacing:.42em;color:var(--muted);
    text-indent:.42em;margin-bottom:40px;text-transform:none}

  .hero{font-weight:700;color:var(--ink);line-height:1;
    display:flex;align-items:baseline;gap:26px;
    font-size:158px;letter-spacing:.005em;font-feature-settings:"tnum" 1,"lnum" 1}
  .hero .x{font-weight:200;font-size:96px;color:var(--muted);letter-spacing:0;
    position:relative;top:-6px}
  .hero.word{font-weight:700;letter-spacing:.06em;font-size:150px}

  .rule{width:54px;height:1px;background:var(--hair);margin:50px 0 26px}

  .unit{font-weight:500;font-size:28px;letter-spacing:.30em;color:var(--muted);
    text-indent:.30em}
</style></head>
<body>
  <div class="floor"></div>
  <div class="grain"></div>
  <div class="stage">
    <div class="tag">${it.tag}</div>
    ${heroHtml(it)}
    <div class="rule"></div>
    <div class="unit">${it.unit}</div>
  </div>
</body></html>`;
}

async function main() {
  const argv = process.argv.slice(2);
  const wantMontage = argv.includes('--montage');
  const only = argv.find(a => !a.startsWith('--'));
  const list = only ? ITEMS.filter(i => i.id.toLowerCase() === only.toLowerCase()) : ITEMS;
  if (!list.length) { console.error('no matching id:', only); process.exit(1); }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({
    executablePath: '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
    args: ['--no-sandbox', '--font-render-hinting=none', '--force-color-profile=srgb'],
  });
  const page = await browser.newPage({
    viewport: { width: CANVAS, height: CANVAS }, deviceScaleFactor: 2,
  });

  for (const it of list) {
    await page.setContent(buildHtml(it), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(OUT_DIR, `${it.id}.png`);
    await page.screenshot({ path: file, clip: { x: 0, y: 0, width: CANVAS, height: CANVAS } });
    console.log('rendered', path.relative(process.cwd(), file));
  }

  if (wantMontage) {
    const ids = ITEMS.map(i => i.id);
    const cols = 4, cell = 250, gap = 12;
    const rows = Math.ceil(ids.length / cols);
    const W = cols * cell + (cols + 1) * gap, H = rows * cell + (rows + 1) * gap;
    const imgs = ids.map((id, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      const x = gap + c * (cell + gap), y = gap + r * (cell + gap);
      const b64 = fs.readFileSync(path.join(OUT_DIR, `${id}.png`)).toString('base64');
      return `<img src="data:image/png;base64,${b64}" style="position:absolute;left:${x}px;top:${y}px;width:${cell}px;height:${cell}px;object-fit:cover">`;
    }).join('');
    const mh = `<!doctype html><meta charset="utf-8"><body style="margin:0;width:${W}px;height:${H}px;background:#DAD5CB;position:relative">${imgs}</body>`;
    await page.setViewportSize({ width: W, height: H });
    await page.setContent(mh, { waitUntil: 'load' });
    await page.waitForTimeout(200);
    const mfile = path.join(OUT_DIR, '_montage.png');
    await page.screenshot({ path: mfile, clip: { x: 0, y: 0, width: W, height: H } });
    console.log('montage', path.relative(process.cwd(), mfile));
  }

  await browser.close();
}
main().catch(e => { console.error(e); process.exit(1); });
