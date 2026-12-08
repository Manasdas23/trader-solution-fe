import { useMemo, useState } from 'react'
import { Download, RotateCcw } from 'lucide-react'
import QuotesTable from '@/components/QuotesTable'
import { Button, Card, CardHeader, DataBadge, Input } from '@/components/ui/primitives'
import { demoQuotes } from '@/data/demo'

const SECTORS = ['All', ...new Set(demoQuotes.map((q) => q.sector))]

const EMPTY = { minCap: '', maxPe: '', minChg: '', sector: 'All' }

/**
 * Client-side filtering over demo data. The real screener sends a validated filter
 * tree to the backend, which compiles it to allowlisted SQLAlchemy queries.
 * No user text is ever executed as SQL.
 */
export default function Screener() {
  const [f, setF] = useState(EMPTY)
  const rows = useMemo(
    () =>
      demoQuotes.filter(
        (q) =>
          (f.minCap === '' || q.marketCap >= Number(f.minCap) * 1e9) &&
          (f.maxPe === '' || q.pe <= Number(f.maxPe)) &&
          (f.minChg === '' || q.changePct >= Number(f.minChg)) &&
          (f.sector === 'All' || q.sector === f.sector),
      ),
    [f],
  )

  function exportCsv() {
    const head = 'symbol,name,price,changePct,volume,marketCap,pe,sector,currency'
    const body = rows.map((q) => [q.symbol, q.name, q.price, q.changePct, q.volume, q.marketCap, q.pe, q.sector, q.currency].join(','))
    const url = URL.createObjectURL(new Blob([[head, ...body].join('\n')], { type: 'text/csv' }))
    Object.assign(document.createElement('a'), { href: url, download: 'screener-demo.csv' }).click()
    URL.revokeObjectURL(url)
  }

  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Stock Screener</h1>
      <Card className="p-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <label className="space-y-1 text-xs text-muted">Min market cap (B)
            <Input type="number" value={f.minCap} onChange={set('minCap')} placeholder="e.g. 500" />
          </label>
          <label className="space-y-1 text-xs text-muted">Max P/E
            <Input type="number" value={f.maxPe} onChange={set('maxPe')} placeholder="e.g. 30" />
          </label>
          <label className="space-y-1 text-xs text-muted">Min change %
            <Input type="number" value={f.minChg} onChange={set('minChg')} placeholder="e.g. 1" />
          </label>
          <label className="space-y-1 text-xs text-muted">Sector
            <select value={f.sector} onChange={set('sector')} className="h-9 w-full rounded-md border border-line bg-bg-2 px-2 text-sm text-fg">
              {SECTORS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <div className="flex items-end gap-2">
            <Button variant="outline" onClick={() => setF(EMPTY)}><RotateCcw size={14} /> Reset</Button>
            <Button variant="outline" onClick={exportCsv}><Download size={14} /> CSV</Button>
          </div>
        </div>
      </Card>
      <Card>
        <CardHeader title={`${rows.length} results`} right={<DataBadge kind="demo" />} />
        <QuotesTable data={rows} />
      </Card>
    </div>
  )
}
