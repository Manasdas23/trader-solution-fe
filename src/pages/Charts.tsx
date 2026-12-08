import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PriceChart, { type ChartType } from '@/components/charts/PriceChart'
import { Card, CardHeader, DataBadge } from '@/components/ui/primitives'
import { demoCandles, demoQuotes } from '@/data/demo'
import { changeColor, cn, fmtPct, fmtPrice } from '@/lib/utils'

const TYPES: { id: ChartType; label: string }[] = [
  { id: 'candles', label: 'Candles' },
  { id: 'ohlc', label: 'OHLC' },
  { id: 'line', label: 'Line' },
  { id: 'area', label: 'Area' },
]
const TIMEFRAMES = ['1D', '1W', '1M']

export default function Charts() {
  const [params, setParams] = useSearchParams()
  const symbol = demoQuotes.some((q) => q.symbol === params.get('symbol')) ? params.get('symbol')! : demoQuotes[0].symbol
  const quote = demoQuotes.find((q) => q.symbol === symbol)!
  const [type, setType] = useState<ChartType>('candles')
  const [volume, setVolume] = useState(true)
  const [tf, setTf] = useState('1D')
  const candles = useMemo(() => demoCandles(symbol), [symbol])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={symbol}
          onChange={(e) => setParams({ symbol: e.target.value })}
          className="h-9 rounded-md border border-line bg-bg-2 px-2 text-sm font-semibold"
          aria-label="Symbol"
        >
          {demoQuotes.map((q) => <option key={q.symbol} value={q.symbol}>{q.symbol} — {q.name}</option>)}
        </select>
        <span className="num text-lg font-semibold">{fmtPrice(quote.price)} <span className="text-xs font-normal text-muted">{quote.currency}</span></span>
        <span className={cn('num', changeColor(quote.changePct))}>{fmtPct(quote.changePct)}</span>
        <DataBadge kind="demo" />
      </div>

      <Card>
        <CardHeader
          title="Chart"
          right={
            <div className="flex items-center gap-4 text-xs">
              <div className="flex gap-1">
                {TIMEFRAMES.map((t) => (
                  <button key={t} onClick={() => setTf(t)} className={cn('rounded px-2 py-1', tf === t ? 'bg-accent text-white' : 'text-muted hover:text-fg')}>{t}</button>
                ))}
              </div>
              <div className="flex gap-1">
                {TYPES.map((t) => (
                  <button key={t.id} onClick={() => setType(t.id)} className={cn('rounded px-2 py-1', type === t.id ? 'bg-bg-2 text-fg' : 'text-muted hover:text-fg')}>{t.label}</button>
                ))}
              </div>
              <label className="flex items-center gap-1.5 text-muted">
                <input type="checkbox" checked={volume} onChange={(e) => setVolume(e.target.checked)} /> Volume
              </label>
            </div>
          }
        />
        <PriceChart candles={candles} type={type} showVolume={volume} height={460} />
      </Card>
      <p className="text-xs text-muted">
        Sample candles generated locally for layout purposes. Timeframe buttons are not wired yet; indicators, drawings and saved layouts arrive in the charting phase.
      </p>
    </div>
  )
}
