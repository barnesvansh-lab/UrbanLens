import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Demo credentials for academic demonstration
const DEMO_CREDENTIALS = [
  { email: 'admin@urbanlens.com', password: 'urbanlens2026', name: 'Admin User' },
  { email: 'vansh@urbanlens.com', password: 'vansh123', name: 'Vansh Barnes' },
  { email: 'demo@urbanlens.com', password: 'demo123', name: 'Demo User' },
];

const AUTH_STORAGE_KEY = 'urbanlens_auth';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ name: string; email: string } | null>(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!user;

  const login = useCallback((email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    const match = DEMO_CREDENTIALS.find(
      (c) => c.email === trimmedEmail && c.password === password
    );

    if (match) {
      const userData = { name: match.name, email: match.email };
      setUser(userData);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
      return { success: true };
    }

    return { success: false, error: 'Invalid email or password. Try demo@urbanlens.com / demo123' };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
