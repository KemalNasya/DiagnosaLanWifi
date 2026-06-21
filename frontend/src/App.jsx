import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Konsultasi from './pages/Konsultasi';
import Riwayat from './pages/Riwayat';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import GejalaCrud from './pages/admin/GejalaCrud';
import PenyakitCrud from './pages/admin/PenyakitCrud';
import RuleCrud from './pages/admin/RuleCrud';

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-teal-light">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto py-4">
        {children}
      </main>
      <Footer />
    </div>
  );
};

// Default redirect: admin goes to admin dashboard, everyone else goes to /konsultasi
const DefaultRedirect = () => {
  const { user, token } = useAuth();
  if (token && user && user.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }
  return <Navigate to="/konsultasi" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Authentication Routes */}
          <Route path="/login" element={<Login />} />

          {/* Public User Routes – no login required */}
          <Route path="/dashboard" element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          } />
          <Route path="/konsultasi" element={
            <MainLayout>
              <Konsultasi />
            </MainLayout>
          } />
          <Route path="/riwayat" element={
            <MainLayout>
              <Riwayat />
            </MainLayout>
          } />

          {/* Protected Admin Panel */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute adminOnly={true}>
              <MainLayout>
                <AdminDashboard />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/admin/gejala" element={
            <ProtectedRoute adminOnly={true}>
              <MainLayout>
                <GejalaCrud />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/admin/penyakit" element={
            <ProtectedRoute adminOnly={true}>
              <MainLayout>
                <PenyakitCrud />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/admin/rule" element={
            <ProtectedRoute adminOnly={true}>
              <MainLayout>
                <RuleCrud />
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Fallback Wildcard Route */}
          <Route path="*" element={<DefaultRedirect />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
