import { useState, useCallback } from 'react'

// Helper to get initial state synchronously from localStorage
const getInitialState = () => {
  const auth = localStorage.getItem('admin_auth')
  if (auth) {
    try {
      const userData = JSON.parse(auth)
      return { isAuthenticated: true, user: userData, loading: false }
    } catch (e) {
      // Clear corrupted data
      localStorage.removeItem('admin_auth')
    }
  }
  return { isAuthenticated: false, user: null, loading: false }
}

export const useAuth = () => {
  // Initialize state instantly, no useEffect delay
  const initialState = getInitialState()
  const [isAuthenticated, setIsAuthenticated] = useState(initialState.isAuthenticated)
  const [user, setUser] = useState(initialState.user)
  const [loading, setLoading] = useState(initialState.loading)

  const login = useCallback((userData) => {
    localStorage.setItem('admin_auth', JSON.stringify(userData))
    setIsAuthenticated(true)
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('admin_auth')
    setIsAuthenticated(false)
    setUser(null)
  }, [])

  return { isAuthenticated, user, login, logout, loading }
}