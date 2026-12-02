import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config/env';

const AuthContext = createContext();

export const getDashboardPathForRole = (role) => {
  if (role === 'EDITOR') return '/admin/editor/dashboard';
  if (role === 'REPORTER') return '/admin/reporter/dashboard';
  return '/admin/dashboard';
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('rm_admin_token') || null);
  const [isLoading, setIsLoading] = useState(true);

  const API_URL = API_BASE_URL;

  const clearSession = () => {
    localStorage.removeItem('rm_admin_token');
    setToken(null);
    setUser(null);
  };

  const checkAuth = async () => {
    try {
      const activeToken = localStorage.getItem('rm_admin_token') || token;
      if (!activeToken) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const res = await axios.get(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${activeToken}` },
        withCredentials: true,
      });

      if (res.data?.success && res.data?.user) {
        setUser(res.data.user);
      } else {
        clearSession();
      }
    } catch (err) {
      clearSession();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, [token]);

  const login = async (email, password) => {
    const res = await axios.post(
      `${API_URL}/auth/login`,
      { email, password },
      { withCredentials: true }
    );

    if (res.data?.success) {
      localStorage.setItem('rm_admin_token', res.data.accessToken);
      setUser(res.data.user);
      setToken(res.data.accessToken);
      return res.data;
    }
    throw new Error(res.data?.message || 'Login failed');
  };

  const logout = async () => {
    const activeToken = localStorage.getItem('rm_admin_token');
    clearSession();
    try {
      await axios.post(
        `${API_URL}/auth/logout`,
        {},
        {
          headers: activeToken ? { Authorization: `Bearer ${activeToken}` } : {},
          withCredentials: true,
        }
      );
    } catch (e) {}
  };

  const updateAuthSession = (nextUser, nextToken) => {
    if (nextToken) {
      localStorage.setItem('rm_admin_token', nextToken);
      setToken(nextToken);
    }
    if (nextUser) {
      setUser(nextUser);
    }
  };

  const hasRole = (...roles) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        logout,
        checkAuth,
        updateAuthSession,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
