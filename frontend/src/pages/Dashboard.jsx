import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Welcome Banner */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 mb-8 border-gray-light relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="text-primary font-bold text-xs tracking-wider uppercase">Sistem Pakar Jaringan</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-navy mt-1 mb-3">
            Selamat Datang di NetDiagnose 👋
          </h1>
          <p className="text-gray-text leading-relaxed text-sm md:text-base">
            Sistem pakar berbasis <strong className="text-navy">Forward Chaining</strong> untuk mendiagnosa kerusakan koneksi internet LAN atau Wi-Fi Anda dengan cepat, akurat, dan tanpa perlu login.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/konsultasi"
              className="px-5 py-3 rounded-xl bg-primary hover:bg-secondary text-white font-bold text-sm transition-all duration-200 shadow-lg shadow-primary/20"
            >
              Mulai Diagnosa Sekarang
            </Link>
            <Link
              to="/riwayat"
              className="px-5 py-3 rounded-xl border border-primary text-primary hover:bg-teal-light font-bold text-sm transition-all duration-200"
            >
              Lihat Riwayat Diagnosa
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Method explanation card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel rounded-3xl p-6 border-gray-light">
            <h3 className="text-lg font-bold text-navy mb-4 flex items-center">
              <span className="p-1.5 rounded-lg bg-teal-light text-primary mr-2 border border-primary/20">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              Metode Forward Chaining
            </h3>
            <p className="text-gray-text text-xs md:text-sm leading-relaxed mb-4">
              Forward chaining adalah metode pencarian yang dimulai dari sekumpulan fakta-fakta (gejala yang Anda pilih) dan bergerak maju mencocokkan aturan-aturan dalam basis pengetahuan untuk menghasilkan suatu kesimpulan (diagnosa kerusakan).
            </p>
            <ul className="space-y-3 text-gray-text text-xs md:text-sm">
              <li className="flex items-start">
                <span className="text-primary font-bold mr-2">1.</span>
                <span>Pilih gejala yang terdeteksi di perangkat Anda.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary font-bold mr-2">2.</span>
                <span>Sistem menganalisis dengan basis pengetahuan pakar.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary font-bold mr-2">3.</span>
                <span>Dapatkan diagnosa kerusakan beserta solusi detailnya.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Feature highlights */}
        <div className="lg:col-span-2">
          <div className="glass-panel rounded-3xl p-6 border-gray-light h-full flex flex-col">
            <h3 className="text-lg font-bold text-navy mb-6 flex items-center justify-between">
              <span>Fitur Unggulan</span>
              <span className="text-xs font-semibold text-gray-text/70">NetDiagnose v1.0</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {/* Feature 1 */}
              <div className="p-4 rounded-2xl bg-white border border-gray-light hover:border-primary/30 transition-all duration-200 shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-teal-light border border-primary/20 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h4 className="font-bold text-navy text-sm mb-1">Tanpa Login</h4>
                <p className="text-xs text-gray-text leading-relaxed">Langsung gunakan sistem tanpa perlu membuat akun. Diagnosa instan kapan saja.</p>
              </div>

              {/* Feature 2 */}
              <div className="p-4 rounded-2xl bg-white border border-gray-light hover:border-primary/30 transition-all duration-200 shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                </div>
                <h4 className="font-bold text-navy text-sm mb-1">LAN & Wi-Fi</h4>
                <p className="text-xs text-gray-text leading-relaxed">Mendeteksi berbagai jenis kerusakan pada jaringan kabel LAN maupun nirkabel Wi-Fi.</p>
              </div>

              {/* Feature 3 */}
              <div className="p-4 rounded-2xl bg-white border border-gray-light hover:border-primary/30 transition-all duration-200 shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="font-bold text-navy text-sm mb-1">Diagnosa Cepat</h4>
                <p className="text-xs text-gray-text leading-relaxed">Hasil diagnosa instan dengan persentase kecocokan dan rekomendasi solusi detail.</p>
              </div>

              {/* Feature 4 */}
              <div className="p-4 rounded-2xl bg-white border border-gray-light hover:border-primary/30 transition-all duration-200 shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h4 className="font-bold text-navy text-sm mb-1">Basis Pengetahuan</h4>
                <p className="text-xs text-gray-text leading-relaxed">Dikelola oleh Admin Pakar dengan aturan yang terus diperbarui untuk akurasi terbaik.</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-light">
              <Link
                to="/konsultasi"
                className="w-full flex items-center justify-center py-3 rounded-xl bg-primary hover:bg-secondary text-white font-bold text-sm transition-all duration-200 shadow-md shadow-primary/20"
              >
                Mulai Konsultasi Jaringan
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
