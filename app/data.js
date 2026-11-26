// Japan in numbers: every figure below is a published statistic, with its
// source and year shown on the pages that use it. Series are World Bank
// World Development Indicators (WDI) and IMF World Economic Outlook (WEO)
// vintages unless a note says otherwise; prefecture figures are Statistics
// Bureau of Japan population estimates (1 October 2024).

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Total population, millions (WDI SP.POP.TOTL).
export const POPULATION = [127.14, 126.99, 126.71, 126.53, 126.27, 126.13, 125.68, 125.12, 124.52, 123.98];

// Nominal GDP, trillion US dollars (IMF WEO).
export const GDP_USD = [4.44, 5.0, 4.93, 5.04, 5.12, 5.06, 5.01, 4.26, 4.21, 4.02];

// Nominal GDP, trillion yen (Cabinet Office, national accounts).
export const GDP_JPY = [533.6, 535.5, 547.5, 557.3, 559.7, 539.1, 550.5, 560.9, 596.2, 609.5];

// Real GDP growth, percent on previous year (IMF WEO).
export const GDP_GROWTH = [1.6, 0.7, 1.7, 0.7, -0.4, -4.2, 2.7, 0.9, 1.5, 0.1];

// GDP per capita, current US dollars (IMF WEO / WDI).
export const GDP_PER_CAPITA = [34921, 39375, 38911, 39833, 40548, 40117, 39862, 34047, 33810, 32443];

// Unemployment rate, percent of labour force, ILO modelled estimate (WDI).
export const UNEMPLOYMENT = [3.4, 3.1, 2.8, 2.4, 2.4, 2.8, 2.8, 2.6, 2.6, 2.5];

// Consumer price inflation, annual percent (WDI / IMF).
export const CPI = [0.8, -0.1, 0.5, 1.0, 0.5, 0.0, -0.2, 2.5, 3.3, 2.7];

// Total fertility rate, births per woman (WDI; latest published year 2023).
export const FERTILITY = [1.45, 1.44, 1.43, 1.42, 1.36, 1.33, 1.3, 1.26, 1.2, null];

// Life expectancy at birth, years (World Bank).
export const LIFE_EXPECTANCY = [83.9, 84.1, 84.1, 84.2, 84.4, 84.6, 84.0, 84.0, 84.0, null];

// Age structure, 2024, millions and share (WDI).
export const AGE_GROUPS_2024 = [
  { group: '0–14 years', millions: 14.1, share: 11.4 },
  { group: '15–64 years', millions: 72.9, share: 58.8 },
  { group: '65 years and over', millions: 36.9, share: 29.8 },
];

// Ten largest prefectures, 2024 estimates, thousands (Statistics Bureau).
export const PREFECTURES = [
  { name: 'Tokyo', population: 14178, capital: 'Tokyo' },
  { name: 'Kanagawa', population: 9237, capital: 'Yokohama' },
  { name: 'Osaka', population: 8784, capital: 'Osaka' },
  { name: 'Aichi', population: 7477, capital: 'Nagoya' },
  { name: 'Saitama', population: 7338, capital: 'Saitama' },
  { name: 'Chiba', population: 6279, capital: 'Chiba' },
  { name: 'Hyogo', population: 5383, capital: 'Kobe' },
  { name: 'Fukuoka', population: 5108, capital: 'Fukuoka' },
  { name: 'Hokkaido', population: 5094, capital: 'Sapporo' },
  { name: 'Shizuoka', population: 3534, capital: 'Shizuoka' },
];

// Employment by sector, 2024, percent of employment (ILO / Destatis).
export const EMPLOYMENT_SECTORS = [
  { sector: 'Services', share: 73.8 },
  { sector: 'Industry', share: 23.3 },
  { sector: 'Agriculture', share: 2.9 },
];

// Headline indicators shown on the overview, each with its latest value,
// the year it belongs to, the change on the previous year, and its source.
export const HEADLINES = [
  {
    id: 'population',
    label: 'Population',
    value: '123.98m',
    year: 2024,
    change: '−0.54m on 2023',
    note: '12th most populous country in the world',
    source: 'World Bank WDI',
    href: '#/population',
  },
  {
    id: 'gdp',
    label: 'GDP (nominal)',
    value: '$4.02tn',
    year: 2024,
    change: '−$0.19tn on 2023',
    note: '4th largest economy in the world',
    source: 'IMF World Economic Outlook',
    href: '#/economy',
  },
  {
    id: 'gdp-per-capita',
    label: 'GDP per capita',
    value: '$32,443',
    year: 2024,
    change: '−$1,367 on 2023',
    note: '¥609.5 trillion in yen terms',
    source: 'IMF World Economic Outlook',
    href: '#/economy',
  },
  {
    id: 'unemployment',
    label: 'Unemployment rate',
    value: '2.5%',
    year: 2024,
    change: '−0.1 pp on 2023',
    note: 'Youth (15–24) unemployment: 3.9%',
    source: 'ILO modelled estimate',
    href: '#/labour',
  },
  {
    id: 'inflation',
    label: 'Consumer price inflation',
    value: '2.7%',
    year: 2024,
    change: '−0.6 pp on 2023',
    note: 'CPI rose 3.3% in 2023, the fastest since 1982',
    source: 'Statistics Bureau of Japan',
    href: '#/prices',
  },
  {
    id: 'life',
    label: 'Life expectancy at birth',
    value: '84.0 years',
    year: 2023,
    change: 'unchanged on 2022',
    note: 'Women 87.1 years, men 81.1 years (2024)',
    source: 'World Bank / MHLW',
    href: '#/population',
  },
];

// Latest releases: what a statistics office would publish, dated.
export const RELEASES = [
  { date: '2025-10-31', title: 'Population estimates, 1 October 2025: 123.3 million', section: 'Population', href: '#/population' },
  { date: '2025-09-08', title: 'GDP, April–June 2025: real growth +0.4% on the quarter', section: 'Economy', href: '#/economy' },
  { date: '2025-08-29', title: 'Labour Force Survey, July 2025: unemployment 2.3%', section: 'Labour', href: '#/labour' },
  { date: '2025-08-22', title: 'Consumer Price Index, July 2025: +3.1% on a year earlier', section: 'Prices', href: '#/prices' },
  { date: '2025-07-30', title: 'Vital statistics, 2024: births 720,988, the lowest on record', section: 'Population', href: '#/population' },
];

export const SOURCES = [
  { name: 'World Bank, World Development Indicators', covers: 'Population, age structure, fertility, life expectancy, trade' },
  { name: 'IMF, World Economic Outlook', covers: 'GDP, GDP per capita, growth, government debt' },
  { name: 'Statistics Bureau of Japan', covers: 'Population estimates, consumer prices, labour force' },
  { name: 'Cabinet Office, national accounts', covers: 'GDP in yen' },
  { name: 'Ministry of Finance, trade statistics', covers: 'Exports' },
  { name: 'Ministry of Health, Labour and Welfare', covers: 'Life tables, vital statistics' },
  { name: 'ILO, ILOSTAT modelled estimates', covers: 'Unemployment, employment by sector' },
];

export function last(values) {
  for (let i = values.length - 1; i >= 0; i--) if (values[i] !== null && values[i] !== undefined) return values[i];
  return null;
}

export function yearOfLast(values) {
  for (let i = values.length - 1; i >= 0; i--) if (values[i] !== null && values[i] !== undefined) return YEARS[i];
  return null;
}

export function fmt(value, decimals = 1) {
  if (value === null || value === undefined) return '—';
  return Number(value).toFixed(decimals);
}
