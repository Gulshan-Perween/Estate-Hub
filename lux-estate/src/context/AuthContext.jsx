import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (err) {
        console.error('Failed to parse user data:', err);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      console.log('Attempting login with:', { email });
      
      const response = await authAPI.login({ email, password });
      console.log('Login response:', response.data);
      
      // Check if your login endpoint returns a token
      const { token, user } = response.data;
      
      if (!token || !user) {
        throw new Error('Invalid response from server: Missing token or user');
      }
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setUser(user);
      
      return { success: true };
    } catch (err) {
      console.error('Login error details:', err.response?.data || err.message);
      const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || 'Login failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const register = async (userData) => {
    try {
      setError(null);
      console.log('Attempting registration with:', { 
        name: userData.name, 
        email: userData.email, 
        phone: userData.phone 
      });
      
      const response = await authAPI.register(userData);
      console.log('Registration response:', response.data);
      
      // Handle your backend's response structure
      // Your backend returns: { success: true, message: 'User registered successfully', user: {...} }
      if (response.data.success && response.data.user) {
        // Since your backend doesn't return a token immediately,
        // we need to either:
        // 1. Auto-login after registration (make another API call)
        // 2. Store user data and redirect to login
        // 3. Have backend return a token on registration
        
        // Option 1: Auto-login after registration
        console.log('Registration successful, auto-logging in...');
        const loginResult = await login(userData.email, userData.password);
        
        if (loginResult.success) {
          return { success: true };
        } else {
          // If auto-login fails, store user data and ask to login manually
          localStorage.setItem('user', JSON.stringify(response.data.user));
          setUser(response.data.user);
          return { success: true, requiresLogin: true };
        }
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      console.error('Registration error details:', err.response?.data || err.message);
      const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || 'Registration failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};