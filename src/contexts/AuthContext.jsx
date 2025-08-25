import React, { useEffect, useState, createContext, useContext } from 'react'

const AuthContext = createContext(undefined)

const DEMO_USERS = [
  {
    username: 'admin',
    password: 'admin123',
    name: 'Admin User',
    email: 'admin@insightassist.com',
    department: 'administration',
    role: 'Admin',
  },
]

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

    const foundUser = DEMO_USERS.find(
      (u) =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password,
    )
    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      localStorage.setItem(
        'insightAssistUser',
        JSON.stringify(userWithoutPassword),
      )
      return true
    } else {
      setError('Invalid username or password')
      return false
    }
  }

  
  const signup = async (password, name, email, department, role) => {
  setError(null);
  
  try {
    const response = await fetch('http://localhost:8080/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        password,
        department,
        role: role || 'User'
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Registration failed');
    }

    const userData = await response.json();
    setUser(userData);
    localStorage.setItem('insightAssistUser', JSON.stringify(userData));
    return true;
  } catch (err) {
    setError(err.message);
    return false;
  }
};

  const logout = () => {
    setUser(null)
    localStorage.removeItem('insightAssistUser')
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