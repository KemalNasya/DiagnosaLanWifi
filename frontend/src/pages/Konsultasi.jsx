import React, { useState, useEffect } from 'react';
import { api } from '../context/AuthContext';

const Konsultasi = () => {
  const [gejala, setGejala] = useState([]);
  const [selectedGejala, setSelectedGejala] = useState([]);
  const [loadingGejala, setLoadingGejala] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGejala = async () => {
      try {
        const res = await api.get('/api/konsultasi/gejala');
        if (res.data.success) {
          setGejala(res.data.data);
        }
      } catch (err) {
        console.error("Failed to load symptoms:", err);
        setError("Gagal memuat daftar gejala. Coba muat ulang halaman.");
      } finally {
        setLoadingGejala(false);
      }
    };
    fetchGejala();
  }, []);

  const handleCheckboxChange = (kodeGejala) => {
    if (selectedGejala.includes(kodeGejala)) {
      setSelectedGejala(selectedGejala.filter(code => code !== kodeGejala));
    } else {
      setSelectedGejala([...selectedGejala, kodeGejala]);
    }
  };

  const handleSelectAll = (select) => {
    if (select) {
      setSelectedGejala(gejala.map(g => g.kode_gejala));
    } else {
      setSelectedGejala([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedGejala.length === 0) {
      setError('Silakan pilih minimal satu gejala terlebih dahulu.');
      return;
    }

    setError('');
    setIsDiagnosing(true);
    setResult(null);

    try {
      const res = await api.post('/api/konsultasi/diagnosa', {
        gejala_dipilih: selectedGejala
      });

      if (res.data.success) {
        setResult(res.data);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Gagal memproses diagnosa.';
      setError(msg);
    } finally {
      setIsDiagnosing(false);
    }
  };

  const handleReset = () => {
    setSelectedGejala([]);
    setResult(null);
    setError('');
  };

  // Filter symptoms based on search input
  const filteredGejala = gejala.filter(g =>
    g.nama_gejala.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.kode_gejala.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-navy tracking-tight">
          Konsultasi & Diagnosa Jaringan
        </h1>
        <p className="mt-3 text-gray-text text-sm md:text-base">
          Pilih gejala-gejala yang terjadi pada jaringan LAN atau Wi-Fi Anda untuk mengetahui diagnosa kerusakan serta solusi perbaikannya.
        </p>
      </div>

      {error && (
        <div className="max-w-4xl mx-auto mb-6 p-4 rounded-2xl bg-rose-50 text-rose-800 border border-rose-100 text-sm font-medium">
          {error}
        </div>
      )}

      {/* RESULT DISPLAY */}
      {result ? (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          {/* Main Diagnosis Card */}
          <div className="glass-panel rounded-3xl p-6 md:p-8 border-gray-light relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-light pb-6 mb-6">
                <div>
                  <span className="text-[10px] bg-teal-light text-secondary px-3 py-1 rounded-full border border-primary/20 font-bold uppercase tracking-wider">
                    Hasil Diagnosa Utama
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-navy mt-2">
                    {result.diagnosa_utama ? result.diagnosa_utama.nama_penyakit : 'Kerusakan Tidak Teridentifikasi'}
                  </h2>
                  <p className="text-xs text-gray-text mt-1">
                    Kode Kerusakan: {result.diagnosa_utama ? result.diagnosa_utama.kode_penyakit : 'N/A'}
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <div className="inline-block px-5 py-3 bg-teal-light border border-primary/30 rounded-2xl">
                    <span className="block text-[10px] text-secondary font-bold uppercase tracking-wider">Persentase Kecocokan</span>
                    <span className="text-3xl font-extrabold text-primary leading-none">
                      {result.diagnosa_utama ? result.diagnosa_utama.persentase : 0}%
                    </span>
                  </div>
                </div>
              </div>

              {result.diagnosa_utama ? (
                <div className="space-y-6">
                  {/* Deskripsi */}
                  <div>
                    <h3 className="text-sm font-bold text-navy uppercase tracking-wider mb-2">Deskripsi Kerusakan</h3>
                    <p className="text-gray-text text-sm md:text-base leading-relaxed bg-teal-light/10 p-4 rounded-2xl border border-gray-light">
                      {result.diagnosa_utama.deskripsi}
                    </p>
                  </div>

                  {/* Solusi */}
                  <div>
                    <h3 className="text-sm font-bold text-emerald-700 uppercase tracking-wider mb-2 flex items-center">
                      <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Solusi Perbaikan
                    </h3>
                    <p className="text-emerald-800 text-sm md:text-base leading-relaxed bg-emerald-50 p-4 rounded-2xl border border-emerald-100 whitespace-pre-line">
                      {result.diagnosa_utama.solusi}
                    </p>
                  </div>

                  {/* Gejala Yang Cocok */}
                  <div>
                    <h3 className="text-sm font-bold text-navy uppercase tracking-wider mb-3">Gejala yang Cocok ({result.diagnosa_utama.total_gejala_cocok} dari {result.diagnosa_utama.total_gejala_penyakit})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {result.diagnosa_utama.gejala_cocok.map((g, index) => (
                        <div key={index} className="flex items-center space-x-2 bg-teal-light/10 p-3 rounded-xl border border-gray-light text-xs text-navy">
                          <span className="w-2 h-2 rounded-full bg-primary"></span>
                          <span className="font-semibold text-secondary">[{g.kode_gejala}]</span>
                          <span>{g.nama_gejala}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 text-amber-800 text-sm">
                  Maaf, gejala yang Anda pilih tidak cocok dengan basis aturan mana pun. Coba periksa kembali atau pilih gejala tambahan yang Anda alami.
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-gray-light flex justify-end">
                <button
                  onClick={handleReset}
                  className="px-6 py-3 rounded-xl bg-teal-light hover:bg-primary border border-primary/20 text-navy hover:text-white text-sm font-bold transition-all duration-200"
                >
                  Diagnosa Ulang
                  <span className="ml-1.5 font-normal">&larr;</span>
                </button>
              </div>
            </div>
          </div>

          {/* Alternative matches */}
          {result.semua_kecocokan && result.semua_kecocokan.length > 1 && (
            <div className="glass-panel rounded-3xl p-6 border-gray-light">
              <h3 className="text-lg font-bold text-navy mb-4">Kemungkinan Kerusakan Lainnya</h3>
              <div className="space-y-3">
                {result.semua_kecocokan.slice(1).map((alt, index) => (
                  <div key={index} className="p-4 rounded-2xl bg-white border border-gray-light flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs md:text-sm">
                    <div>
                      <h4 className="font-bold text-navy">{alt.nama_penyakit}</h4>
                      <p className="text-gray-text mt-1 line-clamp-1">{alt.deskripsi}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-50 text-accent-dark px-2.5 py-1 rounded-lg border border-accent/20 font-bold">
                        {alt.persentase}% Cocok
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* SYMPTOM CHECKLIST FORM */
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="glass-panel rounded-3xl p-6 border-gray-light">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 border-b border-gray-light pb-6">
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleSelectAll(true)}
                    className="text-xs font-semibold text-primary hover:text-white bg-teal-light hover:bg-primary border border-primary/20 px-3 py-1.5 rounded-xl transition-all"
                  >
                    Pilih Semua
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectAll(false)}
                    className="text-xs font-semibold text-gray-text hover:text-navy bg-white hover:bg-teal-light border border-gray-light px-3 py-1.5 rounded-xl transition-all"
                  >
                    Hapus Pilihan
                  </button>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="Cari Gejala..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-64 px-4 py-2 bg-white border border-gray-light focus:border-primary rounded-xl text-xs text-navy placeholder-gray-text/50 focus:outline-none transition-colors"
                  />
                  <span className="absolute right-3 top-2.5 text-gray-text/50">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </span>
                </div>
              </div>

              {loadingGejala ? (
                <div className="py-16 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin"></div>
                </div>
              ) : filteredGejala.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-gray-light rounded-2xl bg-teal-light/10">
                  <p className="text-navy font-semibold">Gejala tidak ditemukan</p>
                  <p className="text-gray-text text-xs mt-1">Coba sesuaikan kata kunci pencarian Anda.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredGejala.map((g) => {
                    const isChecked = selectedGejala.includes(g.kode_gejala);
                    return (
                      <div
                        key={g.id}
                        onClick={() => handleCheckboxChange(g.kode_gejala)}
                        className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start space-x-3 select-none ${
                          isChecked 
                            ? 'bg-teal-light/50 border-primary/40 shadow-sm' 
                            : 'bg-white border-gray-light hover:border-primary/20 shadow-sm'
                        }`}
                      >
                        <div className="flex items-center h-5 mt-0.5">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}} // Controlled via card onClick
                            className="h-4.5 w-4.5 rounded border-gray-light text-primary focus:ring-primary bg-white"
                          />
                        </div>
                        <div>
                          <span className="inline-block text-[10px] font-bold text-primary bg-teal-light px-1.5 py-0.5 rounded-md border border-primary/20 mb-1.5">
                            {g.kode_gejala}
                          </span>
                          <p className="text-sm font-bold text-navy">{g.nama_gejala}</p>
                          {g.deskripsi && (
                            <p className="text-xs text-gray-text mt-1 line-clamp-2">{g.deskripsi}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sticky Submission Bar */}
            <div className="glass-panel rounded-3xl p-5 border-gray-light flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-4 shadow-xl z-20">
              <div className="text-center sm:text-left">
                <p className="text-sm font-bold text-navy">
                  {selectedGejala.length} Gejala Dipilih
                </p>
                <p className="text-xs text-gray-text mt-0.5">
                  Pastikan gejala yang Anda centang sesuai fakta perangkat Anda.
                </p>
              </div>
              <button
                type="submit"
                disabled={isDiagnosing || selectedGejala.length === 0}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-primary hover:bg-secondary disabled:bg-gray-light disabled:text-gray-text/50 text-white font-bold text-sm transition-all shadow-lg shadow-primary/20 disabled:shadow-none disabled:opacity-40"
              >
                {isDiagnosing ? 'Menganalisis Jaringan...' : 'Proses Diagnosa'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Konsultasi;
