// Renders the scenes for both themes into ../src/assets/img.
// All scenes: node render.mjs      Some scenes: node render.mjs hero truss
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = fileURLToPath(new URL('./', import.meta.url));
const assets = new URL('../src/assets/', import.meta.url);
const all = ['hero', 'lineup', 'sheets', 'profiles', 'board', 'route', 'states', 'core', 'springs', 'truss', 'photos'];
const scenes = process.argv.length > 2 ? process.argv.slice(2) : all;

// Fine lines make these files heavy, so their narrow versions use a lower quality.
const quality = { bogie: 0.72, sheets: 0.58 };
// Part of the width that the narrow version keeps: [from, to].
const crop = { profiles: [0.18, 1], sheets: [0.34, 0.9], board: [0.3, 0.98], springs: [0.3, 0.98], lineup: [0.25, 1], train: [0.25, 1], truss: [0.22, 1], desk: [0.45, 1], route: [0, 1], bogie: [0, 1] };

// Drawn backgrounds are rendered at 3840 px for large and dense screens. The other sizes come from that image.
const K = 1.5;
const single = ['hero', 'photos', 'states', 'core'];

const types = { '.js': 'text/javascript', '.html': 'text/html', '.webp': 'image/webp' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(req.url.split('?')[0]));
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0, '127.0.0.1');

const args = ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'];
if (process.platform === 'win32') args.push('--use-angle=d3d11');
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH, args } : { channel: 'msedge', args });

const resize = (page, data, [from, to], q, w) => page.evaluate(async ([src, a, b, level, width]) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  const sw = image.width * (b - a);
  const canvas = document.createElement('canvas');
  canvas.width = Math.min(width, sw);
  canvas.height = Math.round((image.height * canvas.width) / sw);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, image.width * a, 0, sw, image.height, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/webp', level);
}, [data, from, to, q, w]);
const save = (name, data) => writeFile(new URL(`img/${name}.webp`, assets), Buffer.from(data.split(',')[1], 'base64'));

try {
  const queue = [...scenes];
  const draw = async (scene) => {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/scenes/index.html?s=${scene}&k=${single.includes(scene) ? 1 : K}`);
    await page.waitForFunction('window.done', null, { timeout: 100000 });
    const error = await page.evaluate('window.err');
    if (error) throw new Error(`${scene}: ${error}`);
    const { files, meta } = await page.evaluate('window.result');
    for (const [name, data] of Object.entries(files)) {
      if (name.startsWith('_')) continue; // Previews of the whole unit are not used on the site.
      if (single.includes(scene)) await save(name, data);
      else {
        await save(`${name}-l`, await resize(page, data, [0, 1], 0.76, 3840));
        await save(name, await resize(page, data, [0, 1], 0.84, 2560));
      }
      const base = name.replace(/-(light|dark)$/, '');
      if (crop[base]) await save(`${name}-s`, await resize(page, data, crop[base], quality[base] ?? 0.78, 1100));
    }
    if (scene === 'hero') await writeFile(new URL('hero.json', assets), JSON.stringify(meta));
    console.log(`${scene}: ${Object.keys(files).filter((n) => !n.startsWith('_')).length} images`);
    await page.close();
  };
  // Two scenes at a time: a large scene needs about 1 GB of video memory.
  const worker = async () => { while (queue.length) await draw(queue.shift()); };
  await Promise.all([worker(), worker()]);
} finally {
  await browser.close();
  server.close();
}
