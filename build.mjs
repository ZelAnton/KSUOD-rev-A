// Builds the site into dist/. No dependencies: node build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pages } from './src/pages.mjs';
import { layout, logo } from './src/layout.mjs';
import { site } from './src/content/company.mjs';
import { artCss } from './src/art.mjs';

const root = new URL('./', import.meta.url);
const out = new URL('./dist/', root);
rmSync(out, { recursive: true, force: true });
mkdirSync(new URL('assets/', out), { recursive: true });

// Russian typography: a short word, a number or a dash does not stay alone at the end or start of a line.
const NB = '\u00a0';
const glue = (t) => t
  .replace(/(^|[\s(«])([А-Яа-яЁё]{1,2}) (?=\S)/g, `$1$2${NB}`)
  .replace(/(^|[\s(«\u00a0])([А-Яа-яЁё]{1,2}) (?=\S)/g, `$1$2${NB}`)
  .replace(/ (–|—) /g, `${NB}$1 `)
  .replace(/(\d) (?=\d{3}(\D|$))/g, `$1${NB}`)
  .replace(/(\d) (?=[%а-я])/g, `$1${NB}`)
  .replace(/(ГОСТ|IPS|Search|Cadmech|№|стр\.|д\.|г\.) (?=[\dА-ЯA-Z])/g, `$1${NB}`);
const typography = (html) => {
  const start = html.indexOf('<body');
  return html.slice(0, start) + html.slice(start).replace(/(<(script|style|pre|textarea)[\s\S]*?<\/\2>)|>([^<]+)</g, (m, skip, tag, text) => (skip ? m : `>${glue(text)}<`));
};

// Narrow screens show a table as a list (display: block). Explicit roles keep it a table for screen readers.
const tableRoles = (html) => html
  .replace(/<table /g, '<table role="table" ')
  .replace(/<(thead|tbody)(?=[ >])/g, '<$1 role="rowgroup"')
  .replace(/<tr(?=[ >])/g, '<tr role="row"')
  .replace(/<td(?=[ >])/g, '<td role="cell"')
  .replace(/<th scope="col"/g, '<th role="columnheader" scope="col"')
  .replace(/<th scope="row/g, '<th role="rowheader" scope="row');

const listed = pages.filter((p) => !p.hidden);
for (const page of pages) {
  const sheet = listed.indexOf(page) + 1 || 1;
  const html = tableRoles(typography(layout(page, sheet, listed.length))).replace(/\n\s*\n+/g, '\n');
  writeFileSync(new URL(page.file, out), html);
}

cpSync(new URL('src/assets/fonts/', root), new URL('assets/fonts/', out), { recursive: true });
cpSync(new URL('src/assets/img/', root), new URL('assets/img/', out), { recursive: true });
cpSync(new URL('src/assets/site.js', root), new URL('assets/site.js', out));
for (const name of ['bar', 'field-front', 'field-section']) cpSync(new URL(`src/assets/${name}.svg`, root), new URL(`assets/${name}.svg`, out));
writeFileSync(new URL('assets/site.css', out), readFileSync(new URL('src/assets/site.css', root), 'utf8') + artCss());
writeFileSync(new URL('assets/favicon.svg', out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 307 307"><path fill="#0095bb" d="${logo.mark}"/></svg>`);
writeFileSync(new URL('assets/logo.svg', out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${logo.w} 315" role="img" aria-label="КСУОД IPS"><path fill="#0095bb" d="${logo.mark}"/><path fill="#1b2c33" d="${logo.word}"/><path fill="#0095bb" d="${logo.ips}"/></svg>`);

const url = (p) => `${site.origin}/${p.file === 'index.html' ? '' : p.file}`;
writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `  <url><loc>${url(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(new URL('robots.txt', out), `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages into dist/`);
