import React, { createContext, useContext, useState, useEffect } from 'react';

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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for existing session
    const savedUser = localStorage.getItem('edustream_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate login
    const userData = {
      userId: `user_${Date.now()}`,
      email,
      subscriptionStatus: 'starter',
      paymentCustomerId: `cus_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    
    setUser(userData);
    localStorage.setItem('edustream_user', JSON.stringify(userData));
    return userData;
  };

  const signup = async (email, password) => {
    // Simulate signup
    return login(email, password);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('edustream_user');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};