// Progressive enhancement: theme, menu, filter and the request form.
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Theme: light by default, the choice is kept in this browser. */
const meta = $('meta[name="color-scheme"]');
const setTheme = (theme) => {
  if (theme === 'dark') root.dataset.theme = 'dark';
  else delete root.dataset.theme;
  meta.content = theme;
  $('meta[name="theme-color"]').content = theme === 'dark' ? '#1f3b48' : '#d5e5eb';
};
$('[data-theme-toggle]').addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('theme', theme); } catch { /* Storage can be blocked. The theme still changes. */ }
});
addEventListener('storage', (e) => { if (e.key === 'theme') setTheme(e.newValue === 'dark' ? 'dark' : 'light'); });

/* Menu: one list. It is a popover on narrow screens and a row on wide ones. */
const menu = $('#site-menu');
const panel = $('#nav-panel');
const wide = matchMedia('(min-width: 70em)');
const layoutMenu = () => {
  root.classList.toggle('is-wide', wide.matches);
  if (wide.matches) {
    menu.removeAttribute('popover');
    panel.setAttribute('popover', '');
  } else {
    panel.removeAttribute('popover');
    menu.setAttribute('popover', '');
  }
};
layoutMenu();
wide.addEventListener('change', layoutMenu);
menu.addEventListener('click', (e) => { if (e.target.closest('a') && menu.matches('[popover]:popover-open')) menu.hidePopover(); });

/* Line-up filter. The state is kept in the address, so a filtered list can be shared. */
const filter = $('[data-filter]');
if (filter) {
  filter.hidden = false;
  const status = $('[data-filter-status]');
  const empty = $('[data-filter-empty]');
  const bodies = $$('[data-filter-table] tbody');
  const q = filter.elements.q;
  const norm = (s) => s.toLowerCase().replaceAll('ё', 'е').replaceAll('\u00a0', ' ').trim();
  const plural = (n) => ['позиция', 'позиции', 'позиций'][n % 100 > 10 && n % 100 < 20 ? 2 : [2, 0, 1, 1, 1][n % 10] ?? 2];
  const apply = () => {
    const role = filter.elements.role.value;
    const words = norm(q.value).split(/\s+/).filter(Boolean);
    let total = 0;
    for (const body of bodies) {
      let shown = 0;
      const [head, ...rows] = body.rows;
      for (const row of rows) {
        const text = norm(`${row.textContent} ${row.dataset.words ?? ''}`);
        const ok = (!role || row.dataset.roles.includes(role)) && words.every((w) => text.includes(w));
        row.hidden = !ok;
        if (ok) shown++;
      }
      head.hidden = shown === 0;
      body.hidden = shown === 0;
      total += shown;
    }
    status.textContent = `${total} ${plural(total)}`;
    empty.hidden = total > 0;
    $('[data-filter-table]').hidden = total === 0;
  };
  const params = new URLSearchParams(location.search);
  if (params.has('q')) q.value = params.get('q');
  const preset = $$('input[name="role"]', filter).find((r) => r.value === params.get('role'));
  if (preset) preset.checked = true;
  filter.addEventListener('input', () => {
    apply();
    const next = new URLSearchParams();
    if (q.value.trim()) next.set('q', q.value.trim());
    if (filter.elements.role.value) next.set('role', filter.elements.role.value);
    try { history.replaceState(null, '', `${location.pathname}${next.size ? `?${next}` : ''}${location.hash}`); } catch { /* Not allowed for local files in some browsers. */ }
  });
  filter.addEventListener('submit', (e) => e.preventDefault());
  apply();
}

/* Request form: builds a letter and opens the mail program. Nothing is sent by the site. */
const form = $('[data-demo]');
if (form) {
  const letter = $('[data-letter]');
  const check = (field) => {
    const bad = field.required && !field.value.trim();
    field.setAttribute('aria-invalid', String(bad));
    $(`#e-${field.id.slice(2)}`)?.toggleAttribute('hidden', !bad);
    return !bad;
  };
  const fields = $$('input, select, textarea', form);
  fields.forEach((f) => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const wrong = fields.filter((f) => !check(f));
    if (wrong.length) { wrong[0].focus(); return; }
    const text = fields.filter((f) => f.value.trim()).map((f) => `${f.name}: ${f.value.trim()}`).join('\n');
    const to = new URL(form.action).pathname;
    const subject = `Демонстрация КСУОД IPS: ${form.elements['Организация'].value.trim()}`;
    $('[data-letter-text]').textContent = text;
    letter.hidden = false;
    letter.focus();
    location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  });
  $('[data-copy]').addEventListener('click', async () => {
    const status = $('[data-copy-status]');
    try {
      await navigator.clipboard.writeText($('[data-letter-text]').textContent);
      status.textContent = 'Текст скопирован';
    } catch {
      getSelection().selectAllChildren($('[data-letter-text]'));
      status.textContent = 'Текст выделен, скопируйте его сочетанием клавиш';
    }
  });
}
