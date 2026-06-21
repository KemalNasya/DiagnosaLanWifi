import React, { useState, useEffect } from 'react';
import { api } from '../../context/AuthContext';

const RuleCrud = () => {
  const [penyakits, setPenyakits] = useState([]);
  const [gejalas, setGejalas] = useState([]);
  const [rules, setRules] = useState([]);

  const [selectedPenyakitCode, setSelectedPenyakitCode] = useState('');
  const [selectedGejalaCodes, setSelectedGejalaCodes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [penyakitRes, gejalaRes, ruleRes] = await Promise.all([
        api.get('/api/admin/penyakit'),
        api.get('/api/admin/gejala'),
        api.get('/api/admin/rule'),
      ]);

      if (penyakitRes.data.success) setPenyakits(penyakitRes.data.data);
      if (gejalaRes.data.success) setGejalas(gejalaRes.data.data);
      if (ruleRes.data.success) setRules(ruleRes.data.data);

      // Default select the first disease if available
      if (penyakitRes.data.data.length > 0) {
        const firstCode = penyakitRes.data.data[0].kode_penyakit;
        setSelectedPenyakitCode(firstCode);
        updateSelectedSymptoms(firstCode, ruleRes.data.data);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Gagal memuat data dari server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateSelectedSymptoms = (penyakitCode, allRules) => {
    const matchedGejala = allRules
      .filter(r => r.kode_penyakit === penyakitCode)
      .map(r => r.kode_gejala);
    setSelectedGejalaCodes(matchedGejala);
  };

  const handlePenyakitChange = (e) => {
    const code = e.target.value;
    setSelectedPenyakitCode(code);
    updateSelectedSymptoms(code, rules);
    setSuccessMsg('');
    setErrorMsg('');
  };

  const handleSymptomCheckboxChange = (gejalaCode) => {
    if (selectedGejalaCodes.includes(gejalaCode)) {
      setSelectedGejalaCodes(selectedGejalaCodes.filter(c => c !== gejalaCode));
    } else {
      setSelectedGejalaCodes([...selectedGejalaCodes, gejalaCode]);
    }
  };

  const handleSaveRules = async () => {
    if (!selectedPenyakitCode) {
      setErrorMsg('Pilih kerusakan terlebih dahulu.');
      return;
    }

    setIsSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await api.post('/api/admin/rule/sync', {
        kode_penyakit: selectedPenyakitCode,
        gejala_codes: selectedGejalaCodes
      });

      if (res.data.success) {
        setSuccessMsg('Aturan basis pengetahuan berhasil diperbarui.');

        // Refresh local rules state
        const updatedRulesRes = await api.get('/api/admin/rule');
        if (updatedRulesRes.data.success) {
          setRules(updatedRulesRes.data.data);
        }

        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Gagal memperbarui aturan basis pengetahuan.');
    } finally {
      setIsSaving(false);
    }
  };

  const getSymptomCountForPenyakit = (code) => {
    return rules.filter(r => r.kode_penyakit === code).length;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-navy tracking-tight">Basis Pengetahuan (Rules)</h1>
        <p className="text-gray-text text-sm mt-1">
          Hubungkan gejala-gejala spesifik ke jenis kerusakan jaringan untuk membentuk basis aturan mesin inferensi.
        </p>
      </div>

      {successMsg && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-100 text-sm font-medium">
          {successMsg}
        </div>
      )}

      {errorMsg && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 text-rose-800 border border-rose-100 text-sm font-medium">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="py-24 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin"></div>
        </div>
      ) : penyakits.length === 0 || gejalas.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center border-gray-light bg-teal-light/10">
          <h3 className="text-lg font-bold text-navy mb-2">Data Gejala atau Kerusakan Kosong</h3>
          <p className="text-gray-text text-xs mb-6">
            Anda harus menambahkan data gejala dan data kerusakan terlebih dahulu di menu CRUD sebelum dapat menyusun basis aturan.
          </p>
          <div className="flex justify-center space-x-3">
            <Link to="/admin/gejala" className="px-4 py-2.5 rounded-xl bg-white border border-gray-light text-xs font-bold text-navy hover:bg-teal-light transition-all">
              Kelola Gejala
            </Link>
            <Link to="/admin/penyakit" className="px-4 py-2.5 rounded-xl bg-primary hover:bg-secondary text-white text-xs font-bold transition-all">
              Kelola Kerusakan
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* DISEASE LIST SELECTOR PANEL */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-panel rounded-3xl p-6 border-gray-light">
              <h3 className="text-lg font-bold text-navy mb-4">Pilih Jenis Kerusakan</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-text uppercase tracking-wider mb-2">Kerusakan Aktif</label>
                  <select
                    value={selectedPenyakitCode}
                    onChange={handlePenyakitChange}
                    className="w-full px-4 py-3 bg-white border border-gray-light focus:border-primary rounded-xl text-sm text-navy focus:outline-none transition-colors"
                  >
                    {penyakits.map((p) => (
                      <option key={p.id} value={p.kode_penyakit} className="bg-white text-navy">
                        [{p.kode_penyakit}] {p.nama_penyakit}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selected Disease Details summary */}
                {selectedPenyakitCode && (
                  <div className="p-4 rounded-2xl bg-teal-light/20 border border-gray-light space-y-3">
                    <div>
                      <span className="text-[10px] font-bold text-gray-text uppercase">Deskripsi Masalah</span>
                      <p className="text-xs text-gray-text leading-relaxed mt-1">
                        {penyakits.find(p => p.kode_penyakit === selectedPenyakitCode)?.deskripsi}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-gray-text uppercase">Jumlah Aturan Saat Ini</span>
                      <span className="block text-sm font-bold text-primary mt-1">
                        {getSymptomCountForPenyakit(selectedPenyakitCode)} Gejala Terkait
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SYMPTOM CHECKBOX MAPPING PANEL */}
          <div className="lg:col-span-2">
            <div className="glass-panel rounded-3xl p-6 border-gray-light flex flex-col h-full">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 border-b border-gray-light pb-6">
                <div>
                  <h3 className="text-lg font-bold text-navy">Hubungkan Gejala Gejala</h3>
                  <p className="text-gray-text text-xs mt-0.5">
                    Centang gejala yang memicu kerusakan <span className="font-bold text-navy">[{selectedPenyakitCode}]</span>.
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold text-gray-text">{selectedGejalaCodes.length} dipilih</span>
                </div>
              </div>

              {/* Checklist Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto pr-2 flex-1">
                {gejalas.map((g) => {
                  const isChecked = selectedGejalaCodes.includes(g.kode_gejala);
                  return (
                    <div
                      key={g.id}
                      onClick={() => handleSymptomCheckboxChange(g.kode_gejala)}
                      className={`p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start space-x-3 select-none ${isChecked
                          ? 'bg-teal-light border-primary/35 shadow-sm'
                          : 'bg-white border-gray-light hover:border-primary/20 shadow-sm'
                        }`}
                    >
                      <div className="flex items-center h-5 mt-0.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => { }}
                          className="h-4.5 w-4.5 rounded border-gray-light text-primary focus:ring-primary bg-white"
                        />
                      </div>
                      <div>
                        <span className="inline-block text-[9px] font-bold text-primary bg-teal-light px-1.5 py-0.2 rounded border border-primary/20 mb-1">
                          {g.kode_gejala}
                        </span>
                        <p className="text-xs font-bold text-navy">{g.nama_gejala}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Save Button */}
              <div className="mt-6 pt-5 border-t border-gray-light flex justify-end">
                <button
                  onClick={handleSaveRules}
                  disabled={isSaving}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary hover:bg-secondary text-white font-bold text-sm transition-all shadow-md shadow-primary/20 disabled:bg-gray-light disabled:opacity-40 disabled:text-gray-text/50"
                >
                  {isSaving ? 'Menyimpan Aturan...' : 'Simpan Aturan basis Pengetahuan'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RuleCrud;
