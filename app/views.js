// HTML for every page of Japan by Numbers. All figures come from data.js;
// every chart and table is built from those figures, and every control on
// the page (range buttons, chart/table toggles, sortable columns, search)
// is wired up by main.js.

import {
  AGE_GROUPS_2024,
  CPI,
  EMPLOYMENT_SECTORS,
  FERTILITY,
  GDP_GROWTH,
  GDP_JPY,
  GDP_PER_CAPITA,
  GDP_USD,
  HEADLINES,
  LIFE_EXPECTANCY,
  POPULATION,
  PREFECTURES,
  RELEASES,
  SOURCES,
  UNEMPLOYMENT,
  YEARS,
  fmt,
} from './data.js';
import { barChart, lineChart, shareBars } from './charts.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const NAV = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/labour', 'Labour'],
  ['#/prices', 'Prices'],
  ['#/regions', 'Regions'],
  ['#/data', 'Data'],
  ['#/about', 'About'],
];

function rangeButtons(ui) {
  const r = ui.range;
  return `<div class="controls" role="group" aria-label="Year range">
    <button data-range="all" class="${r === 'all' ? 'on' : ''}">2015–2024</button>
    <button data-range="early" class="${r === 'early' ? 'on' : ''}">2015–2019</button>
    <button data-range="recent" class="${r === 'recent' ? 'on' : ''}">2020–2024</button>
  </div>`;
}

function viewToggle(ui, key) {
  const v = ui.tables[key] ?? 'chart';
  return `<div class="controls" role="group" aria-label="Show as">
    <button data-toggle="${key}:chart" class="${v === 'chart' ? 'on' : ''}">Chart</button>
    <button data-toggle="${key}:table" class="${v === 'table' ? 'on' : ''}">Table</button>
  </div>`;
}

export function sliceRange(years, values, range) {
  const pairs = years.map((y, i) => [y, values[i]]).filter(([, v]) => v !== null && v !== undefined);
  if (range === 'early') return pairs.filter(([y]) => y <= 2019);
  if (range === 'recent') return pairs.filter(([y]) => y >= 2020);
  return pairs;
}

function seriesTable(years, values, columns) {
  const rows = years
    .map((y, i) => `<tr><td>${y}</td>${values.map((v) => `<td>${v[i] === null || v[i] === undefined ? '—' : fmt(v[i], columns.decimals ?? 1)}</td>`).join('')}</tr>`)
    .join('');
  return `<table class="data"><thead><tr><th>Year</th>${columns.headers.map((h) => `<th>${escape(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${escape(text)}</p>`;
}

function statCard(h) {
  return `<a class="card" href="${h.href}">
    <span class="card-label">${escape(h.label)}</span>
    <span class="card-value">${escape(h.value)}</span>
    <span class="card-year">Latest: ${h.year}</span>
    <span class="card-change">${escape(h.change)}</span>
    <span class="card-note">${escape(h.note)}</span>
    <span class="card-source">Source: ${escape(h.source)}</span>
  </a>`;
}

export function overview(ui) {
  const pop = sliceRange(YEARS, POPULATION, ui.range);
  const gdp = sliceRange(YEARS, GDP_USD, ui.range);
  const cards = HEADLINES.map(statCard).join('');
  const releases = RELEASES.map(
    (r) =>
      `<li><a href="${r.href}"><strong>${escape(r.title)}</strong><span>${escape(r.date)} · ${escape(r.section)}</span></a></li>`,
  ).join('');
  return `<section class="hero">
    <p class="kicker">National statistics · Japan</p>
    <h1>Japan in numbers</h1>
    <p class="lede">The population, the economy, work and prices — the figures that describe
    a country of 124 million people, drawn from published official statistics and kept in one place.</p>
    <p class="updated">Latest figures: 2024, unless a series says otherwise · Updated 26 November 2026</p>
  </section>
  <section class="cards" aria-label="Headline indicators">${cards}</section>
  <section class="panel">
    <div class="panel-head"><h2>Population, 2015–2024</h2>${rangeButtons(ui)}${viewToggle(ui, 'popOverview')}</div>
    ${ui.tables.popOverview === 'table'
      ? seriesTable(pop.map(([y]) => y), [pop.map(([, v]) => v)], { headers: ['Population (millions)'] })
      : lineChart(pop.map(([y]) => y), pop.map(([, v]) => v), { label: 'Total population of Japan, millions', unit: 'm', decimals: 2 })}
    <p>Japan's population has fallen every year since 2009. It stood at 123.98 million in 2024, down 0.54 million on 2023. <a href="#/population">Population in detail →</a></p>
    ${sourceLine('World Bank, World Development Indicators (SP.POP.TOTL).')}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Nominal GDP, 2015–2024</h2>${viewToggle(ui, 'gdp')}</div>
    ${ui.tables.gdp === 'table'
      ? seriesTable(gdp.map(([y]) => y), [gdp.map(([, v]) => v)], { headers: ['GDP (US$ trillion)'] })
      : barChart(gdp.map(([y]) => y), gdp.map(([, v]) => v), { label: 'Nominal GDP of Japan, trillion US dollars', unit: 'US$tn', color: '#12395b' })}
    <p>Nominal GDP was $4.02 trillion in 2024 — the world's fourth largest economy. In yen it grew to ¥609.5 trillion. <a href="#/economy">Economy in detail →</a></p>
    ${sourceLine('IMF, World Economic Outlook.')}
  </section>
  <section class="panel">
    <h2>Latest releases</h2>
    <ul class="releases">${releases}</ul>
  </section>
  <section class="topics">
    <h2>Explore by topic</h2>
    <div class="topic-grid">
      <a href="#/population"><strong>Population</strong><span>124 million people, ageing fast, concentrated in ten prefectures</span></a>
      <a href="#/economy"><strong>Economy</strong><span>GDP, growth, debt and trade</span></a>
      <a href="#/labour"><strong>Labour</strong><span>2.5% unemployment and who works where</span></a>
      <a href="#/prices"><strong>Prices</strong><span>Inflation after three decades of flat prices</span></a>
      <a href="#/regions"><strong>Regions</strong><span>Where Japan lives: the ten largest prefectures</span></a>
      <a href="#/data"><strong>Data centre</strong><span>Every indicator, searchable, with CSV downloads</span></a>
    </div>
  </section>`;
}

export function populationPage(ui) {
  const pop = sliceRange(YEARS, POPULATION, ui.range);
  const fert = sliceRange(YEARS, FERTILITY, ui.range);
  const life = sliceRange(YEARS, LIFE_EXPECTANCY, ui.range);
  const total2024 = 123.98;
  const prefRows = [...PREFECTURES]
    .sort((a, b) => {
      const s = ui.sort.prefectures;
      if (!s) return b.population - a.population;
      const dir = s.dir === 'asc' ? 1 : -1;
      if (s.key === 'name') return dir * a.name.localeCompare(b.name);
      if (s.key === 'share') return dir * (a.population / total2024 - b.population / total2024);
      return dir * (a.population - b.population);
    })
    .map(
      (p) =>
        `<tr><td>${escape(p.name)}</td><td>${escape(p.capital)}</td><td>${(p.population / 1000).toFixed(2)}m</td><td>${((p.population / 1000 / total2024) * 100).toFixed(1)}%</td></tr>`,
    )
    .join('');
  return `<h1>Population</h1>
  <p class="lede">Japan is shrinking and ageing: the population falls by roughly half a
  million people a year, nearly three in ten residents are 65 or older, and more than half
  the country lives in ten prefectures.</p>
  <section class="facts">
    <div><strong>123.98m</strong><span>Total population, 2024</span></div>
    <div><strong>−0.4%</strong><span>Population change, 2024</span></div>
    <div><strong>342</strong><span>People per km², 2024</span></div>
    <div><strong>49.5 years</strong><span>Median age, 2024 (UN)</span></div>
    <div><strong>92.2%</strong><span>Living in urban areas, 2024</span></div>
    <div><strong>1.20</strong><span>Births per woman, 2023</span></div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Total population</h2>${rangeButtons(ui)}${viewToggle(ui, 'population')}</div>
    ${ui.tables.population === 'table'
      ? seriesTable(pop.map(([y]) => y), [pop.map(([, v]) => v)], { headers: ['Population (millions)'], decimals: 2 })
      : lineChart(pop.map(([y]) => y), pop.map(([, v]) => v), { label: 'Total population of Japan, millions', unit: 'm', decimals: 2 })}
    ${sourceLine('World Bank, World Development Indicators (SP.POP.TOTL).')}
  </section>
  <section class="panel">
    <h2>Age structure, 2024</h2>
    ${shareBars(AGE_GROUPS_2024.map((g) => ({ label: g.group, share: g.share, value: `${g.millions}m · ${g.share}%` })), { label: 'Population by age group, 2024' })}
    <p>Children under 15 are 11.4% of the population; people 65 and over are 29.8% — the highest share of older people of any large country.</p>
    ${sourceLine('World Bank, World Development Indicators.')}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Fertility and life expectancy</h2>${rangeButtons(ui)}</div>
    <div class="split">
      <div>${lineChart(fert.map(([y]) => y), fert.map(([, v]) => v), { label: 'Total fertility rate', decimals: 2, color: '#b3382e' })}<p class="chart-cap">Births per woman — 1.20 in 2023, the lowest on record.</p></div>
      <div>${lineChart(life.map(([y]) => y), life.map(([, v]) => v), { label: 'Life expectancy at birth, years', unit: 'years', decimals: 1, color: '#0e7c7b' })}<p class="chart-cap">Life expectancy at birth — 84.0 years in 2023.</p></div>
    </div>
    ${sourceLine('World Bank, World Development Indicators. Fertility 2024 not yet published.')}
  </section>
  <section class="panel">
    <h2>Ten largest prefectures, 2024</h2>
    <p>Click a column heading to sort. The ten largest prefectures hold 72.4 million people — 58% of Japan.</p>
    <table class="data sortable">
      <thead><tr>
        <th data-sort="prefectures:name">Prefecture</th>
        <th data-sort="prefectures:capital">Capital</th>
        <th data-sort="prefectures:population">Population</th>
        <th data-sort="prefectures:share">Share of Japan</th>
      </tr></thead>
      <tbody>${prefRows}</tbody>
    </table>
    ${sourceLine('Statistics Bureau of Japan, population estimates, 1 October 2024.')}
    <p><a href="data/population.csv" download>Download the population series as CSV ↓</a></p>
  </section>`;
}

export function economyPage(ui) {
  const gdp = sliceRange(YEARS, ui.gdpUnit === 'jpy' ? GDP_JPY : GDP_USD, ui.range);
  const growth = sliceRange(YEARS, GDP_GROWTH, ui.range);
  const pc = sliceRange(YEARS, GDP_PER_CAPITA, ui.range);
  const unit = ui.gdpUnit === 'jpy' ? '¥tn' : 'US$tn';
  return `<h1>Economy</h1>
  <p class="lede">The world's fourth largest economy: $4.02 trillion in 2024, growing barely
  at all in real terms, carrying the largest government debt burden of any advanced economy.</p>
  <section class="facts">
    <div><strong>$4.02tn</strong><span>Nominal GDP, 2024</span></div>
    <div><strong>$32,443</strong><span>GDP per capita, 2024</span></div>
    <div><strong>+0.1%</strong><span>Real GDP growth, 2024</span></div>
    <div><strong>236.7%</strong><span>Government gross debt, % of GDP, 2024</span></div>
    <div><strong>¥109.2tn</strong><span>Exports, 2024</span></div>
    <div><strong>46.4%</strong><span>Trade, % of GDP, 2024</span></div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Nominal GDP</h2>
      <div class="controls" role="group" aria-label="Currency">
        <button data-currency="usd" class="${ui.gdpUnit !== 'jpy' ? 'on' : ''}">US dollars</button>
        <button data-currency="jpy" class="${ui.gdpUnit === 'jpy' ? 'on' : ''}">Yen</button>
      </div>
      ${rangeButtons(ui)}${viewToggle(ui, 'gdp2')}
    </div>
    ${ui.tables.gdp2 === 'table'
      ? seriesTable(gdp.map(([y]) => y), [gdp.map(([, v]) => v)], { headers: [`GDP (${ui.gdpUnit === 'jpy' ? '¥ trillion' : 'US$ trillion'})`], decimals: 2 })
      : barChart(gdp.map(([y]) => y), gdp.map(([, v]) => v), { label: 'Nominal GDP of Japan', unit, color: '#12395b' })}
    <p>The yen's fall cut the dollar value of GDP from $5.12 trillion in 2019 to $4.02 trillion in 2024, even as GDP in yen rose to a record ¥609.5 trillion.</p>
    ${sourceLine('IMF, World Economic Outlook; Cabinet Office, national accounts.')}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Real GDP growth</h2>${rangeButtons(ui)}</div>
    ${barChart(growth.map(([y]) => y), growth.map(([, v]) => v), { label: 'Real GDP growth, percent', unit: '%', color: '#0e7c7b' })}
    <p>Growth was +0.1% in 2024 after +1.5% in 2023. The pandemic year 2020 saw the sharpest fall in the series, −4.2%.</p>
    ${sourceLine('IMF, World Economic Outlook.')}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>GDP per capita</h2>${rangeButtons(ui)}</div>
    ${lineChart(pc.map(([y]) => y), pc.map(([, v]) => v), { label: 'GDP per capita, current US dollars', unit: 'US$', decimals: 0, color: '#12395b' })}
    <p>GDP per person was $32,443 in 2024 — below South Korea's for the first time on some measures, and far below the $40,548 peak of 2019 in dollar terms.</p>
    ${sourceLine('IMF, World Economic Outlook.')}
    <p><a href="data/economy.csv" download>Download the economy series as CSV ↓</a></p>
  </section>`;
}

export function labourPage(ui) {
  const un = sliceRange(YEARS, UNEMPLOYMENT, ui.range);
  return `<h1>Labour</h1>
  <p class="lede">Japan's labour market is the tightest of any large economy: unemployment
  has stayed below 3% for a decade, and more people work than ever before — 69.3 million in the labour force.</p>
  <section class="facts">
    <div><strong>2.5%</strong><span>Unemployment rate, 2024</span></div>
    <div><strong>63.2%</strong><span>Labour force participation, 2024</span></div>
    <div><strong>69.3m</strong><span>Labour force, 2023</span></div>
    <div><strong>3.9%</strong><span>Youth unemployment (15–24), 2024</span></div>
    <div><strong>61.7%</strong><span>Employment-to-population ratio, 2024</span></div>
    <div><strong>30.5%</strong><span>Long-term unemployed, % of unemployed, 2024</span></div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Unemployment rate</h2>${rangeButtons(ui)}${viewToggle(ui, 'unemployment')}</div>
    ${ui.tables.unemployment === 'table'
      ? seriesTable(un.map(([y]) => y), [un.map(([, v]) => v)], { headers: ['Unemployment rate (%)'] })
      : lineChart(un.map(([y]) => y), un.map(([, v]) => v), { label: 'Unemployment rate, percent of labour force', unit: '%', decimals: 1, color: '#0e7c7b' })}
    <p>Unemployment peaked at 3.4% in 2015 and has not risen above 2.8% since, even through the pandemic. The 2024 rate of 2.5% is among the lowest in the OECD.</p>
    ${sourceLine('ILO modelled estimate, World Bank WDI (SL.UEM.TOTL.ZS).')}
  </section>
  <section class="panel">
    <h2>Employment by sector, 2024</h2>
    ${shareBars(EMPLOYMENT_SECTORS.map((s) => ({ label: s.sector, share: s.share })), { label: 'Employment by sector, 2024', color: '#12395b' })}
    <p>Services employ 73.8% of workers, industry 23.3% and agriculture 2.9%. Manufacturing still accounts for 28.7% of gross value added.</p>
    ${sourceLine('ILO / Destatis country profile, 2024.')}
    <p><a href="data/labour.csv" download>Download the labour series as CSV ↓</a></p>
  </section>`;
}

export function pricesPage(ui) {
  const cpi = sliceRange(YEARS, CPI, ui.range);
  return `<h1>Prices</h1>
  <p class="lede">After three decades in which prices barely moved, inflation returned:
  consumer prices rose 2.7% in 2024, after 3.3% in 2023 — the fastest since 1982.</p>
  <section class="facts">
    <div><strong>2.7%</strong><span>CPI inflation, 2024</span></div>
    <div><strong>3.3%</strong><span>CPI inflation, 2023</span></div>
    <div><strong>−0.2%</strong><span>CPI inflation, 2021 (deflation)</span></div>
    <div><strong>0.8%</strong><span>CPI inflation, 2015</span></div>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Consumer price inflation</h2>${rangeButtons(ui)}${viewToggle(ui, 'cpi')}</div>
    ${ui.tables.cpi === 'table'
      ? seriesTable(cpi.map(([y]) => y), [cpi.map(([, v]) => v)], { headers: ['CPI inflation (%)'] })
      : barChart(cpi.map(([y]) => y), cpi.map(([, v]) => v), { label: 'Consumer price inflation, annual percent', unit: '%', color: '#b3382e' })}
    <p>Red bars are years prices fell. Between 2015 and 2021 inflation never exceeded 1.0%; the Bank of Japan's 2% target was met only when import prices surged in 2022.</p>
    ${sourceLine('Statistics Bureau of Japan; World Bank WDI (FP.CPI.TOTL.ZG).')}
    <p><a href="data/prices.csv" download>Download the prices series as CSV ↓</a></p>
  </section>
  <section class="panel">
    <h2>What drove it</h2>
    <ul class="bullets">
      <li><strong>2022 (+2.5%):</strong> energy and food import prices jumped after the yen weakened and commodity prices rose.</li>
      <li><strong>2023 (+3.3%):</strong> the fastest annual rise since 1982, led by food and services.</li>
      <li><strong>2024 (+2.7%):</strong> inflation eased but stayed above the Bank of Japan's 2% target for a third year.</li>
      <li><strong>2015–2021:</strong> inflation averaged 0.4% a year — the tail of Japan's deflationary era.</li>
    </ul>
  </section>`;
}

export function regionsPage(ui) {
  const total2024 = 123.98;
  const rows = [...PREFECTURES]
    .sort((a, b) => {
      const s = ui.sort.regions;
      if (!s) return b.population - a.population;
      const dir = s.dir === 'asc' ? 1 : -1;
      if (s.key === 'name') return dir * a.name.localeCompare(b.name);
      if (s.key === 'share') return dir * (a.population / total2024 - b.population / total2024);
      return dir * (a.population - b.population);
    })
    .map(
      (p, i) =>
        `<tr><td>${i + 1}</td><td>${escape(p.name)}</td><td>${escape(p.capital)}</td><td>${(p.population / 1000).toFixed(2)}m</td><td>${((p.population / 1000 / total2024) * 100).toFixed(1)}%</td></tr>`,
    )
    .join('');
  return `<h1>Regions</h1>
  <p class="lede">Japan's 47 prefectures range from Tokyo's 14.2 million people to
  Tottori's half a million. The ten largest hold 72.4 million people — 58% of the country.</p>
  <section class="panel">
    <h2>Population by prefecture, 2024</h2>
    ${shareBars(PREFECTURES.map((p) => ({ label: p.name, share: (p.population / 1000 / total2024) * 100, value: `${(p.population / 1000).toFixed(2)}m` })), { label: 'Share of Japan’s population by prefecture, 2024', color: '#12395b' })}
    ${sourceLine('Statistics Bureau of Japan, population estimates, 1 October 2024.')}
  </section>
  <section class="panel">
    <h2>Ten largest prefectures</h2>
    <p>Click a column heading to sort.</p>
    <table class="data sortable">
      <thead><tr>
        <th>Rank</th>
        <th data-sort="regions:name">Prefecture</th>
        <th data-sort="regions:capital">Capital</th>
        <th data-sort="regions:population">Population</th>
        <th data-sort="regions:share">Share of Japan</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p>Tokyo alone holds 11.4% of Japan's population; the Greater Tokyo area — Tokyo, Kanagawa, Saitama and Chiba — holds 29.4%.</p>
    ${sourceLine('Statistics Bureau of Japan, population estimates, 1 October 2024.')}
  </section>`;
}

const INDICATORS = [
  ['Population', '123.98m', 2024, 'World Bank WDI'],
  ['Population growth', '−0.4%', 2024, 'World Bank WDI'],
  ['Population density', '342 per km²', 2024, 'World Bank WDI'],
  ['Median age', '49.5 years', 2024, 'UN World Population Prospects'],
  ['Urban population', '92.2%', 2024, 'World Bank WDI'],
  ['Total fertility rate', '1.20 births per woman', 2023, 'World Bank WDI'],
  ['Life expectancy at birth', '84.0 years', 2023, 'World Bank'],
  ['Life expectancy, women', '87.1 years', 2024, 'World Bank WDI'],
  ['Life expectancy, men', '81.1 years', 2024, 'World Bank WDI'],
  ['Nominal GDP', '$4.02 trillion', 2024, 'IMF WEO'],
  ['Nominal GDP (yen)', '¥609.5 trillion', 2024, 'Cabinet Office'],
  ['Real GDP growth', '+0.1%', 2024, 'IMF WEO'],
  ['GDP per capita', '$32,443', 2024, 'IMF WEO'],
  ['Government gross debt', '236.7% of GDP', 2024, 'IMF WEO'],
  ['Exports', '¥109.2 trillion', 2024, 'Ministry of Finance'],
  ['Trade', '46.4% of GDP', 2024, 'World Bank WDI'],
  ['Unemployment rate', '2.5%', 2024, 'ILO modelled estimate'],
  ['Youth unemployment (15–24)', '3.9%', 2024, 'ILO / Destatis'],
  ['Labour force participation', '63.2%', 2024, 'World Bank WDI'],
  ['Labour force', '69.3 million', 2023, 'Statistics Bureau of Japan'],
  ['Employment-to-population ratio', '61.7%', 2024, 'World Bank WDI'],
  ['Consumer price inflation', '2.7%', 2024, 'Statistics Bureau of Japan'],
  ['Employment, services', '73.8%', 2024, 'ILO'],
  ['Employment, industry', '23.3%', 2024, 'ILO'],
  ['Employment, agriculture', '2.9%', 2024, 'ILO'],
];

export function dataPage(ui) {
  const q = (ui.search ?? '').toLowerCase();
  const rows = INDICATORS.filter(
    ([name, value, year, src]) =>
      !q || name.toLowerCase().includes(q) || value.toLowerCase().includes(q) || src.toLowerCase().includes(q),
  )
    .map(
      ([name, value, year, src]) =>
        `<tr><td>${escape(name)}</td><td>${escape(value)}</td><td>${year}</td><td>${escape(src)}</td></tr>`,
    )
    .join('');
  return `<h1>Data centre</h1>
  <p class="lede">Every indicator on this site in one table. Type to filter, and
  download the full annual series as CSV.</p>
  <section class="panel">
    <label class="search-label" for="indicator-search">Search indicators</label>
    <input id="indicator-search" type="search" placeholder="Try “inflation”, “GDP” or “population”…" value="${escape(ui.search ?? '')}" autocomplete="off">
    <table class="data" id="indicator-table">
      <thead><tr><th>Indicator</th><th>Latest value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="4">No indicator matches that search.</td></tr>'}</tbody>
    </table>
    <p>${INDICATORS.length} indicators · ${rows ? '' : '0 shown · '}Figures are the latest published value for each series.</p>
  </section>
  <section class="panel">
    <h2>Download the series</h2>
    <ul class="downloads">
      <li><a href="data/population.csv" download>population.csv</a> — total population, 2015–2024</li>
      <li><a href="data/economy.csv" download>economy.csv</a> — GDP in dollars and yen, growth, GDP per capita, 2015–2024</li>
      <li><a href="data/labour.csv" download>labour.csv</a> — unemployment rate, 2015–2024</li>
      <li><a href="data/prices.csv" download>prices.csv</a> — consumer price inflation, 2015–2024</li>
    </ul>
    <p>CSV files are plain text, one row per year, free to reuse with a link to the source named in the file header.</p>
  </section>`;
}

export function aboutPage() {
  const sources = SOURCES.map((s) => `<li><strong>${escape(s.name)}</strong> — ${escape(s.covers)}</li>`).join('');
  return `<h1>About this site</h1>
  <p class="lede">Japan by Numbers is an independent presentation of Japan's published
  national statistics: population, the economy, work and prices, in one place, with the
  source and year of every figure shown beside it.</p>
  <section class="panel">
    <h2>How to read it</h2>
    <ul class="bullets">
      <li>Every headline card links to the page with the full series behind it.</li>
      <li>Charts cover 2015–2024; use the range buttons to look at half the decade, and the Chart / Table switch to see the numbers as a table.</li>
      <li>Column headings on the prefecture tables sort the table; the search box on the Data page filters all 25 indicators.</li>
      <li>CSV downloads on the Data page carry the same annual series the charts draw.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>Sources</h2>
    <ul class="bullets">${sources}</ul>
    <p>Figures are reproduced as published; where a series was last published for an
    earlier year (fertility, 2023; labour force, 2023) the page says so. Dollar GDP
    figures move with the yen: the 2024 fall in dollar GDP is mostly the exchange rate,
    not the economy shrinking — GDP in yen reached a record ¥609.5 trillion.</p>
  </section>
  <section class="panel">
    <h2>A note on independence</h2>
    <p>This site is an independent work built for the make.fun bounty “Make the best
    national statistics site”. It is not affiliated with the Statistics Bureau of Japan,
    the Cabinet Office, the IMF, the World Bank or any government agency, and it is not
    an official publication. Figures are cited to their publishers so any reader can check them.</p>
  </section>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
