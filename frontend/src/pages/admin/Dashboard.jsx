import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../context/AuthContext';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    total_gejala: 0,
    total_penyakit: 0,
    total_rule: 0,
    total_konsultasi: 0,
    recent_konsultasi: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/api/admin/dashboard');
        if (res.data.success) {
          setStats(res.data.data);
        }
      } catch (err) {
        console.error("Failed to load admin dashboard stats:", err);
        setError("Gagal memuat statistik admin dashboard.");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Welcome header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-navy tracking-tight">Admin Dashboard</h1>
        <p className="text-gray-text text-sm mt-1">
          Selamat datang di halaman panel admin NetDiagnose. Kelola basis aturan dan pantau aktivitas pengguna.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 text-rose-800 border border-rose-100 text-sm font-medium">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-24 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin"></div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* STATS COUNT GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Gejala */}
            <div className="glass-panel rounded-3xl p-6 border-gray-light relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-text uppercase tracking-wider">Total Gejala</p>
                  <h3 className="text-3xl font-extrabold text-navy mt-1">{stats.total_gejala}</h3>
                </div>
                <div className="p-3 rounded-2xl bg-teal-light text-primary border border-primary/20">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <Link to="/admin/gejala" className="text-xs font-bold text-primary hover:text-secondary transition-colors">
                  Kelola Gejala &rarr;
                </Link>
              </div>
            </div>

            {/* Total Penyakit */}
            <div className="glass-panel rounded-3xl p-6 border-gray-light relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-2xl"></div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-text uppercase tracking-wider">Jenis Kerusakan</p>
                  <h3 className="text-3xl font-extrabold text-navy mt-1">{stats.total_penyakit}</h3>
                </div>
                <div className="p-3 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <Link to="/admin/penyakit" className="text-xs font-bold text-sky-600 hover:text-sky-800 transition-colors">
                  Kelola Kerusakan &rarr;
                </Link>
              </div>
            </div>

            {/* Total Rules */}
            <div className="glass-panel rounded-3xl p-6 border-gray-light relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl"></div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-text uppercase tracking-wider">Basis Pengetahuan</p>
                  <h3 className="text-3xl font-extrabold text-navy mt-1">{stats.total_rule}</h3>
                </div>
                <div className="p-3 rounded-2xl bg-purple-50 text-purple-600 border border-purple-100">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <Link to="/admin/rule" className="text-xs font-bold text-purple-600 hover:text-purple-800 transition-colors">
                  Kelola Basis Aturan &rarr;
                </Link>
              </div>
            </div>

            {/* Total Konsultasi */}
            <div className="glass-panel rounded-3xl p-6 border-gray-light relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl"></div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-text uppercase tracking-wider">Total Konsultasi</p>
                  <h3 className="text-3xl font-extrabold text-navy mt-1">{stats.total_konsultasi}</h3>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="mt-4">
                <span className="text-xs font-semibold text-gray-text">Seluruh Aktivitas Pengguna</span>
              </div>
            </div>
          </div>

          {/* RECENT CONSULTATIONS TABLE */}
          <div className="glass-panel rounded-3xl p-6 border-gray-light">
            <h3 className="text-lg font-bold text-navy mb-6">Aktivitas Diagnosa Terbaru</h3>
            {stats.recent_konsultasi.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-gray-light rounded-2xl bg-teal-light/10">
                <p className="text-navy font-semibold">Belum ada aktivitas diagnosa</p>
                <p className="text-gray-text text-xs mt-1">Riwayat diagnosa dari pengguna akan muncul di sini.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-light">
                  <thead>
                    <tr>
                      <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-text uppercase tracking-wider">ID Konsultasi</th>
                      <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-text uppercase tracking-wider">Waktu Diagnosa</th>
                      <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-text uppercase tracking-wider">Jumlah Gejala</th>
                      <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-text uppercase tracking-wider">Hasil Diagnosa Utama</th>
                      <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-text uppercase tracking-wider">Tingkat Kecocokan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-light/60 bg-white">
                    {stats.recent_konsultasi.map((item) => {
                      const hasResult = item.hasil_diagnosa && item.hasil_diagnosa.length > 0;
                      const topResult = hasResult ? item.hasil_diagnosa[0] : null;

                      return (
                        <tr key={item.id} className="hover:bg-teal-light/20 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-block text-xs font-bold text-primary bg-teal-light px-2.5 py-1 rounded-lg border border-primary/20">
                              #{String(item.id).padStart(3, '0')}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-text">
                            {formatDate(item.created_at)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-xs font-semibold text-navy bg-teal-light/30 px-2 py-0.5 rounded-md">
                              {item.gejala_dipilih.length} Gejala
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm font-bold text-navy">
                              {topResult ? topResult.nama_penyakit : 'Tidak Teridentifikasi'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {topResult ? (
                              <span className="text-xs font-bold px-2 py-0.5 bg-amber-50 text-accent-dark rounded-md border border-accent/25">
                                {topResult.persentase}%
                              </span>
                            ) : (
                              <span className="text-xs font-bold px-2 py-0.5 bg-rose-50 text-rose-800 rounded-md border border-rose-100">
                                0%
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
