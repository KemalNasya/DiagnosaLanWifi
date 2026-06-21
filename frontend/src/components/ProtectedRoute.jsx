import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// ProtectedRoute – only used for admin routes now.
// Public users (no login) can access /dashboard, /konsultasi, /riwayat directly.
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, token, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-teal-light flex flex-col items-center justify-center space-y-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-ping"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-primary border-r-primary/60 border-b-transparent border-l-transparent animate-spin"></div>
        </div>
        <p className="text-navy font-semibold tracking-wide animate-pulse">Memuat data sesi...</p>
      </div>
    );
  }

  // Admin-only routes: require token + admin role
  if (adminOnly) {
    if (!token || !user) {
      return <Navigate to="/login" replace />;
    }
    if (!isAdmin) {
      return <Navigate to="/konsultasi" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
