import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', role: 'teacher' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password, form.role);
      toast.success(`Selamat datang, ${user.name}! 👋`);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Email atau password salah');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel - decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary to-dark relative overflow-hidden flex-col items-center justify-center p-12">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="relative text-center">
          <div className="font-display text-white text-5xl font-black mb-4">
            timedoor<br /><span className="text-yellow-300">academy</span>
          </div>
          <p className="text-white/70 text-lg mb-10">"Don't Just Play a Game, Make One!"</p>
          <div className="grid grid-cols-2 gap-4 text-left">
            {[
              { label: 'Total Siswa', value: '1,000+' },
              { label: 'Branches', value: '30+' },
              { label: 'Guru Expert', value: '100+' },
              { label: 'Kompetisi Menang', value: '50+' },
            ].map(s => (
              <div key={s.label} className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <p className="text-yellow-300 font-display font-black text-2xl">{s.value}</p>
                <p className="text-white/70 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        {/* Floating code snippet */}
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}
          className="absolute bottom-12 left-12 bg-dark/60 backdrop-blur-sm rounded-xl p-4 text-xs font-mono text-green-400 border border-green-500/20">
          <p className="text-gray-500">// Timedoor Academy</p>
          <p><span className="text-blue-400">const</span> future = <span className="text-yellow-300">await</span></p>
          <p>  <span className="text-orange-400">students</span>.learn(<span className="text-green-400">'coding'</span>);</p>
        </motion.div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-cream dark:bg-dark-bg">
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex justify-center mb-8 lg:hidden">
            <div className="flex items-center gap-2 font-display font-bold text-2xl text-dark dark:text-cream">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black">T</div>
              timedoor <span className="text-primary">academy</span>
            </div>
          </div>

          <div className="card p-8 shadow-xl">
            <div className="mb-8">
              <h1 className="font-display text-2xl font-bold text-dark dark:text-cream">{t('auth.login_title')}</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('auth.login_sub')}</p>
            </div>

            {/* Role tabs */}
            <div className="flex gap-2 mb-6 bg-gray-100 dark:bg-dark-bg rounded-xl p-1">
              {['teacher', 'admin'].map(r => (
                <button key={r} type="button"
                  onClick={() => set('role', r)}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                    form.role === r
                      ? 'bg-white dark:bg-dark-card text-primary shadow-sm'
                      : 'text-gray-500 hover:text-dark dark:hover:text-cream'
                  }`}>
                  {r === 'teacher' ? `👨‍🏫 ${t('auth.teacher')}` : `🔑 ${t('auth.admin')}`}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5">{t('auth.email')}</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="email" required
                    className="input-field pl-9"
                    placeholder="nama@timedoor.id"
                    value={form.email}
                    onChange={e => set('email', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5">{t('auth.password')}</label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type={showPass ? 'text' : 'password'} required
                    className="input-field pl-9 pr-10"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => set('password', e.target.value)}
                  />
                  <button type="button" onClick={() => setShowPass(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary">
                    {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
              </div>

              <motion.button
                type="submit" disabled={loading}
                whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                className="btn-primary w-full py-3 text-base disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    {t('auth.loading')}
                  </span>
                ) : t('auth.submit')}
              </motion.button>
            </form>

            {/* Demo credentials */}
            <div className="mt-6 p-4 bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20">
              <p className="text-xs font-semibold text-primary mb-2">🔑 Demo Credentials</p>
              <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                <p><strong>Admin:</strong> admin@timedoor.id / admin123</p>
                <p><strong>Teacher:</strong> eileen@timedoor.id / teacher123</p>
              </div>
            </div>

            <div className="mt-4 text-center">
              <Link to="/" className="text-xs text-gray-400 hover:text-primary transition-colors">← Kembali ke Beranda</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
