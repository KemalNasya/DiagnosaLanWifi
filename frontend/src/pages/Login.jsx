import React, { useState } from 'react';
import { Rss } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const res = await login(email, password);
    setIsSubmitting(false);

    if (res.success) {
      if (res.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/konsultasi');
      }
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-teal-light flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">

      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }}></div>


      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">

        <div className="flex justify-center">
          <div className="w-12 h-12 rounded-2xl bg-teal-light border border-primary/20 flex items-center justify-center shadow-lg shadow-primary/5">
            <Rss
              className="w-5 h-5 text-primary"
              strokeWidth={2}
            />
          </div>
        </div>


        <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight text-navy">
          Login Admin Pakar
        </h2>

        <p className="mt-2 text-center text-sm text-gray-text">
          Panel khusus Admin Pakar — NetDiagnose
        </p>

      </div>



      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4">

        <div className="glass-panel rounded-3xl p-8 shadow-2xl border-gray-light">

          <h3 className="text-xl font-semibold text-navy mb-6">
            Masuk sebagai Admin
          </h3>


          {error && (
            <div className="mb-4 p-4 rounded-2xl bg-rose-50 text-rose-800 border border-rose-100 text-sm font-medium">
              {error}
            </div>
          )}



          <form
            className="space-y-5"
            onSubmit={handleSubmit}
          >

            <div>

              <label
                htmlFor="email"
                className="block text-sm font-medium text-navy"
              >
                Alamat Email Admin
              </label>


              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-4 py-3 bg-white border border-gray-light rounded-xl text-navy placeholder-gray-text/40 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-sm"
                placeholder="admin@gmail.com"
              />

            </div>



            <div>

              <label
                htmlFor="password"
                className="block text-sm font-medium text-navy"
              >
                Password
              </label>


              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-4 py-3 bg-white border border-gray-light rounded-xl text-navy placeholder-gray-text/40 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors text-sm"
                placeholder="Masukkan password admin"
              />

            </div>



            <div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-primary hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Memproses...' : 'Masuk ke Panel Admin'}
              </button>

            </div>

          </form>





          {/* Quick Diagnosis */}
          <div className="mt-6 pt-6 border-t border-gray-light">

            <span className="text-xs text-gray-text block mb-3 text-center uppercase tracking-wider font-semibold">
              Uji Coba Cepat
            </span>


            <button
              type="button"
              onClick={() => navigate('/konsultasi')}
              className="w-full py-2.5 px-3 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-800 transition-colors text-center"
            >
              📡 Mulai Diagnosa
            </button>

          </div>





          <div className="mt-6 text-center">

            <p className="text-sm text-gray-text">

              User biasa tidak perlu login —{' '}

              <a
                href="/konsultasi"
                className="font-semibold text-primary hover:text-secondary transition-colors"
              >
                Mulai diagnosa sekarang
              </a>

            </p>

          </div>


        </div>

      </div>


    </div>
  );
};


export default Login;