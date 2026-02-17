import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const navigate = useNavigate()

  useEffect(() => {
    if (token) {
      loadUser()
    } else {
      setLoading(false)
    }
  }, [token])

  const loadUser = async () => {
    try {
      const { data } = await api.get('/auth/me')
      setUser(data.data.user)
      setRole(data.data.role)
    } catch (error) {
      localStorage.removeItem('token')
      setToken(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password, userType = 'user') => {
    try {
      const endpoint = userType === 'builder' ? '/auth/builder/login' : '/auth/user/login'
      const { data } = await api.post(endpoint, { email, password })
      
      localStorage.setItem('token', data.token)
      setToken(data.token)
      setUser(data.data.user)
      setRole(data.data.role)
      
      toast.success('Logged in successfully!')
      
      if (data.data.role === 'builder') {
        navigate('/builder/dashboard')
      } else {
        navigate('/dashboard')
      }
      
      return { success: true }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed')
      return { success: false, error: error.response?.data?.message }
    }
  }

  const register = async (userData, userType = 'user') => {
    try {
      const endpoint = userType === 'builder' ? '/auth/builder/signup' : '/auth/user/signup'
      const { data } = await api.post(endpoint, userData)
      
      localStorage.setItem('token', data.token)
      setToken(data.token)
      setUser(data.data.user)
      setRole(data.data.role)
      
      toast.success('Account created successfully!')
      
      if (userType === 'builder') {
        navigate('/builder/dashboard')
      } else {
        navigate('/dashboard')
      }
      
      return { success: true }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed')
      return { success: false, error: error.response?.data?.message }
    }
  }

  const logout = async () => {
    try {
      await api.get('/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.removeItem('token')
      setToken(null)
      setUser(null)
      setRole(null)
      navigate('/')
      toast.success('Logged out successfully')
    }
  }

  const value = {
    user,
    role,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isBuilder: role === 'builder',
    isAdmin: role === 'admin',
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}