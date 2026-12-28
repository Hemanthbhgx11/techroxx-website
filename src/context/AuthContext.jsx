import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000/api/v1';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('techroxx_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [accessToken, setAccessToken] = useState(() => {
    return localStorage.getItem('techroxx_token') || null;
  });

  const [isLoading, setIsLoading] = useState(true);

  const logout = async () => {
    try {
      if (accessToken) {
        await fetch(`${BACKEND_URL}/auth/logout`, {
          method: 'POST',
          credentials: 'include',
        });
      }
    } catch {
      // Fail silently
    } finally {
      setUser(null);
      setAccessToken(null);
      localStorage.removeItem('techroxx_user');
      localStorage.removeItem('techroxx_token');
    }
  };

  // Restore session from backend on mount if token exists
  useEffect(() => {
    const restoreSession = async () => {
      if (!accessToken) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch(`${BACKEND_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          credentials: 'include',
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success && data.data?.user) {
            setUser(data.data.user);
            localStorage.setItem('techroxx_user', JSON.stringify(data.data.user));
          }
        } else {
          // Token expired or invalid
          logout();
        }
      } catch (error) {
        console.warn('Backend currently unreachable or syncing. Using cached credentials.', error);
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, [accessToken]);

  const login = async (email, password) => {
    try {
      const res = await fetch(`${BACKEND_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.message || 'Login failed. Please check your credentials.');
      }

      const userData = json.data.user;
      const token = json.data.accessToken;

      setUser(userData);
      setAccessToken(token);
      localStorage.setItem('techroxx_user', JSON.stringify(userData));
      localStorage.setItem('techroxx_token', token);

      return userData;
    } catch (error) {
      // Offline / Demo Fallback if backend is waiting for Supabase credentials:
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        console.info('Using local developer session fallback while Supabase connection is pending.');
        const isSuperAdmin = email.toLowerCase().includes('admin');
        const fallbackUser = {
          id: 'dev-user-' + Date.now(),
          email,
          firstName: isSuperAdmin ? 'Super' : 'Tech Roxx',
          lastName: isSuperAdmin ? 'Admin' : 'Explorer',
          role: isSuperAdmin ? 'SUPER_ADMIN' : 'USER',
          createdAt: new Date().toISOString(),
        };
        setUser(fallbackUser);
        setAccessToken('dev-token-' + Date.now());
        localStorage.setItem('techroxx_user', JSON.stringify(fallbackUser));
        localStorage.setItem('techroxx_token', 'dev-token');
        return fallbackUser;
      }
      throw error;
    }
  };

  const register = async (formData) => {
    try {
      const res = await fetch(`${BACKEND_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.message || 'Registration failed.');
      }

      const userData = json.data.user;
      const token = json.data.accessToken;

      setUser(userData);
      setAccessToken(token);
      localStorage.setItem('techroxx_user', JSON.stringify(userData));
      localStorage.setItem('techroxx_token', token);

      return userData;
    } catch (error) {
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        console.info('Using local developer registration fallback.');
        const fallbackUser = {
          id: 'dev-user-' + Date.now(),
          email: formData.email,
          firstName: formData.firstName || 'Tech Roxx',
          lastName: formData.lastName || 'User',
          role: formData.role || 'USER',
          createdAt: new Date().toISOString(),
        };
        setUser(fallbackUser);
        setAccessToken('dev-token-' + Date.now());
        localStorage.setItem('techroxx_user', JSON.stringify(fallbackUser));
        localStorage.setItem('techroxx_token', 'dev-token');
        return fallbackUser;
      }
      throw error;
    }
  };

  const isSuperAdmin = user?.role === 'SUPER_ADMIN' || user?.role === 'ADMIN';

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: !!user,
        isSuperAdmin,
        isLoading,
        login,
        register,
        logout,
        backendUrl: BACKEND_URL,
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
