import { lazy, Suspense } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppShell, { NAV } from '@/components/layout/AppShell'
import Auth from '@/pages/Auth'
import Markets from '@/pages/Markets'
import Placeholder from '@/pages/Placeholder'
import Screener from '@/pages/Screener'
import { store } from '@/store'

const Charts = lazy(() => import('@/pages/Charts'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1 } } })

const BUILT = new Set(['/', '/markets', '/screener', '/charts'])

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Suspense fallback={<div className="p-6 text-muted">Loading…</div>}>
          <Routes>
            <Route path="/login" element={<Auth mode="login" />} />
            <Route path="/register" element={<Auth mode="register" />} />
            <Route element={<AppShell />}>
              <Route index element={<Dashboard />} />
              <Route path="markets" element={<Markets />} />
              <Route path="screener" element={<Screener />} />
              <Route path="charts" element={<Charts />} />
              {NAV.filter((n) => !BUILT.has(n.to)).map((n) => (
                <Route key={n.to} path={n.to.slice(1)} element={<Placeholder />} />
              ))}
              <Route path="*" element={<Placeholder />} />
            </Route>
          </Routes>
        </Suspense>
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  )
}

