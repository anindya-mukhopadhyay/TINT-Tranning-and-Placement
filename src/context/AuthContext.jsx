import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentRole, setCurrentRole as setStoredRole, getCurrentUser, getDatabase } from '../services/storageService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentRole, setRoleState] = useState(getCurrentRole());
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Demo mode active by default

  useEffect(() => {
    const handleRoleChange = (e) => {
      const newRole = e.detail;
      setRoleState(newRole);
      setCurrentUser(getCurrentUser());
    };

    window.addEventListener('campusos_role_changed', handleRoleChange);
    return () => window.removeEventListener('campusos_role_changed', handleRoleChange);
  }, []);

  const switchRole = (role) => {
    setStoredRole(role);
    setRoleState(role);
    setCurrentUser(getCurrentUser());
    setIsAuthenticated(true);
  };

  const login = (role = 'student') => {
    switchRole(role);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const refreshUser = () => {
    setCurrentUser(getCurrentUser());
  };

  return (
    <AuthContext.Provider value={{ currentRole, currentUser, isAuthenticated, switchRole, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
