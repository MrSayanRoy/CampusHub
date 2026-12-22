
import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, authLoading } = useApp();
  const location = useLocation();

  // Wait until the saved JWT has been verified
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Checking your session...</p>
      </div>
    );
  }

  // Redirect only after session verification is complete
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  return children || <Outlet />;
}
