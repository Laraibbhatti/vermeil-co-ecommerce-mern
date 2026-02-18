import React, { createContext, useState, useEffect } from 'react'
import { authAPI } from '../config/api'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('vc_user')) || null } catch { return null }
  })
  const [token, setToken] = useState(() => localStorage.getItem('token') || null)

  useEffect(() => {
    localStorage.setItem('vc_user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
  }, [token])

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData)
      if (response.token) {
        setToken(response.token)
        setUser(response.user)
      }
      return response
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  }

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password })
      if (response.token) {
        setToken(response.token)
        setUser(response.user)
        localStorage.setItem('token', response.token) // Save token to localStorage
      }
      return response
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('vc_user')
    localStorage.removeItem('token')
    // also wipe any cached reviews
    localStorage.removeItem('vc_reviews')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}
