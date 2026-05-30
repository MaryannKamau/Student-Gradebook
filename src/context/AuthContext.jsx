import React, { createContext, useState, useEffect } from 'react';

// Create the global context hook engine
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Read any existing token from the browser storage on load
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  const login = (jwtToken) => setToken(jwtToken);
  const logout = () => setToken(null);

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
