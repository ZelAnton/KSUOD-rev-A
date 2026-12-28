// Page shell: head, header, footer and the small shared pieces of markup.
import { readFileSync } from 'node:fs';
import { site, company } from './content/company.mjs';
import { groups } from './content/products.mjs';

export const logo = JSON.parse(readFileSync(new URL('./assets/logo.json', import.meta.url), 'utf8'));

export const nav = [
  { href: 'products.html', label: 'Продукты', children: [
    ...groups.map((g) => ({ href: g.page, label: g.title, hint: g.brief })),
  ] },
  { href: 'implementation.html', label: 'Внедрение' },
  { href: 'prices.html', label: 'Цены' },
  { href: 'support.html', label: 'Поддержка' },
  { href: 'company.html', label: 'Компания' },
];

export const logoSvg = (cls = '') => `<svg class="logo ${cls}" viewBox="0 0 ${logo.w} 315" width="${Math.round(logo.w / 10)}" height="32" aria-hidden="true" focusable="false"><path class="logo-mark" d="${logo.mark}"/><path class="logo-word" d="${logo.word}"/><path class="logo-mark" d="${logo.ips}"/></svg>`;

const icons = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>',
};
export const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${icons[name]}</svg>`;

const current = (page, href) => (page.file === href ? ' aria-current="page"' : '');

const header = (page) => `
<header class="site-header">
  <div class="wrap header-row">
    <a class="brand" href="index.html"${current(page, 'index.html')} aria-label="КСУОД IPS, на главную">${logoSvg()}</a>
    <span class="bar-art" aria-hidden="true"></span>
    <nav class="site-nav" aria-label="Основная навигация">
      <button class="menu-button" type="button" popovertarget="site-menu" aria-controls="site-menu">${icon('menu')}<span>Меню</span></button>
      <ul class="site-menu" id="site-menu" popover>
        ${nav.map((n) => n.children ? `<li class="has-panel">
          <a class="nav-link panel-link" href="${n.href}"${current(page, n.href)}>${n.label}</a>
          <button class="panel-button" type="button" popovertarget="nav-panel" aria-controls="nav-panel" aria-label="Разделы линейки">${icon('chevron')}</button>
          <ul class="nav-panel" id="nav-panel">
            ${n.children.map((c, i) => `<li><a href="${c.href}"${current(page, c.href)}><span class="pos">${i + 1}</span><span><b>${c.label}</b><small>${c.hint}</small></span></a></li>`).join('\n            ')}
          </ul>
        </li>` : `<li><a class="nav-link" href="${n.href}"${current(page, n.href)}>${n.label}</a></li>`).join('\n        ')}
        <li class="menu-cta"><a class="button" href="company.html#demo">Заказать демонстрацию</a></li>
      </ul>
    </nav>
    <button class="theme-button" type="button" data-theme-toggle>
      <span class="to-dark">${icon('moon')}<span class="sr-only">Включить тёмную тему</span></span>
      <span class="to-light">${icon('sun')}<span class="sr-only">Включить светлую тему</span></span>
    </button>
    <a class="button header-cta" href="company.html#demo">Заказать демонстрацию</a>
  </div>
</header>`;

// The footer follows the title block of an engineering drawing. The sheet number is the real page number.
const footer = (page, sheet, sheets) => `
<footer class="site-footer">
  <div class="wrap">
    <div class="title-block">
      <div class="tb-brand"><a href="index.html" aria-label="КСУОД IPS, на главную">${logoSvg()}</a><p>Система управления данными об изделии для машиностроения и приборостроения</p></div>
      <nav class="tb-links" aria-label="Разделы сайта">
        <ul>${groups.map((g) => `<li><a href="${g.page}"${current(page, g.page)}>${g.title}</a></li>`).join('')}</ul>
        <ul>${nav.map((n) => `<li><a href="${n.href}"${current(page, n.href)}>${n.children ? 'Вся линейка' : n.label}</a></li>`).join('')}</ul>
      </nav>
      <dl class="tb-cells">
        <div><dt>Организация</dt><dd>${company.legal}</dd></div>
        <div><dt>Телефон</dt><dd><a href="${company.phoneHref}">${company.phone}</a></dd></div>
        <div><dt>Продажи и внедрение</dt><dd><a href="mailto:${company.sales}">${company.sales}</a></dd></div>
        <div><dt>Техподдержка</dt><dd><a href="mailto:${company.support}">${company.support}</a></dd></div>
        <div class="tb-address"><dt>Адрес</dt><dd>${company.address}</dd></div>
        <div class="tb-sheet"><dt>Лист</dt><dd>${sheet}</dd></div>
        <div class="tb-sheet"><dt>Листов</dt><dd>${sheets}</dd></div>
      </dl>
    </div>
    <p class="legal">© ${site.year} ${company.legal}. Названия продуктов других компаний принадлежат их правообладателям.</p>
  </div>
</footer>`;

export const layout = (page, sheet, sheets) => `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#d5e5eb">
<script>(function(d,t){try{t=localStorage.getItem('theme')}catch(e){}if(t==='dark'){d.dataset.theme=t;document.querySelector('meta[name=color-scheme]').content=t;document.querySelector('meta[name=theme-color]').content='#1f3b48'}if(matchMedia('(min-width:70em)').matches)d.classList.add('is-wide')})(document.documentElement)</script>
<title>${page.title}</title>
<meta name="description" content="${page.description}">
${site.preview ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${site.origin}/${page.file === 'index.html' ? '' : page.file}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ru_RU">
<meta property="og:site_name" content="${site.product}">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${site.origin}/${page.file === 'index.html' ? '' : page.file}">
<meta property="og:image" content="${site.origin}/assets/img/share.jpg">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/sofia-sans-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css">
${page.jsonLd ? `<script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>` : ''}
</head>
<body class="${page.cls ?? ''}">
<a class="skip" href="#main">Перейти к содержанию</a>
${header(page)}
<main id="main" tabindex="-1">
${page.body}
</main>
${footer(page, sheet, sheets)}
<script src="assets/site.js" defer></script>
</body>
</html>
`;

export const crumbs = (...list) => `<nav class="crumbs" aria-label="Путь по сайту"><ol><li><a href="index.html">Главная</a></li>${list.map(([label, href]) => `<li>${href ? `<a href="${href}">${label}</a>` : `<span aria-current="page">${label}</span>`}</li>`).join('')}</ol></nav>`;

// Header of an inner page: text on the left, a full-width drawing behind it.
export const masthead = ({ art, title, lead, trail, extra = '' }) => `
<div class="masthead${art ? '' : ' plain'}">
  ${art ? `<div class="art art-${art}"></div>` : ''}
  <div class="wrap">
    ${crumbs(...trail)}
    <h1>${title}</h1>
    <p class="lead">${lead}</p>
    ${extra}
  </div>
</div>`;

export const callToAction = (title = 'Покажем систему на вашей задаче', text = 'Расскажите, что проектирует предприятие и какие системы уже работают. Подготовим демонстрацию под этот состав.', art = 'train') => `
<section class="band cta">
  <div class="art art-${art}"></div>
  <div class="wrap">
    <h2>${title}</h2>
    <p class="lead">${text}</p>
    <p class="actions"><a class="button" href="company.html#demo">Заказать демонстрацию</a> <a class="button quiet" href="${company.phoneHref}">${company.phone}</a></p>
  </div>
</section>`;
