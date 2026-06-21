import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';

const Riwayat = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Track expanded item ID
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get('/api/konsultasi/riwayat');
        if (res.data.success) {
          setHistory(res.data.data);
        }
      } catch (err) {
        console.error("Failed to load history:", err);
        setError("Gagal memuat riwayat diagnosa. Coba muat ulang.");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const toggleExpand = (id) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-navy tracking-tight">
          Riwayat Diagnosa Publik
        </h1>
        <p className="text-gray-text text-sm mt-1">
          Menampilkan seluruh riwayat diagnosa kerusakan jaringan yang pernah dilakukan melalui sistem ini.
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
      ) : history.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center border-gray-light max-w-2xl mx-auto">
          <svg className="w-16 h-16 text-gray-text/40 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          <h3 className="text-lg font-bold text-navy mb-2">Belum Ada Riwayat</h3>
          <p className="text-gray-text text-sm mb-6">
            Belum ada diagnosa yang pernah dilakukan melalui sistem ini.
          </p>
          <a
            href="/konsultasi"
            className="px-5 py-3 rounded-xl bg-primary hover:bg-secondary text-white font-bold text-sm transition-all duration-200"
          >
            Mulai Diagnosa Pertama
          </a>
        </div>
      ) : (
        <div className="space-y-4 max-w-4xl">
          {history.map((item) => {
            const isExpanded = expandedId === item.id;
            const hasDiagnosis = item.hasil_diagnosa && item.hasil_diagnosa.length > 0;
            const topResult = hasDiagnosis ? item.hasil_diagnosa[0] : null;

            return (
              <div
                key={item.id}
                className={`glass-panel rounded-3xl border transition-all duration-300 overflow-hidden ${isExpanded ? 'border-primary/45 ring-1 ring-primary/20 shadow-md shadow-primary/5' : 'border-gray-light hover:border-primary/20'
                  }`}
              >
                {/* Accordion Trigger Header */}
                <div
                  onClick={() => toggleExpand(item.id)}
                  className="p-5 md:p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-[10px] bg-teal-light text-secondary px-2 py-0.5 rounded-full border border-primary/20 font-semibold">
                        {item.gejala_dipilih.length} Gejala
                      </span>
                      {topResult ? (
                        <span className="text-[10px] bg-amber-50 text-accent-dark px-2 py-0.5 rounded-full border border-accent/25 font-bold">
                          {topResult.persentase}% Kecocokan
                        </span>
                      ) : (
                        <span className="text-[10px] bg-rose-50 text-rose-800 px-2 py-0.5 rounded-full border border-rose-100 font-bold">
                          Tidak Teridentifikasi
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-navy mt-1.5">
                      {topResult ? topResult.nama_penyakit : 'Tidak Cocok Dengan Basis Aturan'}
                    </h3>
                    <p className="text-xs text-gray-text">
                      <span className="font-semibold text-navy/50">#{String(item.id).padStart(3, '0')}</span> · Selesai pada: {formatDate(item.created_at)}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 justify-end self-end md:self-center">
                    <button
                      className={`p-2.5 rounded-xl border border-gray-light bg-teal-light hover:bg-primary/10 text-gray-text hover:text-navy transition-all transform ${isExpanded ? 'rotate-180 text-primary border-primary/25 bg-teal-light/40' : ''
                        }`}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Accordion Content Panel */}
                {isExpanded && (
                  <div className="px-5 md:px-6 pb-6 border-t border-gray-light pt-6 space-y-6 bg-teal-light/5 animate-slide-down">
                    {topResult ? (
                      <div className="space-y-6">
                        {/* Deskripsi */}
                        <div>
                          <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-2">Deskripsi Kerusakan</h4>
                          <p className="text-sm text-gray-text leading-relaxed bg-white p-4 rounded-2xl border border-gray-light shadow-sm">
                            {topResult.deskripsi}
                          </p>
                        </div>

                        {/* Solusi */}
                        <div>
                          <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2 flex items-center">
                            <svg className="w-4.5 h-4.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Solusi Perbaikan
                          </h4>
                          <p className="text-sm text-emerald-805 leading-relaxed bg-emerald-50 p-4 rounded-2xl border border-emerald-100 whitespace-pre-line">
                            {topResult.solusi}
                          </p>
                        </div>

                        {/* Selected Symptom Code Details */}
                        <div>
                          <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-2.5">Gejala Terdeteksi Terkait</h4>
                          <div className="flex flex-wrap gap-2">
                            {item.gejala_dipilih.map((code) => (
                              <span
                                key={code}
                                className="inline-block text-xs bg-white border border-gray-light px-3 py-1 rounded-xl text-navy font-semibold shadow-sm"
                              >
                                {code}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Full diagnosis result details */}
                        {item.hasil_diagnosa && item.hasil_diagnosa.length > 1 && (
                          <div className="pt-4 border-t border-gray-light">
                            <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-2.5">Kemungkinan Kerusakan Lainnya</h4>
                            <div className="space-y-2">
                              {item.hasil_diagnosa.slice(1).map((alt, altIdx) => (
                                <div key={altIdx} className="flex justify-between items-center p-3 rounded-xl bg-white border border-gray-light text-xs shadow-sm">
                                  <span className="text-navy font-medium">{alt.nama_penyakit}</span>
                                  <span className="bg-amber-50 text-accent-dark px-2 py-0.5 rounded-md border border-accent/20 font-semibold">
                                    {alt.persentase}% Cocok
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-sm text-gray-text">
                        Tidak ada kesimpulan kerusakan yang cocok dengan gejala yang Anda masukkan pada saat diagnosa ini.
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Riwayat;
