import { site, company, docs, docsBase } from './content/company.mjs';
import { groups, roles, allItems } from './content/products.mjs';
import { masthead, callToAction, icon } from './layout.mjs';
import { heroUnit } from './hero.mjs';

const by = Object.fromEntries(groups.map((g) => [g.id, g]));
const line = ['Продукты', 'products.html'];

const list = (items) => `<ul class="ticks">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

// Everything the filter can find besides the text of the row itself.
const words = (i) => [i.text, ...(i.list ?? []), ...(i.defs ?? []).flat(), i.note].filter(Boolean).join(' ').replaceAll('"', '');

const itemBlock = (i) => `
<article class="item" id="${i.id}">
  <header><p class="kind">${i.kind}</p><h3>${i.code}</h3></header>
  <div class="item-body">
    <p class="item-name">${i.name}</p>
    ${i.text ? `<p>${i.text}</p>` : ''}
    ${i.list ? list(i.list) : ''}
    ${i.defs ? `<dl class="defs">${i.defs.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` : ''}
    ${i.note ? `<p class="note">${i.note}</p>` : ''}
  </div>
</article>`;

const itemSections = (parts) => `
<div class="wrap with-aside">
  <nav class="aside" aria-label="На этой странице">
    ${parts.map((p) => `<p>${p.title}</p><ul>${p.items.map((i) => `<li><a href="#${i.id}">${i.code}</a></li>`).join('')}</ul>`).join('')}
  </nav>
  <div>
    ${parts.map((p) => `<section class="item-group"><h2>${p.title}</h2>${p.text ? `<p class="intro">${p.text}</p>` : ''}${p.items.map(itemBlock).join('')}</section>`).join('')}
  </div>
</div>`;

const pick = (g, ...ids) => ids.map((id) => {
  const item = by[g].items.find((i) => i.id === id);
  if (!item) throw new Error(`No item ${id} in ${g}`);
  return item;
});

const table = (caption, head, rows, cls = '', labels = head.length > 2) => `
<div class="table-box">
<table class="spec ${cls}"><caption class="sr-only">${caption}</caption>
<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
<tbody>${rows.map((r) => `<tr>${r.map((c, n) => n ? `<td${labels ? ` data-label="${head[n]}"` : ''}>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>
</div>`;

const steps = (items, cls = '') => `<ol class="steps ${cls}">${items.map(([t, d], n) => `<li><span class="pos">${n + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;

/* ---------- Home ---------- */
// Integrations follow an electrical diagram: a bus leaves the IPS block, and each CAD system joins it.
// Each system links to its module.
const ecad = 'data.html#ecad-connectors';
const branches = [
  [['Трёхмерные модели', 'Cadmech и IPS CAD Connectors', [
    ['КОМПАС-3D', 'design.html#cadmech-kompas'], ['Inventor', 'design.html#cadmech-inventor'], ['NX', 'design.html#cadmech-ug'],
    ['Creo', 'design.html#cadmech-creo'], ['Solid Edge', 'design.html#cadmech-se'], ['SOLIDWORKS', 'design.html#cadmech-sw'],
  ]]],
  [['Чертежи', 'Cadmech и IPS CAD Connectors', [
    ['КОМПАС-График', 'design.html#cadmech-kompas-gr'], ['AutoCAD', 'design.html#cadmech-autocad'],
    ['BricsCAD', 'design.html#cadmech-bricscad'], ['nanoCAD', 'design.html#cadmech-nanocad'],
  ]]],
  [['Платы и электросхемы', 'IPS ECAD Connectors и CAD Connector', [
    ['Altium Designer', ecad], ['Mentor Graphics', ecad], ['Delta Design', 'data.html#cad-connector'], ['EPLAN Electric P8', 'data.html#cad-connector'],
  ]], ['Строительство', 'IPS CAD Connector', [['Autodesk Revit', 'data.html#cad-connector']]]],
];
const integrations = `<section class="wrap block" aria-labelledby="cad-title">
    <div class="split-head">
      <h2 id="cad-title">Интеграции с САПР</h2>
      <p>Конструкторы работают в привычной системе, а модели, чертежи и схемы попадают в одно изделие. Выберите свою систему.</p>
    </div>
    <div class="scheme">
      <div class="scheme-ips">
        <p class="scheme-name">КСУОД IPS</p>
        <p>Состав изделия, документы и их версии в одной базе</p>
      </div>
      ${branches.map((sets) => `<div class="branch">${sets.map(([title, by, list]) => `<h3>${title}</h3><p>${by}</p><ul>${list.map(([name, href]) => `<li><a href="${href}">${name}</a></li>`).join('')}</ul>`).join('')}</div>`).join('')}
      <div class="scheme-note">
        <p>В 1С:Предприятие, ERP и MES данные передаёт <a href="exchange.html">IPS XML</a>.</p>
        <p>Вашей системы нет в схеме? <a href="company.html#demo">Обсудим интеграцию</a>.</p>
      </div>
    </div>
</section>`;

// The product line as a diagram: the PLM core is a plate with the unit on it, and the other sections leave its lower edge.
const core = [
  ['data.html#search', 'Состав, исполнения и версии'], ['data.html#search-tdm', 'Архив, подписи и извещения'],
  ['data.html#requirements', 'Требования к изделию'], ['data.html#improject', 'Проекты и сроки'],
  ['data.html#mrp', 'Производственные заказы'], ['data.html#statistics', 'Статистика работы'],
];
const short = {
  reference: 'Стандартные изделия, материалы и инструмент',
  design: 'Модели, чертежи и спецификации по ЕСКД',
  process: 'Маршруты, операции, режимы и нормы',
  tools: 'Спецификации, пружины, поиск похожих деталей',
  exchange: 'Работа из браузера, связь с ERP и MES',
};
const [base, ...sections] = groups;
const plm = `<section class="wrap block" aria-labelledby="plm-title">
  <div class="split-head">
    <h2 id="plm-title">PLM-система с общей базой изделия</h2>
    <p>Одни данные на весь жизненный цикл: требования, состав, документы, техпроцессы, заказы. Начните с одного комплекта. <a class="more" href="products.html">Вся линейка</a></p>
  </div>
  <div class="plm">
    <div class="core">
      <div class="core-art" aria-hidden="true"></div>
      <div><h3><a href="${base.page}">${base.title}</a></h3><p>Ядро PLM. Здесь хранятся данные, с которыми работают остальные разделы</p><p class="codes">${base.brief}</p></div>
      <ul>${core.map(([href, t]) => `<li><a href="${href}">${t}</a></li>`).join('')}</ul>
    </div>
    <ul class="line">${sections.map((g) => `<li><h3><a href="${g.page}">${g.title}</a></h3><p>${short[g.id]}</p><p class="codes">${g.brief.split(':')[0]}</p></li>`).join('')}</ul>
  </div>
</section>`;

// One part on its way through the departments. Each state of the part stands above the data that the step adds.
const states = [
  ['Заготовка', 'data.html#requirements', 'Требования', 'Загружены из технического задания, согласованы и связаны с изделием'],
  ['Поковка', 'data.html', 'Состав', 'Исполнения, допустимые замены и версии в одной структуре'],
  ['Деталь после точения', 'design.html', 'Модель и чертёж', 'Свойства модели, чертёж и спецификация всегда совпадают'],
  ['Деталь после сверления', 'process.html', 'Техпроцесс', 'Маршрут, операции, режимы и нормы на основе того же состава'],
  ['Готовая деталь с кольцом', 'data.html#mrp', 'Заказ', 'Точный состав партии и ведомости для производства'],
];
const partStates = `<section class="wrap block" aria-labelledby="path-title">
  <div class="split-head">
    <h2 id="path-title">Деталь меняется, данные продолжаются</h2>
    <p>Каждая служба уточняет то, что сделала предыдущая, и никто не переносит сведения вручную.</p>
  </div>
  <ol class="states">${states.map(([alt, href, title, text], n) => `<li><div class="state" role="img" aria-label="${alt}"></div><h3><span class="pos">${n + 1}</span> <a href="${href}">${title}</a></h3><p>${text}</p></li>`).join('')}</ol>
</section>`;

const home = {
  file: 'index.html', cls: 'home',
  title: 'КСУОД IPS: система PLM для конструкторов и технологов',
  description: 'КСУОД IPS объединяет состав изделий, архив, справочники, проектирование и технологическую подготовку производства. Для машиностроения и приборостроения.',
  jsonLd: {
    '@context': 'https://schema.org', '@type': 'Organization', name: company.legal, alternateName: site.name, url: `${site.home}/`,
    telephone: company.phone, email: company.sales,
    address: { '@type': 'PostalAddress', postalCode: '105082', addressLocality: 'Москва', addressCountry: 'RU', streetAddress: 'наб. Рубцовская, д. 3, стр. 1, помещ. 3А/1/14' },
  },
  body: `
<section class="hero">
  <div class="wrap hero-row">
    <div class="hero-text">
      <h1><strong>КСУОД IPS</strong> ведёт изделие от требований до цеха</h1>
      <p class="lead">Система PLM, MPM и CAD для машиностроения и приборостроения. Конструктор, технолог и архив работают с одним составом изделия и одной версией документа.</p>
      <p class="actions"><a class="button" href="company.html#demo">Заказать демонстрацию</a> <a class="button quiet" href="products.html">Посмотреть линейку</a></p>
    </div>
    ${heroUnit()}
  </div>
</section>

<div class="paper">
${plm}

${integrations}
</div>

${partStates}

<section class="band reference-band" aria-labelledby="ref-title">
  <div class="art art-profiles"></div>
  <div class="wrap">
    <h2 id="ref-title">Справочники поставляются заполненными</h2>
    <p class="intro">Предприятию не нужно начинать с пустой базы.</p>
    <dl class="figures">
      <div><dt>ГОСТ на крепёж, подшипники, материалы, инструмент</dt><dd>более 3000</dd></div>
      <div><dt>записей в справочниках</dt><dd>4 000 000</dd></div>
      <div><dt>марок материалов, покрытий, клеев и масел</dt><dd>более 3400</dd></div>
      <div><dt>таблиц сортамента</dt><dd>около 8000</dd></div>
    </dl>
    <p><a class="more" href="reference.html">Что входит в справочники</a></p>
  </div>
</section>
${callToAction()}

<section class="tinted" aria-labelledby="arch-title">
  <div class="wrap block">
    <h2 id="arch-title">Для ИТ-службы</h2>
    <div class="facts">
      <div><h3>База данных</h3><p>Oracle, Microsoft SQL Server или PostgreSQL. Все сведения хранятся в одной базе с контролем целостности.</p></div>
      <div><h3>Нагрузка</h3><p>Любое число серверов приложений, сотни и тысячи пользователей. Нагрузку распределяет брокер подключений.</p></div>
      <div><h3>Рабочие места</h3><p>Клиент для Windows и работа из браузера в Astra Linux, Alt Linux, Windows и Android.</p></div>
      <div><h3>Доработка</h3><p>Открытый API сервера и клиента, серверные и клиентские модули на языках платформы .NET.</p></div>
    </div>
    <p><a class="more" href="data.html#app-server">Подробнее о сервере приложений</a></p>
  </div>
</section>

<section class="band build-band" aria-labelledby="work-title">
  <div class="art art-truss"></div>
  <div class="wrap">
    <h2 id="work-title">Внедряем поэтапно</h2>
    <p class="lead">Сначала опытная эксплуатация на одном изделии, затем промышленная на всём предприятии. Проект занимает от 6 до 18 месяцев и зависит от объёма.</p>
    <p class="actions"><a class="button quiet" href="implementation.html">Как проходит внедрение</a></p>
  </div>
</section>`,
};

/* ---------- Products ---------- */
const products = {
  file: 'products.html',
  title: 'Продукты КСУОД IPS: вся линейка модулей и комплектов',
  description: 'Полная линейка КСУОД IPS: управление данными об изделии, справочники, проектирование, технологическая подготовка, расширения и обмен данными.',
  body: `
${masthead({ art: 'lineup', trail: [['Продукты']], title: 'Линейка КСУОД IPS', lead: 'Комплекты и модули собираются как узел из деталей: каждый решает свою задачу и работает с общей базой.' })}
<section class="wrap block" aria-labelledby="all-title">
  <h2 id="all-title" class="sr-only">Спецификация линейки</h2>
  <form class="filter" data-filter role="search" hidden>
    <div class="field"><label for="q">Найти в линейке</label><input id="q" type="search" autocomplete="off" placeholder="Например, пружины или КОМПАС"></div>
    <fieldset><legend>Кому нужен модуль</legend>
      <div class="chips"><label><input type="radio" name="role" value="" checked><span>Всем</span></label>${roles.map(([k, l]) => `<label><input type="radio" name="role" value="${k}"><span>${l}</span></label>`).join('')}</div>
    </fieldset>
  </form>
  <p class="filter-status" data-filter-status role="status"></p>
  <div class="table-box">
  <table class="spec spec-all" data-filter-table>
    <caption class="sr-only">Спецификация линейки КСУОД IPS</caption>
    <thead><tr><th scope="col">Поз.</th><th scope="col">Обозначение</th><th scope="col">Назначение</th><th scope="col">Вид</th></tr></thead>
    ${groups.map((g) => `<tbody id="${g.id}"><tr class="group-row"><td></td><th scope="rowgroup" colspan="3"><a href="${g.page}">${g.title}</a><span>${g.does}</span></th></tr>
    ${g.items.map((i, n) => `<tr data-roles="${i.roles}" data-words="${words(i)}"><td class="pos-cell">${g.pos}.${n + 1}</td><th scope="row"><a href="${g.page}#${i.id}">${i.code}</a></th><td>${i.name}</td><td class="kind-cell">${i.kind}</td></tr>`).join('')}</tbody>`).join('\n    ')}
  </table>
  </div>
  <p class="empty" data-filter-empty hidden>Ничего не нашлось. Сократите запрос или выберите «Всем». Если модуля нет в списке, <a href="company.html#demo">спросите нас</a>.</p>
</section>
<section class="tinted"><div class="wrap block">
  <h2>С чего начать</h2>
  <dl class="roles">
    <div><dt>Навести порядок в архиве</dt><dd>Search TDM: электронный архив, подписи, маршруты согласования и извещения. <a href="data.html#search-tdm">Search TDM</a></dd></div>
    <div><dt>Управлять составом изделий</dt><dd>Search и модуль связи с вашей системой проектирования. <a href="data.html#search">Search</a></dd></div>
    <div><dt>Ускорить выпуск чертежей</dt><dd>Cadmech для вашей системы и AVS для спецификаций. <a href="design.html">Cadmech</a></dd></div>
    <div><dt>Автоматизировать технологов</dt><dd>Techcard с технологическими справочниками. <a href="process.html">Techcard</a></dd></div>
    <div><dt>Сменить систему проектирования</dt><dd>IMCADConverter переносит модели в КОМПАС-3D с историей построения. <a href="tools.html#converter-inventor">Перенос моделей</a></dd></div>
  </dl>
</div></section>
${callToAction('Подберём состав под вашу задачу', 'Назовите системы проектирования, число рабочих мест и первую задачу. Предложим комплект и посчитаем стоимость.')}`,
};

/* ---------- Product groups ---------- */
const data = {
  file: 'data.html',
  title: 'Search: управление данными об изделии (PDM, TDM, PLM)',
  description: 'IPS Search, Search TDM, Search ПГС и Search LT: состав изделий, электронный архив, подписи, извещения, проекты, требования и производственные заказы.',
  body: `
${masthead({ art: 'sheets', trail: [line, [by.data.title]], title: 'Данные об изделии', lead: 'Состав, чертежи, подписи и извещения хранятся вместе. Любой документ открывается в той версии, которая действует сейчас.' })}
<section class="wrap block" aria-labelledby="cmp">
  <div class="split-head"><h2 id="cmp">Какой комплект выбрать</h2><p>Комплекты вложены друг в друга. Переход на старший комплект сохраняет базу и настройки.</p></div>
  <div class="table-box">
  <table class="spec matrix"><caption class="sr-only">Сравнение комплектов Search</caption>
    <thead><tr><th scope="col">Возможность</th><th scope="col"><span>Search </span>LT</th><th scope="col"><span>Search </span>TDM</th><th scope="col"><span>Search </span>ПГС</th><th scope="col">Search</th></tr></thead>
    <tbody>${[
      ['Поиск, просмотр, печать, замечания', 1, 1, 1, 1],
      ['Настройка прав, форм и бланков', 1, 1, 1, 1],
      ['Архив и функции ОТД', 0, 1, 1, 1],
      ['Электронные подписи и маршруты', 0, 1, 1, 1],
      ['Извещения об изменениях', 0, 1, 1, 1],
      ['Канцелярия и поручения', 0, 1, 1, 1],
      ['Управление составом', 0, 0, 1, 1],
      ['Связь с AutoCAD в комплекте', 0, 0, 1, 0],
      ['Исполнения, партии, экземпляры, опции', 0, 0, 0, 1],
      ['Справочники IMBase и IMH', 0, 0, 0, 1],
    ].map(([n, ...v]) => `<tr><th scope="row">${n}</th>${v.map((x) => `<td>${x ? '<span class="yes" aria-hidden="true"></span><span class="sr-only">есть</span>' : '<span class="no" aria-hidden="true"></span><span class="sr-only">нет</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table>
  </div>
</section>
${itemSections([
  { title: 'Комплекты', items: pick('data', 'search', 'search-tdm', 'search-pgs', 'search-lt') },
  { title: 'Модули к комплектам', items: pick('data', 'improject', 'mrp', 'requirements', 'statistics') },
  { title: 'Связь с системами проектирования', text: 'Данные идут в обе стороны: изменили массу в модели, обновились атрибут и спецификация.', items: pick('data', 'cad-connector', 'cad-connectors', 'ecad-connectors') },
  { title: 'Сервер', items: pick('data', 'app-server') },
])}
${callToAction()}`,
};

const reference = {
  file: 'reference.html',
  title: 'Справочники IMBase и IMH: ГОСТ, материалы, сортамент',
  description: 'Единая база НСИ для конструкторов, технологов и отдела стандартизации: более 3000 ГОСТ, 4 000 000 записей, 3400 марок материалов, 8000 таблиц сортамента.',
  body: `
${masthead({ art: 'profiles', trail: [line, [by.reference.title]], title: 'Справочники', lead: 'Одна база стандартных изделий и материалов для чертежа, спецификации и техпроцесса. Конструктор и технолог выбирают из одного списка.' })}
<section class="wrap block"><h2 class="sr-only">Объём справочников</h2>
  <dl class="figures wide">
    <div><dt>ГОСТ на крепёж, подшипники, материалы, инструмент</dt><dd>более 3000</dd></div>
    <div><dt>записей в справочниках</dt><dd>4 000 000</dd></div>
    <div><dt>марок материалов, покрытий, клеев и масел</dt><dd>более 3400</dd></div>
    <div><dt>таблиц сортамента</dt><dd>около 8000</dd></div>
  </dl>
</section>
${itemSections([{ title: 'Справочники и комплекты', items: by.reference.items }])}
<section class="tinted"><div class="wrap block">
  <div class="split-head"><h2>Путь одной записи</h2><p>Материал выбирают один раз. Дальше он идёт по системе вместе со своими свойствами.</p></div>
  ${steps([
    ['Модель', 'В Cadmech конструктор выбирает марку и сортамент, плотность нужна для расчёта массы'],
    ['Чертёж', 'Материал попадает в основную надпись и атрибуты документа'],
    ['Спецификация', 'AVS берёт обозначение по ГОСТ из той же записи'],
    ['Техпроцесс', 'Techcard подбирает заготовку и считает норму расхода'],
  ], 'in-row four')}
  <p class="note">Справочники уже входят в Search, AVS Pro, Cadmech и Techcard. Отдельный комплект IMBase Pro нужен, когда базу ведёт отдел стандартизации без остальных модулей.</p>
</div></section>
${callToAction()}`,
};

const design = {
  file: 'design.html',
  title: 'Cadmech: проектирование по ЕСКД в КОМПАС, AutoCAD, NX',
  description: 'Cadmech дополняет КОМПАС-3D, Inventor, NX, Creo, Solid Edge, SOLIDWORKS, AutoCAD, BricsCAD и nanoCAD: стандартные изделия, чертежи по ЕСКД, спецификации.',
  body: `
${masthead({ art: 'board', trail: [line, [by.design.title]], title: 'Конструкторское проектирование', lead: 'Cadmech добавляет в вашу систему проектирования стандартные изделия, оформление по ЕСКД и автоматические спецификации.' })}
<section class="wrap block" aria-labelledby="sys">
  <div class="split-head"><h2 id="sys">Выберите свою систему</h2><p>Для каждой системы есть своё приложение. Внутри одни и те же справочники и одинаковая логика работы.</p></div>
  <div class="cad-lists">
    ${[['Модели и чертежи', 'Приложение 3D'], ['Чертежи', 'Приложение 2D']].map(([t, k]) => `<div><h3>${t}</h3><ul class="cad-list">${by.design.items.filter((i) => i.kind === k).map((i) => `<li id="${i.id}"><b>${i.code}</b><span>${i.name.toLowerCase().replace('для ', 'для ').replace(/для (.*)/, (_, s) => 'для ' + i.name.slice(4))}</span></li>`).join('')}</ul></div>`).join('')}
  </div>
</section>
<section class="tinted"><div class="wrap block">
  <h2>Три комплектации</h2>
  ${table('Комплектации Cadmech', ['Комплектация', 'Что внутри', 'Кому подходит'], [
    ['LT', 'Проектирование и справочники IMBase Pro', 'Нужны стандартные изделия и оформление чертежей'],
    ['Базовая', 'То же и AVS Pro', 'Нужны ещё спецификации и ведомости'],
    ['Pro', 'То же и Search', 'Нужны архив, версии и работа группой'],
  ])}
</div></section>
<section class="wrap block model" aria-labelledby="model">
  <div>
    <h2 id="model">Модель несёт все требования</h2>
    <p>Размеры, шероховатость, допуски, покрытия и твёрдость конструктор задаёт прямо на поверхностях модели, как требует ГОСТ 2.052 для электронной модели изделия. Чертёж по такой модели получается почти автоматически.</p>
    ${list([
      'Крепёжные соединения вместе с отверстиями в деталях',
      'Валы, зубчатые и червячные передачи, резьбовые элементы',
      'Шаблоны оформления типовых элементов, принятых на предприятии',
      'Позиции из спецификации сами встают на полки-выноски',
    ])}
  </div>
  <div class="bogie" role="img" aria-label="Линейный рисунок двухосной тележки вагона"></div>
</section>
<section class="tinted"><div class="wrap block">
  <h2>От сборки к деталям и обратно</h2>
  <dl class="roles">
    <div><dt>От сборочного чертежа</dt><dd>Конструктор чертит сборку, а чертежи деталей получает готовыми на 70–80 %.</dd></div>
    <div><dt>От детали</dt><dd>Готовые детали собираются в узел, спецификация формируется по ходу работы.</dd></div>
    <div><dt>С расчётами</dt><dd>Модули Rotation и Spring проектируют тела вращения и пружины в AutoCAD, BricsCAD и nanoCAD. <a href="tools.html#rotation">Расширения</a></dd></div>
  </dl>
</div></section>
${callToAction()}`,
};

const process_ = {
  file: 'process.html',
  title: 'Techcard: технологическая подготовка производства (MPM)',
  description: 'IPS Techcard: расцеховочные маршруты, техпроцессы, режимы обработки, нормирование труда и материалов, операционные эскизы и комплект карт по ЕСТД.',
  body: `
${masthead({ art: 'route', trail: [line, [by.process.title]], title: 'Технологическая подготовка', lead: 'Techcard проектирует маршруты и техпроцессы по тому составу и чертежу, которые утвердил конструктор.' })}
<section class="wrap block">
  <div class="split-head"><h2>Работа технолога по шагам</h2><p>На каждом шаге система предлагает оборудование, оснастку и материалы из справочников и считает параметры.</p></div>
  ${steps([
    ['Маршрут', 'Расцеховка и технологический состав изделия'],
    ['Заготовка', 'Сортамент, размеры и норма расхода материала'],
    ['Операции', 'Переходы, оборудование, оснастка, режимы обработки'],
    ['Нормы', 'Трудовое нормирование по операциям'],
    ['Карты', 'Маршрутные, операционные и карты эскизов в PDF'],
  ], 'in-row')}
</section>
${itemSections([{ title: 'Комплекты Techcard', text: 'Комплекты отличаются рабочим местом. Их можно сочетать на одном предприятии.', items: by.process.items }])}
<section class="tinted"><div class="wrap block">
  <h2>Что уже есть в поставке</h2>
  <div class="facts three">
    <div><h3>Справочники</h3><p>Сортамент, оборудование, оснастка, персонал, операции и переходы.</p></div>
    <div><h3>Бланки</h3><p>Настроенные маршрутная карта, операционная карта, карта эскизов и другие формы.</p></div>
    <div><h3>Расчёты</h3><p>Примеры расчёта режимов обработки, норм времени и материалов, которые можно изменить под себя.</p></div>
  </div>
</div></section>
<section class="wrap block"><h2>Похожая деталь уже была</h2><p class="intro">IMShape находит детали, близкие по форме. Технолог берёт готовый техпроцесс и меняет только отличия. <a href="tools.html#imshape">Поиск деталей по форме</a></p></section>
${callToAction()}`,
};

const tools = {
  file: 'tools.html',
  title: 'Расширения IPS: AVS, Rotation, Spring, IMShape, конвертеры',
  description: 'Дополнительные модули КСУОД IPS: спецификации AVS, тела вращения, пружины, поиск деталей по форме, перенос моделей в КОМПАС-3D, набор разработчика.',
  body: `
${masthead({ art: 'springs', trail: [line, [by.tools.title]], title: 'Расширения', lead: 'Небольшие модули для конкретных задач: выпустить спецификацию, рассчитать пружину, найти похожую деталь, перенести модель.' })}
<div class="block-top"></div>
${itemSections([
  { title: 'Документы', items: pick('tools', 'avs', 'avs-pro') },
  { title: 'Детали', items: pick('tools', 'rotation', 'spring', 'imshape') },
  { title: 'Перенос моделей и чертежей', items: pick('tools', 'converter-inventor', 'converter-sw', 'ugtrans') },
  { title: 'Для руководителя и разработчика', items: pick('tools', 'labour', 'devkit') },
])}
${callToAction()}`,
};

const exchange = {
  file: 'exchange.html',
  title: 'Обмен данными IPS: веб-доступ, филиалы, ERP и MES',
  description: 'IPS WebInterface Client, IPS WebPortal и IPS XML: работа из браузера, синхронизация баз филиалов, передача данных в ERP, MES, MDC и MDA.',
  body: `
${masthead({ art: 'train', trail: [line, [by.exchange.title]], title: 'Обмен данными', lead: 'Данные об изделии доступны там, где работают люди: в браузере, в филиале, у подрядчика и в учётной системе.' })}
<div class="block-top"></div>
${itemSections([{ title: 'Три способа обмена', items: by.exchange.items }])}
<section class="tinted"><div class="wrap block">
  <h2>Какой способ выбрать</h2>
  ${table('Способы обмена данными', ['Задача', 'Что использовать'], [
    ['Согласовать документ с планшета или с Linux', 'WebInterface Client'],
    ['Держать одинаковыми базы головного предприятия и филиала', 'WebPortal'],
    ['Передать состав и техпроцессы в ERP или MES', 'IPS XML'],
    ['Передать данные в 1С:Предприятие', 'Готовый модуль для Search'],
    ['Написать собственную связь', 'Development KIT и открытый API'],
  ], 'two')}
</div></section>
${callToAction(undefined, undefined, 'desk')}`,
};

/* ---------- Implementation, prices, support, company ---------- */
const implementation = {
  file: 'implementation.html',
  title: 'Внедрение КСУОД IPS: этапы, сроки, обучение',
  description: 'Как проходит внедрение КСУОД IPS: подготовка, проектирование, настройка, опытно-промышленная эксплуатация. Развёртывание, обучение и сопровождение.',
  body: `
${masthead({ art: 'truss', trail: [['Внедрение']], title: 'Внедрение', lead: 'Систему собираем пролёт за пролётом: каждый этап заканчивается результатом, на который опирается следующий.' })}
<section class="wrap block">
  <div class="split-head"><h2>Пять этапов</h2><p>Проект занимает от 6 до 18 месяцев. Срок зависит от объёма, стоимость этапа от его трудоёмкости.</p></div>
  ${steps([
    ['Подготовка проекта', 'Определяем цели, участников и границы проекта, утверждаем устав'],
    ['Проектирование системы', 'Описываем, как будут работать службы: роли, маршруты, типы документов, права'],
    ['Настройка и ввод', 'Настраиваем систему, пишем инструкции и регламенты, обучаем участников, выбираем изделие для проверки'],
    ['Опытно-промышленная эксплуатация', 'Ведём выбранное изделие в системе, собираем замечания, исправляем и проверяем повторно'],
    ['Завершение', 'Подписываем акт о сдаче в промышленную эксплуатацию и переходим к сопровождению'],
  ], 'column')}
</section>
<section class="tinted"><div class="wrap block">
  <h2>Что нужно со стороны предприятия</h2>
  <dl class="roles">
    <div><dt>Участие руководства</dt><dd>Внедрение меняет порядок работы служб, поэтому решения должен принимать тот, кто за них отвечает.</dd></div>
    <div><dt>Рабочая группа</dt><dd>Конструктор, технолог, архив и ИТ-служба: люди, которые знают, как всё устроено на деле.</dd></div>
    <div><dt>Изделие для проверки</dt><dd>Настоящее и не слишком большое, чтобы пройти путь от состава до комплекта карт.</dd></div>
  </dl>
</div></section>
<section class="wrap block">
  <h2>Наши услуги</h2>
  <div class="facts">
    <div><h3>Развёртывание</h3><p>Установка сервера приложений, базы данных и рабочих мест.</p></div>
    <div><h3>Внедрение</h3><p>Настройка под порядок работы предприятия и перенос накопленных данных.</p></div>
    <div><h3>Обучение</h3><p>Отдельные программы для пользователей, ключевых сотрудников и администраторов.</p></div>
    <div><h3>Сопровождение</h3><p>Консультации, исправление ошибок и новые версии по договору с ${company.short}.</p></div>
  </div>
</section>
${callToAction('Обсудим ваш проект', 'Расскажите, сколько человек будет работать в системе и с какой службы хотите начать.')}`,
};

const prices = {
  file: 'prices.html',
  title: 'Цены на КСУОД IPS: лицензии и годовая подписка',
  description: 'Стоимость лицензий и подписки КСУОД IPS Search, Techcard и сервера приложений в рублях без НДС. Условия поставки и продления.',
  body: `
${masthead({ art: 'desk', trail: [['Цены']], title: 'Цены', lead: 'Лицензия бессрочная, подписка годовая. Цены указаны в рублях без НДС.' })}
<section class="wrap block">
  <h2 class="sr-only">Стоимость лицензий и подписки</h2>
  ${table('Стоимость лицензий и подписки', ['Продукт', 'Лицензия, руб.', 'Подписка на год, руб.'], [
    ['КСУОД IPS Search', 'от 215 000', 'от 64 500'],
    ['КСУОД IPS Techcard', 'от 412 620', 'от 123 786'],
    ['КСУОД IPS Сервер приложений<small>три лицензии: для разработки, проверки и работы</small>', 'от 900 000', '270 000'],
    ['Дополнительная лицензия сервера<small>на каждые следующие 100 пользователей</small>', 'от 600 000', '180 000'],
  ], 'prices')}
  <p class="note">Стоимость остальных модулей и комплектов считаем по запросу: <a href="mailto:${company.sales}">${company.sales}</a>.</p>
</section>
<section class="tinted"><div class="wrap block">
  <h2>Как устроена подписка</h2>
  <dl class="roles">
    <div><dt>Что входит</dt><dd>Новые версии, в том числе старшие, техническое сопровождение, консультации и исправление ошибок.</dd></div>
    <div><dt>Срок и стоимость</dt><dd>Один год, 30 % цены лицензии. Лицензии поставляются только вместе с подпиской.</dd></div>
    <div><dt>Дополнительные лицензии</dt><dd>Подписка на них считается помесячно до даты окончания действующей, чтобы продлевать всё сразу.</dd></div>
    <div><dt>Если подписка закончилась</dt><dd>Система продолжает работать. Чтобы вернуть подписку, оплачивают пропущенный период, но не больше 100 % стоимости лицензий.</dd></div>
  </dl>
</div></section>
<section class="wrap block narrow">
  <h2>Права на использование</h2>
  <p>Все права на КСУОД IPS принадлежат ${company.legal}. Покупатель получает неисключительное право: устанавливать и запускать программу, хранить её, делать резервные копии и активировать лицензии.</p>
</section>
${callToAction('Посчитаем точную стоимость', 'Напишите, какие модули нужны и сколько будет рабочих мест.')}`,
};

const support = {
  file: 'support.html',
  title: 'Поддержка и документация КСУОД IPS',
  description: 'Руководства пользователя и администратора КСУОД IPS Search, Techcard и сервера приложений. Как обратиться в техническую поддержку.',
  body: `
${masthead({ art: 'sheets', trail: [['Поддержка']], title: 'Поддержка и документация', lead: `Техподдержка отвечает по адресу <a href="mailto:${company.support}">${company.support}</a>, ${company.hours}.` })}
<section class="wrap block">
  <h2>Документация</h2>
  ${docs.map((d) => `<div class="doc-row"><h3>${d.name}</h3><ul>${d.files.map(([t, f]) => `<li><a href="${docsBase}${encodeURIComponent(f)}">${icon('file')}<span>${t}<small>PDF</small></span></a></li>`).join('')}</ul></div>`).join('')}
</section>
<section class="tinted"><div class="wrap block">
  <h2>Чтобы ответ пришёл быстрее</h2>
  ${list([
    'Назовите продукт и его версию',
    'Опишите, что делали и что произошло, по шагам',
    'Приложите снимок экрана и текст ошибки',
    'Укажите организацию и номер договора',
  ])}
  <p class="actions"><a class="button" href="mailto:${company.support}">Написать в поддержку</a></p>
</div></section>`,
};

const about = {
  file: 'company.html',
  title: 'О компании КСУОД: контакты и заявка на демонстрацию',
  description: 'ООО «Инженерные Цифровые Комплексы» производит и внедряет КСУОД IPS. Адрес в Москве, телефон, почта и заявка на демонстрацию системы.',
  body: `
${masthead({ art: 'bogie', trail: [['Компания']], title: 'Компания', lead: `${company.legal} производит, внедряет и сопровождает КСУОД IPS: систему для конструкторской и технологической подготовки производства.` })}
<section class="wrap block" aria-labelledby="who">
  <h2 id="who">Чем мы занимаемся</h2>
  <div class="facts three">
    <div><h3>Продукт</h3><p>Линейка КСУОД IPS: данные об изделии, справочники, проектирование и технология в одной базе. <a href="products.html">Вся линейка</a></p></div>
    <div><h3>Проекты</h3><p>Развёртывание, настройка и обучение на предприятиях машиностроения, приборостроения и в проектных организациях. <a href="implementation.html">Внедрение</a></p></div>
    <div><h3>Сопровождение</h3><p>Консультации, исправление ошибок и новые версии по годовой подписке. <a href="support.html">Поддержка</a></p></div>
  </div>
</section>
<section class="tinted" id="demo" aria-labelledby="demo-title"><div class="wrap block contact">
  <div>
    <h2 id="demo-title">Заявка на демонстрацию</h2>
    <p>Заполните форму, и сайт соберёт из неё письмо. Оно откроется в вашей почтовой программе, отправите вы его сами. На сайте данные не сохраняются.</p>
    <form class="demo-form" data-demo novalidate action="mailto:${company.sales}" method="post" enctype="text/plain">
      <div class="field"><label for="f-name">Имя</label><input id="f-name" name="Имя" autocomplete="name" required aria-describedby="e-name"><p class="error" id="e-name" hidden>Напишите, как к вам обращаться</p></div>
      <div class="field"><label for="f-org">Организация</label><input id="f-org" name="Организация" autocomplete="organization" required aria-describedby="e-org"><p class="error" id="e-org" hidden>Укажите организацию</p></div>
      <div class="field"><label for="f-tel">Телефон <span>необязательно</span></label><input id="f-tel" name="Телефон" type="tel" autocomplete="tel"></div>
      <div class="field"><label for="f-topic">Что показать</label><select id="f-topic" name="Что показать"><option>Систему целиком</option>${groups.map((g) => `<option>${g.title}</option>`).join('')}</select></div>
      <div class="field full"><label for="f-text">Задача <span>необязательно</span></label><textarea id="f-text" name="Задача" rows="4" aria-describedby="h-text"></textarea><p class="hint" id="h-text">Что проектируете, в какой системе, сколько рабочих мест</p></div>
      <p class="actions full"><button class="button" type="submit">Подготовить письмо</button></p>
    </form>
    <div class="letter" data-letter hidden tabindex="-1">
      <p><b>Письмо готово.</b> Если почтовая программа не открылась, скопируйте текст и отправьте его на <a href="mailto:${company.sales}">${company.sales}</a>.</p>
      <pre data-letter-text></pre>
      <p class="actions"><button class="button quiet" type="button" data-copy>Скопировать текст</button> <span role="status" data-copy-status></span></p>
    </div>
  </div>
  <dl class="contacts" id="contacts">
    <div><dt>Телефон</dt><dd><a href="${company.phoneHref}">${company.phone}</a><small>${company.hours}</small></dd></div>
    <div><dt>Продажи и внедрение</dt><dd><a href="mailto:${company.sales}">${company.sales}</a></dd></div>
    <div><dt>Техподдержка</dt><dd><a href="mailto:${company.support}">${company.support}</a></dd></div>
    <div><dt>Руководство</dt><dd><a href="mailto:${company.director}">${company.director}</a></dd></div>
    <div><dt>Адрес</dt><dd>${company.address}</dd></div>
  </dl>
</div></section>`,
};

const notFound = {
  file: '404.html', hidden: true,
  title: 'Страница не найдена | КСУОД IPS',
  description: 'Такой страницы нет. Перейдите к линейке продуктов КСУОД IPS или на главную.',
  body: `${masthead({ trail: [['Страница не найдена']], title: 'Такой страницы нет', lead: 'Возможно, адрес изменился. Нужный модуль проще всего найти в линейке.', extra: '<p class="actions"><a class="button" href="products.html">Открыть линейку</a> <a class="button quiet" href="index.html">На главную</a></p>' })}`,
};

export const pages = [home, products, data, reference, design, process_, tools, exchange, implementation, prices, support, about, notFound];
export { allItems };
