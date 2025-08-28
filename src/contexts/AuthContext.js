import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  // Mock login function - just sets user role for UI flow
  const login = (role, userData = {}) => {
    setUserRole(role);
    setUser({
      id: Math.random().toString(36),
      name: userData.name || 'John Doe',
      email: userData.email || 'john@example.com',
      role: role,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=150&h=150&fit=crop&crop=face',
      ...userData
    });
  };

  const logout = () => {
    setUser(null);
    setUserRole(null);
  };

  const value = {
    user,
    userRole,
    login,
    logout,
    isAuthenticated: !!user
  };

  return React.createElement(AuthContext.Provider, { value }, children);
};