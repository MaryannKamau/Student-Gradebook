import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { token } = useContext(AuthContext);

  // If a valid token exists, render the dashboard page; otherwise, redirect out
  return token ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
