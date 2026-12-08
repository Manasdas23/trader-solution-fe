import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import {
  Bell, Briefcase, CandlestickChart, FileText, FlaskConical, Gauge, Globe, LayoutDashboard,
  LineChart, Newspaper, PanelLeftClose, PanelLeftOpen, Search, Settings, SlidersHorizontal,
  Star, Radar, LogOut, type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { signedOut, toggleSidebar, useAppDispatch, useAppSelector } from '@/store'
import { Button, Input } from '@/components/ui/primitives'

export const NAV: { to: string; label: string; icon: LucideIcon; group: string }[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, group: 'Market' },
  { to: '/markets', label: 'Markets', icon: Globe, group: 'Market' },
  { to: '/screener', label: 'Stock Screener', icon: SlidersHorizontal, group: 'Market' },
  { to: '/charts', label: 'Advanced Charts', icon: CandlestickChart, group: 'Market' },
  { to: '/research', label: 'Company Research', icon: Search, group: 'Research' },
  { to: '/financials', label: 'Financial Statements', icon: FileText, group: 'Research' },
  { to: '/intelligence', label: 'Market Intelligence', icon: Radar, group: 'Research' },
  { to: '/options', label: 'Options Analytics', icon: Gauge, group: 'Research' },
  { to: '/news', label: 'News & Events', icon: Newspaper, group: 'Research' },
  { to: '/watchlists', label: 'Watchlists', icon: Star, group: 'Trade' },
  { to: '/portfolio', label: 'Portfolio', icon: Briefcase, group: 'Trade' },
  { to: '/paper-trading', label: 'Paper Trading', icon: LineChart, group: 'Trade' },
  { to: '/strategy-lab', label: 'Strategy Lab', icon: FlaskConical, group: 'Trade' },
  { to: '/alerts', label: 'Alerts', icon: Bell, group: 'Account' },
  { to: '/settings', label: 'Settings', icon: Settings, group: 'Account' },
]

export default function AppShell() {
  const user = useAppSelector((s) => s.auth.user)
  const collapsed = useAppSelector((s) => s.ui.sidebarCollapsed)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  if (!user) return <Navigate to="/login" replace />

  const groups = [...new Set(NAV.map((n) => n.group))]

  return (
    <div className="flex h-full">
      <aside className={cn('flex shrink-0 flex-col border-r border-line bg-bg-2 transition-[width]', collapsed ? 'w-14' : 'w-56')}>
        <div className="flex h-12 items-center gap-2 border-b border-line px-3">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded bg-accent text-sm font-bold">T</span>
          {!collapsed && <span className="font-semibold tracking-tight">TradersSolution</span>}
        </div>
        <nav className="flex-1 overflow-y-auto py-2">
          {groups.map((g) => (
            <div key={g} className="mb-2">
              {!collapsed && <div className="px-4 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted">{g}</div>}
              {NAV.filter((n) => n.group === g).map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  title={collapsed ? label : undefined}
                  className={({ isActive }) =>
                    cn(
                      'mx-2 flex items-center gap-3 rounded-md px-2.5 py-2 text-sm text-muted hover:bg-card hover:text-fg',
                      isActive && 'bg-card text-fg shadow-[inset_2px_0_0_var(--color-accent)]',
                    )
                  }
                >
                  <Icon size={17} className="shrink-0" />
                  {!collapsed && <span className="truncate">{label}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="flex h-10 items-center justify-center border-t border-line text-muted hover:text-fg"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-3 border-b border-line bg-bg-2 px-4">
          <div className="relative w-full max-w-sm">
            <Search size={15} className="pointer-events-none absolute left-2.5 top-2.5 text-muted" />
            <Input className="pl-8" placeholder="Search symbols, companies…" aria-label="Search" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-xs text-muted sm:inline">{user.email}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                dispatch(signedOut())
                navigate('/login')
              }}
            >
              <LogOut size={14} /> Sign out
            </Button>
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
