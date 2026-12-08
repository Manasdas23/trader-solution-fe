import { useState } from 'react'
import QuotesTable from '@/components/QuotesTable'
import { Card, CardHeader, DataBadge } from '@/components/ui/primitives'
import { demoQuotes } from '@/data/demo'
import { cn } from '@/lib/utils'

const CLASSES = ['Stocks', 'ETFs', 'Indices', 'Forex', 'Crypto', 'Futures', 'Options'] as const

export default function Markets() {
  const [tab, setTab] = useState<(typeof CLASSES)[number]>('Stocks')
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Markets</h1>
      <div className="flex gap-1 border-b border-line">
        {CLASSES.map((c) => (
          <button
            key={c}
            onClick={() => setTab(c)}
            className={cn('-mb-px border-b-2 px-3 py-2 text-sm', tab === c ? 'border-accent text-fg' : 'border-transparent text-muted hover:text-fg')}
          >
            {c}
          </button>
        ))}
      </div>
      <Card>
        <CardHeader title={tab} right={<DataBadge kind="demo" />} />
        {tab === 'Stocks' ? (
          <QuotesTable data={demoQuotes} />
        ) : (
          <p className="p-8 text-center text-sm text-muted">
            No {tab.toLowerCase()} data yet. This asset class is enabled once a market-data provider with licensed coverage is connected.
          </p>
        )}
      </Card>
    </div>
  )
}
