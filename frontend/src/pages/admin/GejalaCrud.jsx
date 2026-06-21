import React, { useState, useEffect } from 'react';
import { api } from '../../context/AuthContext';

const GejalaCrud = () => {
  const [gejalas, setGejalas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [currentItemId, setCurrentItemId] = useState(null);
  
  // Form State
  const [kodeGejala, setKodeGejala] = useState('');
  const [namaGejala, setNamaGejala] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchGejalas = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/admin/gejala');
      if (res.data.success) {
        setGejalas(res.data.data);
      }
    } catch (err) {
      console.error(err);
      setError('Gagal mengambil data gejala dari server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGejalas();
  }, []);

  const openAddModal = () => {
    setModalMode('add');
    setCurrentItemId(null);
    // Auto-generate next symptom code suggestion e.g. G16
    const nextNum = gejalas.length > 0 
      ? Math.max(...gejalas.map(g => parseInt(g.kode_gejala.replace('G', '')) || 0)) + 1 
      : 1;
    setKodeGejala(`G${String(nextNum).padStart(2, '0')}`);
    setNamaGejala('');
    setDeskripsi('');
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (gejala) => {
    setModalMode('edit');
    setCurrentItemId(gejala.id);
    setKodeGejala(gejala.kode_gejala);
    setNamaGejala(gejala.nama_gejala);
    setDeskripsi(gejala.deskripsi || '');
    setFormError('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setIsSubmitting(true);

    const payload = {
      kode_gejala: kodeGejala,
      nama_gejala: namaGejala,
      deskripsi: deskripsi,
    };

    try {
      if (modalMode === 'add') {
        const res = await api.post('/api/admin/gejala', payload);
        if (res.data.success) {
          setSuccessMsg('Gejala baru berhasil ditambahkan.');
          closeModal();
          fetchGejalas();
        }
      } else {
        const res = await api.put(`/api/admin/gejala/${currentItemId}`, payload);
        if (res.data.success) {
          setSuccessMsg('Gejala berhasil diupdate.');
          closeModal();
          fetchGejalas();
        }
      }
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      const msg = err.response?.data?.message || 'Terjadi kesalahan saat menyimpan data.';
      setFormError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, code) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus gejala [${code}]? Menghapus gejala ini akan menghapus semua aturan (rules) yang terkait.`)) {
      try {
        const res = await api.delete(`/api/admin/gejala/${id}`);
        if (res.data.success) {
          setSuccessMsg(`Gejala [${code}] berhasil dihapus.`);
          fetchGejalas();
          setTimeout(() => setSuccessMsg(''), 4000);
        }
      } catch (err) {
        console.error(err);
        setError('Gagal menghapus gejala.');
        setTimeout(() => setError(''), 4000);
      }
    }
  };

  const filteredGejalas = gejalas.filter(g => 
    g.nama_gejala.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.kode_gejala.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-navy tracking-tight">Kelola Data Gejala</h1>
          <p className="text-gray-text text-sm mt-1">
            Tambah, ubah, atau hapus fakta gejala kerusakan jaringan lokal dan nirkabel.
          </p>
        </div>
        <div>
          <button
            onClick={openAddModal}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-primary hover:bg-secondary text-white font-bold text-sm transition-all shadow-lg shadow-primary/10 flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>Tambah Gejala</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-100 text-sm font-medium">
          {successMsg}
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 text-rose-800 border border-rose-100 text-sm font-medium">
          {error}
        </div>
      )}

      {/* SEARCH TOOLBAR */}
      <div className="glass-panel rounded-3xl p-4 mb-6 border-gray-light flex items-center justify-between">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Cari berdasarkan kode atau nama gejala..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 bg-white border border-gray-light focus:border-primary rounded-xl text-xs text-navy placeholder-gray-text/50 focus:outline-none transition-colors"
          />
          <span className="absolute right-3 top-2.5 text-gray-text/50">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="glass-panel rounded-3xl border-gray-light overflow-hidden">
        {loading ? (
          <div className="py-20 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin"></div>
          </div>
        ) : filteredGejalas.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-gray-light rounded-3xl m-4 bg-teal-light/10">
            <p className="text-navy font-semibold">Belum ada data gejala</p>
            <p className="text-gray-text text-xs mt-1">Silakan tambahkan data baru melalui tombol di atas.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-light">
              <thead>
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-text uppercase tracking-wider w-24">Kode</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-text uppercase tracking-wider w-1/3">Nama Gejala</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-text uppercase tracking-wider">Deskripsi</th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-text uppercase tracking-wider w-36">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-light/60 bg-white">
                {filteredGejalas.map((g) => (
                  <tr key={g.id} className="hover:bg-teal-light/20 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-block text-xs font-bold text-primary bg-teal-light px-2 py-0.5 rounded-md border border-primary/20">
                        {g.kode_gejala}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-navy">
                      {g.nama_gejala}
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-text">
                      {g.deskripsi || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-medium space-x-2">
                      <button
                        onClick={() => openEditModal(g)}
                        className="px-3 py-1.5 rounded-lg border border-gray-light bg-white hover:bg-teal-light text-navy font-semibold transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(g.id, g.kode_gejala)}
                        className="px-3 py-1.5 rounded-lg border border-rose-100 bg-rose-50 hover:bg-rose-100 text-rose-800 transition-colors"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* CRUD MODAL OVERLAY */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-lg glass-panel rounded-3xl p-6 border-gray-light shadow-2xl relative animate-scale-up">
            <h3 className="text-xl font-bold text-navy mb-6">
              {modalMode === 'add' ? 'Tambah Gejala Baru' : `Edit Gejala: [${kodeGejala}]`}
            </h3>

            {formError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 text-rose-800 border border-rose-100 text-xs font-semibold">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-text uppercase tracking-wider mb-1">Kode Gejala</label>
                <input
                  type="text"
                  required
                  value={kodeGejala}
                  onChange={(e) => setKodeGejala(e.target.value.toUpperCase())}
                  disabled={modalMode === 'edit'} // Lock code during edit
                  className="w-full px-4 py-2.5 bg-white border border-gray-light rounded-xl text-navy placeholder-gray-text/40 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary disabled:bg-gray-100 disabled:text-gray-text/50 text-sm transition-all"
                  placeholder="Contoh: G16"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-text uppercase tracking-wider mb-1">Nama Gejala</label>
                <input
                  type="text"
                  required
                  value={namaGejala}
                  onChange={(e) => setNamaGejala(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-gray-light rounded-xl text-navy placeholder-gray-text/40 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm transition-all"
                  placeholder="Contoh: Lampu indikator Wi-Fi berkedip merah"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-text uppercase tracking-wider mb-1">Deskripsi Gejala</label>
                <textarea
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2.5 bg-white border border-gray-light rounded-xl text-navy placeholder-gray-text/40 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm resize-none transition-all"
                  placeholder="Keterangan atau deskripsi tambahan gejala (opsional)..."
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-gray-light">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-xl border border-gray-light bg-white hover:bg-teal-light text-navy text-xs font-bold transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-primary hover:bg-secondary text-white text-xs font-bold transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Menyimpan...' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GejalaCrud;
