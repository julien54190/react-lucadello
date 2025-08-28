import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('auth_user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch { localStorage.removeItem('auth_user') }
    } else {
      api.me().then(setUser).catch(() => {})
    }
  }, [])

  const value = useMemo(() => ({
    user,
    isAdmin: user?.type === 'admin',
    async login(id, password) {
      const token = await api.login(id, password)
      localStorage.setItem('auth_token', typeof token === 'string' ? token : (token?.token || token))
      const me = await api.isAdmin().then(r=>({ id, type: r.isAdmin ? 'admin' : 'user' })).catch(()=>({ id, type: 'user' }))
      setUser(me)
      localStorage.setItem('auth_user', JSON.stringify(me))
      return me
    },
    async logout() {
      try { await api.logout() } catch {}
      setUser(null)
      localStorage.removeItem('auth_user')
    },
  }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}