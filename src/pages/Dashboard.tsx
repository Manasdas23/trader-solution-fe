import { Link } from 'react-router-dom'
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Line, LineChart } from 'recharts'
import { Card, CardHeader, DataBadge } from '@/components/ui/primitives'
import { demoEvents, demoIndices, demoNews, demoQuotes, demoSectors, DEMO_CURRENCY } from '@/data/demo'
import { changeColor, cn, fmtCompact, fmtPct, fmtPrice } from '@/lib/utils'
import { useAppSelector } from '@/store'

function MoverList({ title, rows, showVolume }: { title: string; rows: typeof demoQuotes; showVolume?: boolean }) {
  return (
    <Card>
      <CardHeader title={title} right={<DataBadge kind="demo" />} />
      <ul>
        {rows.map((q) => (
          <li key={q.symbol} className="flex items-center justify-between border-b border-line/50 px-4 py-2 last:border-0">
            <Link to={`/charts?symbol=${q.symbol}`} className="font-semibold hover:text-accent">{q.symbol}</Link>
            <span className="num text-muted">{showVolume ? fmtCompact(q.volume) : fmtPrice(q.price)}</span>
            <span className={cn('num w-16 text-right', changeColor(q.changePct))}>{fmtPct(q.changePct)}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

export default function Dashboard() {
  const watch = useAppSelector((s) => s.ui.watchlist)
  const sorted = [...demoQuotes].sort((a, b) => b.changePct - a.changePct)
  const gainers = sorted.slice(0, 5)
  const losers = sorted.slice(-5).reverse()
  const active = [...demoQuotes].sort((a, b) => b.volume - a.volume).slice(0, 5)
  const adv = demoQuotes.filter((q) => q.changePct > 0).length
  const dec = demoQuotes.filter((q) => q.changePct < 0).length
  const watched = demoQuotes.filter((q) => watch.includes(q.symbol))

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Dashboard</h1>
        <span className="text-xs text-muted">Prices in {DEMO_CURRENCY} · sample data, not real market prices</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {demoIndices.map((i) => (
          <Card key={i.name} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted">{i.name}</span>
              <DataBadge kind="demo" />
            </div>
            <div className="mt-1 flex items-end justify-between">
              <div>
                <div className="num text-xl font-semibold">{fmtPrice(i.value)}</div>
                <div className={cn('num text-sm', changeColor(i.changePct))}>{fmtPct(i.changePct)}</div>
              </div>
              <div className="h-10 w-24">
                <ResponsiveContainer>
                  <LineChart data={i.spark.map((v) => ({ v }))}>
                    <Line type="monotone" dataKey="v" dot={false} strokeWidth={1.8} stroke={i.changePct >= 0 ? '#16c784' : '#ea3943'} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <MoverList title="Top gainers" rows={gainers} />
        <MoverList title="Top losers" rows={losers} />
        <MoverList title="Most active" rows={active} showVolume />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Sector performance" right={<DataBadge kind="demo" />} />
          <div className="h-64 p-2">
            <ResponsiveContainer>
              <BarChart data={demoSectors} layout="vertical" margin={{ left: 24, right: 16 }}>
                <XAxis type="number" tick={{ fill: '#8b95a5', fontSize: 11 }} tickFormatter={(v) => `${v}%`} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="sector" width={110} tick={{ fill: '#8b95a5', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#1d2530' }} contentStyle={{ background: '#131820', border: '1px solid #252d38', borderRadius: 6 }} formatter={(v) => [`${v}%`, 'Change']} />
                <Bar dataKey="changePct" radius={2} isAnimationActive={false}>
                  {demoSectors.map((s) => <Cell key={s.sector} fill={s.changePct >= 0 ? '#16c784' : '#ea3943'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Market breadth" right={<DataBadge kind="demo" />} />
          <div className="space-y-3 p-4">
            <div className="flex h-3 overflow-hidden rounded-full bg-bg-2">
              <div className="bg-up" style={{ width: `${(adv / demoQuotes.length) * 100}%` }} />
              <div className="bg-down" style={{ width: `${(dec / demoQuotes.length) * 100}%` }} />
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-up">{adv} advancing</span>
              <span className="text-down">{dec} declining</span>
            </div>
            <p className="text-xs text-muted">Computed from the {demoQuotes.length} sample instruments only.</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader title="Watchlist" right={<Link to="/watchlists" className="text-xs text-accent">Manage</Link>} />
          {watched.length === 0 ? (
            <p className="p-4 text-sm text-muted">Star instruments in Markets to add them here.</p>
          ) : (
            <ul>
              {watched.map((q) => (
                <li key={q.symbol} className="flex items-center justify-between border-b border-line/50 px-4 py-2 last:border-0">
                  <span className="font-semibold">{q.symbol}</span>
                  <span className="num text-muted">{fmtPrice(q.price)}</span>
                  <span className={cn('num w-16 text-right', changeColor(q.changePct))}>{fmtPct(q.changePct)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <CardHeader title="News" right={<DataBadge kind="demo" />} />
          <ul>
            {demoNews.map((n) => (
              <li key={n.id} className="border-b border-line/50 px-4 py-2 last:border-0">
                <div className="text-sm">{n.title}</div>
                <div className="text-xs text-muted">{n.source} · {n.age} ago</div>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Economic calendar" right={<DataBadge kind="demo" />} />
          <ul>
            {demoEvents.map((e) => (
              <li key={e.id} className="flex items-center justify-between border-b border-line/50 px-4 py-2 last:border-0">
                <div>
                  <div className="text-sm">{e.event}</div>
                  <div className="text-xs text-muted">{e.when}</div>
                </div>
                <span className={cn('text-xs', e.impact === 'High' ? 'text-down' : e.impact === 'Medium' ? 'text-warn' : 'text-muted')}>{e.impact}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
