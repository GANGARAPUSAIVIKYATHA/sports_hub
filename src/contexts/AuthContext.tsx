import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'coach' | 'player';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => boolean;
  signup: (name: string, email: string, phone: string, password: string, role: UserRole, sport?: string, coachId?: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

// Demo users for prototype
const DEMO_USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@sport.com', role: 'admin' },
  { id: '2', name: 'Coach Mike', email: 'coach@sport.com', role: 'coach' },
  { id: '3', name: 'Player John', email: 'player@sport.com', role: 'player' },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, _password: string, role: UserRole): boolean => {
    // For prototype: accept any credentials
    const demoUser = DEMO_USERS.find(u => u.role === role);
    if (demoUser) {
      setUser({ ...demoUser, email });
      return true;
    }
    setUser({ id: Date.now().toString(), name: email.split('@')[0], email, role });
    return true;
  };

  const signup = (name: string, email: string, _phone: string, _password: string, role: UserRole): boolean => {
    setUser({ id: Date.now().toString(), name, email, role });
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
