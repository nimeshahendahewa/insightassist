import React, { useEffect, useState, createContext, useContext } from 'react'

const AuthContext = createContext(undefined)



export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('insightAssistUser')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (e) {
        localStorage.removeItem('insightAssistUser')
      }
    }
  }, [])

  const login = async (username, password) => {
    setError(null)
    
    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })
      
      if (response.ok) {
        const userData = await response.json()
        setUser(userData)
        localStorage.setItem('insightAssistUser', JSON.stringify(userData))
        return true
      } else {
        const errorData = await response.json()
        setError(errorData.message || 'Invalid username or password')
        return false
      }
    } catch (error) {
      setError('Network error. Please try again.')
      return false
    }
  }

  
   const signup = async (password, name, email, department, role) => {
    setError(null)
    
    try {
      const response = await fetch('http://localhost:8080/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          password, 
          name, 
          email, 
          department, 
          role: role || 'User' 
        }),
      })
      
      if (response.ok) {
        const userData = await response.json()
        setUser(userData)
        localStorage.setItem('insightAssistUser', JSON.stringify(userData))
        return true
      } else {
        const errorData = await response.json()
        setError(errorData.message || 'Registration failed')
        return false
      }
    } catch (error) {
      setError('Network error. Please try again.')
      return false
    }
  }
    
    
  const logout = () => {
    setUser(null)
    localStorage.removeItem('insightAssistUser')
     window.location.href = '/login'
  }


  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        error,
        setError,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}