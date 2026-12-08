import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux'

export interface AuthUser {
  email: string
  name: string
}

const STORAGE_KEY = 'ts.demo.user'

function loadUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

/**
 * Placeholder session: a UI-only demo user kept in localStorage.
 * It is replaced by the JWT flow (in-memory access token + httpOnly refresh cookie)
 * when the backend auth module lands. No real authentication happens here.
 */
const authSlice = createSlice({
  name: 'auth',
  initialState: { user: loadUser() },
  reducers: {
    signedIn(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload
      localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload))
    },
    signedOut(state) {
      state.user = null
      localStorage.removeItem(STORAGE_KEY)
    },
  },
})

const uiSlice = createSlice({
  name: 'ui',
  initialState: { sidebarCollapsed: false, watchlist: ['AAA', 'GLF', 'DLT'] as string[] },
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed
    },
    toggleWatch(state, action: PayloadAction<string>) {
      const i = state.watchlist.indexOf(action.payload)
      if (i >= 0) state.watchlist.splice(i, 1)
      else state.watchlist.push(action.payload)
    },
  },
})

export const { signedIn, signedOut } = authSlice.actions
export const { toggleSidebar, toggleWatch } = uiSlice.actions

export const store = configureStore({
  reducer: { auth: authSlice.reducer, ui: uiSlice.reducer },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
