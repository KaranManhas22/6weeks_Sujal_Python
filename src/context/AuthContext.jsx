import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import { AuthContext } from './auth';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(() => {
    const checkLoggedIn = async () => {
      let userInfo = null;
      try {
        userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');
      } catch {
        localStorage.removeItem('userInfo');
      }

      if (userInfo && userInfo.token) {
        try {
          const { data } = await api.get('/auth/profile');
          // Merge token back in
          setUser({ ...data, token: userInfo.token });
        } catch {
          console.error('Session expired or invalid token');
          localStorage.removeItem('userInfo');
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkLoggedIn();
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      showToast('Welcome back!', 'success');
      return true;
    } catch (error) {
      showToast(error.response?.data?.message || 'Login failed', 'error');
      return false;
    }
  };

  const register = async (name, email, password, role) => {
    try {
      const { data } = await api.post('/auth/register', { name, email, password, role });
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      showToast('Registration successful! Welcome!', 'success');
      return true;
    } catch (error) {
      showToast(error.response?.data?.message || 'Registration failed', 'error');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    showToast('Logged out successfully', 'info');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, toast, showToast }}>
      {children}
    </AuthContext.Provider>
  );
};

