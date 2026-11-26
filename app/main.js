// Japan by Numbers: hash routing and the controls. The pages are in views.js
// and the figures in data.js; this file only routes and wires the controls:
// year ranges, chart/table toggles, the currency switch, sortable columns
// and the indicator search. window.__shotReady is false while a page renders
// and true once it is on screen, so a screenshot script knows when to capture.
//
//   #/                overview
//   #/population      population and demography
//   #/economy         the economy
//   #/labour          the labour market
//   #/prices          prices and inflation
//   #/regions         prefectures
//   #/data            data centre (search + CSV downloads)
//   #/about           about, sources, independence note

import { NAV, aboutPage, dataPage, economyPage, labourPage, missingPage, overview, populationPage, pricesPage, regionsPage } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

const ui = {
  range: 'all',
  tables: {},
  sort: { prefectures: null, regions: null },
  gdpUnit: 'usd',
  search: '',
};

const ROUTES = {
  '': overview,
  population: populationPage,
  economy: economyPage,
  labour: labourPage,
  prices: pricesPage,
  regions: regionsPage,
  data: dataPage,
  about: aboutPage,
};

const TITLES = {
  '': 'Japan by Numbers — National Statistics',
  population: 'Population | Japan by Numbers',
  economy: 'Economy | Japan by Numbers',
  labour: 'Labour | Japan by Numbers',
  prices: 'Prices | Japan by Numbers',
  regions: 'Regions | Japan by Numbers',
  data: 'Data centre | Japan by Numbers',
  about: 'About | Japan by Numbers',
};

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/([a-z]*)/);
  const route = match ? match[1] : '';
  const page = ROUTES[route] ?? missingPage;
  document.title = TITLES[route] ?? 'Japan by Numbers';
  nav.innerHTML = NAV.map(
    ([href, label]) => `<a href="${href}"${(href === '#/' ? route === '' : href === `#/${route}`) ? ' aria-current="page"' : ''}>${label}</a>`,
  ).join('');
  app.innerHTML = page(ui);
  const search = document.getElementById('indicator-search');
  if (search) {
    search.addEventListener('input', () => {
      ui.search = search.value;
      const pos = search.selectionStart;
      render();
      const again = document.getElementById('indicator-search');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

app.addEventListener('click', (event) => {
  const range = event.target.closest('[data-range]');
  if (range) {
    ui.range = range.getAttribute('data-range');
    render();
    return;
  }
  const toggle = event.target.closest('[data-toggle]');
  if (toggle) {
    const [key, view] = toggle.getAttribute('data-toggle').split(':');
    ui.tables[key] = view;
    render();
    return;
  }
  const currency = event.target.closest('[data-currency]');
  if (currency) {
    ui.gdpUnit = currency.getAttribute('data-currency');
    render();
    return;
  }
  const th = event.target.closest('th[data-sort]');
  if (th) {
    const [table, key] = th.getAttribute('data-sort').split(':');
    const current = ui.sort[table];
    ui.sort[table] = current && current.key === key && current.dir === 'asc' ? { key, dir: 'desc' } : { key, dir: 'asc' };
    render();
  }
});

window.addEventListener('hashchange', render);
render();
