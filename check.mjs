// Checks the built site: node build.mjs && node check.mjs
// Links and anchors, page heads, one h1, image files, and words that must not appear.
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const dist = new URL('./dist/', import.meta.url);
const files = readdirSync(dist).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(files.map((f) => [f, readFileSync(new URL(f, dist), 'utf8')]));
const ids = Object.fromEntries(files.map((f) => [f, [...html[f].matchAll(/ id="([^"]+)"/g)].map((m) => m[1])]));
const errors = [];
const fail = (file, text) => errors.push(`${file}: ${text}`);

// Words that must not appear: one regular expression per line in banned-words.local.txt. Git ignores this file.
const list = new URL('banned-words.local.txt', import.meta.url);
const words = existsSync(list) ? readFileSync(list, 'utf8').split(/\r?\n/).filter(Boolean) : [];
const banned = words.length ? new RegExp(words.join('|'), 'i') : null;
// Latin letters are allowed only in names of systems, formats, contacts and units.
const latin = new Set(`IPS PLM PDM TDM MPM CAD ECAD API XML PDF DWG BOM COM NET ERP MES MDC MDA KIT LT Pro Search Techcard Cadmech AVS IMBase IMH IMProject MRP IMShape IMCADConverter
Requirements Management Statistics Connector Connectors Browser WebPortal WebInterface Client Development Rotation Spring UGTrans UG ProE SE SW
Inventor Autodesk AutoCAD BricsCAD nanoCAD NX Creo Solid Edge SOLIDWORKS Mentor Graphics Altium Designer Delta Design EPLAN Electric P Revit Cadence
Oracle Microsoft SQL Server PostgreSQL Windows Astra Alt Linux Android Google Chrome Firefox Project Excel D`.split(/\s+/));

const titles = new Map();
for (const file of files) {
  const page = html[file];
  const text = page.slice(page.indexOf('<body')).replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ');
  if (banned?.test(page)) fail(file, `banned word "${page.match(banned)[0]}"`);

  const visible = text.replace(/<[^>]+>/g, ' ').replace(/\S+@\S+/g, ' ');
  for (const word of new Set(visible.match(/[A-Za-z]+/g) ?? [])) if (!latin.has(word)) fail(file, `Latin word "${word}"`);

  const title = page.match(/<title>([^<]*)/)[1];
  const description = page.match(/name="description" content="([^"]*)"/)[1];
  if (title.length > 65) fail(file, `title has ${title.length} characters`);
  if (description.length > 165 || description.length < 60) fail(file, `description has ${description.length} characters`);
  if (titles.has(title)) fail(file, `same title as ${titles.get(title)}`);
  titles.set(title, file);
  if ((page.match(/<h1/g) ?? []).length !== 1) fail(file, 'must have one h1');

  const seen = new Set();
  for (const id of ids[file]) seen.has(id) ? fail(file, `duplicate id ${id}`) : seen.add(id);
  for (const [, ref] of page.matchAll(/(?:aria-controls|popovertarget|aria-labelledby|aria-describedby|for)="([^"]+)"/g)) if (!seen.has(ref)) fail(file, `no element with id ${ref}`);

  for (const [, href] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    const [path, hash] = href.split('#');
    const target = path || file;
    if (!existsSync(new URL(target, dist))) fail(file, `missing file ${href}`);
    else if (hash && !ids[target]?.includes(hash)) fail(file, `missing anchor ${href}`);
  }
}

const css = readFileSync(new URL('assets/site.css', dist), 'utf8');
for (const [, url] of css.matchAll(/url\(([^)]+)\)/g)) if (!existsSync(new URL(`assets/${url}`, dist))) fail('site.css', `missing file ${url}`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${files.length} pages: links, anchors, heads and words are correct`);
  if (!banned) console.log('banned-words.local.txt is missing: banned words were not checked');
}
