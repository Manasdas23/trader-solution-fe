/**
 * DEMO DATA ONLY.
 * Nothing in this file is real market data. Every screen that renders it
 * must show the <DataBadge kind="demo" /> label. It is replaced by API calls
 * once the backend market-data module exists.
 */

export interface Quote {
  symbol: string
  name: string
  price: number
  changePct: number
  volume: number
  marketCap: number
  pe: number
  sector: string
  currency: string
}

export const DEMO_CURRENCY = 'USD'

export const demoQuotes: Quote[] = [
  { symbol: 'AAA', name: 'Alpha Systems', price: 182.4, changePct: 2.31, volume: 54_200_000, marketCap: 2.9e12, pe: 29.4, sector: 'Technology', currency: 'USD' },
  { symbol: 'BRV', name: 'Bravo Motors', price: 241.15, changePct: -1.84, volume: 98_700_000, marketCap: 7.6e11, pe: 62.1, sector: 'Consumer Cyclical', currency: 'USD' },
  { symbol: 'CHL', name: 'Charlie Health', price: 512.9, changePct: 0.74, volume: 4_900_000, marketCap: 4.8e11, pe: 24.8, sector: 'Healthcare', currency: 'USD' },
  { symbol: 'DLT', name: 'Delta Energy', price: 96.7, changePct: 3.9, volume: 21_300_000, marketCap: 3.1e11, pe: 11.2, sector: 'Energy', currency: 'USD' },
  { symbol: 'ECH', name: 'Echo Financial', price: 143.2, changePct: -0.42, volume: 12_800_000, marketCap: 4.2e11, pe: 13.9, sector: 'Financials', currency: 'USD' },
  { symbol: 'FOX', name: 'Foxtrot Retail', price: 168.55, changePct: 1.12, volume: 17_600_000, marketCap: 5.5e11, pe: 27.3, sector: 'Consumer Defensive', currency: 'USD' },
  { symbol: 'GLF', name: 'Golf Semiconductors', price: 874.3, changePct: 4.72, volume: 41_000_000, marketCap: 2.1e12, pe: 71.5, sector: 'Technology', currency: 'USD' },
  { symbol: 'HTL', name: 'Hotel Industrials', price: 212.8, changePct: -2.67, volume: 3_400_000, marketCap: 1.4e11, pe: 18.6, sector: 'Industrials', currency: 'USD' },
  { symbol: 'IND', name: 'India Telecom', price: 38.9, changePct: -3.15, volume: 66_900_000, marketCap: 1.6e11, pe: 9.8, sector: 'Communication', currency: 'USD' },
  { symbol: 'JLT', name: 'Juliet Utilities', price: 71.4, changePct: 0.19, volume: 8_100_000, marketCap: 1.2e11, pe: 17.1, sector: 'Utilities', currency: 'USD' },
  { symbol: 'KLO', name: 'Kilo Materials', price: 119.6, changePct: 1.76, volume: 9_700_000, marketCap: 9.5e10, pe: 15.4, sector: 'Materials', currency: 'USD' },
  { symbol: 'LMA', name: 'Lima Realty', price: 54.3, changePct: -0.88, volume: 5_300_000, marketCap: 4.4e10, pe: 33.0, sector: 'Real Estate', currency: 'USD' },
]

export interface IndexQuote {
  name: string
  value: number
  changePct: number
  spark: number[]
}

export const demoIndices: IndexQuote[] = [
  { name: 'DEMO-500', value: 5231.4, changePct: 0.62, spark: [5190, 5201, 5195, 5210, 5222, 5218, 5231] },
  { name: 'DEMO-TECH', value: 18340.8, changePct: 1.41, spark: [18020, 18090, 18070, 18180, 18250, 18290, 18341] },
  { name: 'DEMO-30', value: 39105.2, changePct: -0.18, spark: [39200, 39180, 39210, 39150, 39120, 39140, 39105] },
  { name: 'DEMO-SMALL', value: 2084.9, changePct: -0.77, spark: [2110, 2104, 2100, 2096, 2092, 2088, 2085] },
]

export const demoSectors = [
  { sector: 'Technology', changePct: 1.9 },
  { sector: 'Energy', changePct: 1.4 },
  { sector: 'Materials', changePct: 0.9 },
  { sector: 'Healthcare', changePct: 0.5 },
  { sector: 'Utilities', changePct: 0.1 },
  { sector: 'Financials', changePct: -0.3 },
  { sector: 'Real Estate', changePct: -0.6 },
  { sector: 'Industrials', changePct: -1.1 },
  { sector: 'Communication', changePct: -1.6 },
]

export const demoNews = [
  { id: 1, title: 'Sample headline: chipmakers lead a broad technology rally', source: 'Demo Wire', age: '12m' },
  { id: 2, title: 'Sample headline: energy stocks climb as crude firms', source: 'Demo Wire', age: '41m' },
  { id: 3, title: 'Sample headline: telecom sector slides after guidance cut', source: 'Demo Wire', age: '1h' },
  { id: 4, title: 'Sample headline: central bank minutes due Wednesday', source: 'Demo Wire', age: '3h' },
]

export const demoEvents = [
  { id: 1, when: 'Mon 14:30', event: 'Retail Sales (MoM)', impact: 'High' },
  { id: 2, when: 'Tue 10:00', event: 'Consumer Confidence', impact: 'Medium' },
  { id: 3, when: 'Wed 20:00', event: 'Policy Rate Decision', impact: 'High' },
  { id: 4, when: 'Thu 14:30', event: 'Jobless Claims', impact: 'Low' },
]

/** Deterministic pseudo-random generator so demo charts are stable between reloads. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface Candle {
  time: string // YYYY-MM-DD
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export function demoCandles(symbol: string, days = 260): Candle[] {
  const rand = mulberry32([...symbol].reduce((a, c) => a * 31 + c.charCodeAt(0), 7))
  const out: Candle[] = []
  let price = 100 + rand() * 100
  const d = new Date(Date.UTC(2025, 0, 1))
  while (out.length < days) {
    d.setUTCDate(d.getUTCDate() + 1)
    if (d.getUTCDay() === 0 || d.getUTCDay() === 6) continue
    const open = price
    const close = Math.max(1, open * (1 + (rand() - 0.48) * 0.035))
    const high = Math.max(open, close) * (1 + rand() * 0.012)
    const low = Math.min(open, close) * (1 - rand() * 0.012)
    out.push({
      time: d.toISOString().slice(0, 10),
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low: +low.toFixed(2),
      close: +close.toFixed(2),
      volume: Math.round(1e6 + rand() * 9e6),
    })
    price = close
  }
  return out
}
