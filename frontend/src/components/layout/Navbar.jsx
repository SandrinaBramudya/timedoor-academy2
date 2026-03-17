import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiSun, FiMoon, FiLogOut, FiGlobe } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import i18n from '../../i18n';

export default function Navbar() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isLanding = location.pathname === '/';

  const handleLogout = () => { logout(); navigate('/'); };

  const toggleLang = () => {
    const next = i18n.language === 'id' ? 'en' : 'id';
    i18n.changeLanguage(next);
    localStorage.setItem('lang', next);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-white/80 dark:bg-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-dark-border shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl text-dark dark:text-cream">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm font-black">T</div>
          <span>timedoor <span className="text-primary">academy</span></span>
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Lang toggle */}
          <button onClick={toggleLang} className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 dark:border-dark-border hover:border-primary hover:text-primary transition-all">
            <FiGlobe size={13} />
            {i18n.language === 'id' ? 'ID' : 'EN'}
          </button>

          {/* Theme toggle */}
          <button onClick={toggle} className="p-2 rounded-lg border border-gray-200 dark:border-dark-border hover:border-primary hover:text-primary transition-all">
            {isDark ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-semibold text-dark dark:text-cream">{user.name}</span>
                <span className="text-xs text-primary capitalize">{user.role}</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                {user.name?.[0]?.toUpperCase()}
              </div>
              <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 font-medium transition-colors">
                <FiLogOut size={15} />
                <span className="hidden sm:block">{t('nav.logout')}</span>
              </button>
            </div>
          ) : (
            isLanding && (
              <Link to="/login" className="btn-primary text-sm py-2 px-4">
                {t('nav.login')}
              </Link>
            )
          )}
        </div>
      </div>
    </motion.nav>
  );
}
