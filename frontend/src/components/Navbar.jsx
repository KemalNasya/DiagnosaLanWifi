import React from 'react';
import { Rss } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/konsultasi');
  };

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) => `
    px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200
    ${isActive(path)
      ? 'bg-primary text-white'
      : 'text-navy hover:text-secondary hover:bg-teal-light border border-transparent'}
  `;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E0E8EA] px-4 py-3 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Logo and Brand */}
        <div className="flex items-center justify-between">
          <Link to={isAdmin ? "/admin/dashboard" : "/konsultasi"} className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-teal-light flex items-center justify-center border border-primary/20">
              <Rss
                className="w-5 h-5 text-primary"
                strokeWidth={2}
              />
            </div>
            <span className="text-lg font-bold tracking-tight text-navy">
              NetDiagnose <span className="bg-accent text-white text-xs font-semibold px-2 py-0.5 rounded-full ml-1">FC</span>
            </span>
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center flex-wrap gap-2">
          {isAdmin ? (
            <>
              <Link to="/admin/dashboard" className={linkClass("/admin/dashboard")}>Dashboard</Link>
              <Link to="/admin/gejala" className={linkClass("/admin/gejala")}>Data Gejala</Link>
              <Link to="/admin/penyakit" className={linkClass("/admin/penyakit")}>Data Kerusakan</Link>
              <Link to="/admin/rule" className={linkClass("/admin/rule")}>Basis Pengetahuan</Link>
            </>
          ) : (
            <>
              <Link to="/konsultasi" className={linkClass("/konsultasi")}>Mulai Diagnosa</Link>
              <Link to="/riwayat" className={linkClass("/riwayat")}>Riwayat</Link>
            </>
          )}
        </div>

        {/* Right section: admin profile+logout OR login admin button */}
        <div className="flex items-center justify-between gap-4 border-t border-[#E0E8EA] md:border-t-0 pt-2 md:pt-0">
          {user && isAdmin ? (
            // Admin is logged in – show profile & logout
            <>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-200">
                  <span className="text-sm font-semibold text-emerald-800">{user.name.charAt(0).toUpperCase()}</span>
                </div>
                <div className="text-left">
                  <p className="text-xs font-medium text-navy leading-none">{user.name}</p>
                  <span className="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded-full mt-0.5 bg-emerald-100 text-emerald-800 border border-emerald-200">
                    ADMIN PAKAR
                  </span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-400 hover:text-white hover:bg-rose-500 border border-rose-500/20 hover:border-rose-500 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Logout</span>
              </button>
            </>
          ) : (
            // Public user – show Login Admin button
            <Link
              to="/login"
              className="flex items-center space-x-1.5 px-4 py-1.5 rounded-xl text-xs font-bold text-primary hover:text-white hover:bg-primary border border-primary/40 hover:border-primary transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Login Admin</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
