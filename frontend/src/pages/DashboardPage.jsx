import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiUsers, FiCheckCircle, FiClock, FiSearch, FiPlus, FiDownload, FiFilter } from 'react-icons/fi';
import toast from 'react-hot-toast';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { studentService } from '../services/studentService';
import { exportToExcel } from '../utils/helpers';
import StatCard from '../components/common/StatCard';
import StudentCard from '../components/common/StudentCard';
import StudentFormModal from '../components/common/StudentFormModal';

const CATEGORY_COLORS = { kids: '#08CB00', junior: '#3B82F6', teens: '#F59E0B' };

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editStudent, setEditStudent] = useState(null);

  const loadStats = useCallback(async () => {
    try {
      const res = await studentService.getStats();
      setStats(res.data.data);
    } catch {}
  }, []);

  const loadStudents = useCallback(async (page = 1, append = false) => {
    if (page === 1) setLoading(true); else setLoadingMore(true);
    try {
      const res = await studentService.getAll({ page, limit: 12, search, category });
      const data = res.data;
      setStudents(prev => append ? [...prev, ...data.data] : data.data);
      setPagination(data.pagination);
    } catch {
      toast.error(t('common.error'));
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [search, category, t]);

  useEffect(() => { loadStats(); }, [loadStats]);
  useEffect(() => {
    const timer = setTimeout(() => loadStudents(1), 300);
    return () => clearTimeout(timer);
  }, [search, category]);

  const handleLoadMore = () => loadStudents(pagination.page + 1, true);

  const handleEdit = (student) => { setEditStudent(student); setShowForm(true); };
  const handleAdd = () => { setEditStudent(null); setShowForm(true); };
  const handleDelete = async (student) => {
    if (!window.confirm(t('student.confirm_delete'))) return;
    try {
      await studentService.delete(student.id);
      toast.success(t('common.delete_success'));
      loadStudents(1);
      loadStats();
    } catch { toast.error(t('common.error')); }
  };

  const handleExport = async () => {
    try {
      const res = await studentService.exportAll();
      exportToExcel(res.data.data);
      toast.success('Excel berhasil diunduh!');
    } catch { toast.error(t('common.error')); }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-display text-2xl font-bold text-dark dark:text-cream">
            {t('dashboard.welcome')} <span className="text-primary">{user?.name}</span> 👋
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Kelola data siswa Timedoor Academy Sukomanunggal
          </p>
        </motion.div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard title={t('dashboard.total_students')} value={stats.total} icon={FiUsers} delay={0} />
            <StatCard title={t('dashboard.ptm_completed')} value={stats.ptmCompleted} icon={FiCheckCircle} color="text-green-500" delay={0.1} />
            <StatCard title={t('dashboard.ptm_pending')} value={stats.ptmPending} icon={FiClock} color="text-orange-500" delay={0.2} />
            <StatCard title="Kids + Junior" value={(stats.byCategory[0]?.value || 0) + (stats.byCategory[1]?.value || 0)} icon={FiUsers} color="text-blue-500" delay={0.3} />
          </div>
        )}

        {/* Charts */}
        {stats && (
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-5">
              <h3 className="font-semibold text-sm mb-4 text-dark dark:text-cream">{t('dashboard.distribution')}</h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={stats.byCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, value }) => `${name}: ${value}`}>
                    {stats.byCategory.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-5">
              <h3 className="font-semibold text-sm mb-4 text-dark dark:text-cream">PTM Status</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={[
                  { name: 'PTM Selesai', value: stats.ptmCompleted, fill: '#08CB00' },
                  { name: 'Belum PTM', value: stats.ptmPending, fill: '#F59E0B' },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {[{ fill: '#08CB00' }, { fill: '#F59E0B' }].map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        )}

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              className="input-field pl-9"
              placeholder={t('dashboard.search_placeholder')}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <FiFilter size={14} className="text-gray-400" />
            <select className="input-field w-40" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">{t('dashboard.all_categories')}</option>
              <option value="kids">Kids</option>
              <option value="junior">Junior</option>
              <option value="teens">Teens</option>
            </select>
          </div>
          <button onClick={handleExport} className="btn-secondary flex items-center gap-2 text-sm py-2.5 px-4">
            <FiDownload size={15} /> {t('dashboard.export_excel')}
          </button>
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2 text-sm py-2.5 px-4">
            <FiPlus size={15} /> {t('dashboard.add_student')}
          </button>
        </div>

        {/* Student count */}
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
          Menampilkan <strong className="text-dark dark:text-cream">{students.length}</strong> dari <strong className="text-dark dark:text-cream">{pagination.total}</strong> siswa
        </p>

        {/* Students grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card p-5 animate-pulse">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-dark-border" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-200 dark:bg-dark-border rounded w-3/4" />
                    <div className="h-2 bg-gray-200 dark:bg-dark-border rounded w-1/2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-gray-200 dark:bg-dark-border rounded" />
                  <div className="h-2 bg-gray-200 dark:bg-dark-border rounded w-5/6" />
                  <div className="h-2 bg-gray-200 dark:bg-dark-border rounded w-4/6" />
                </div>
              </div>
            ))}
          </div>
        ) : students.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-gray-500 dark:text-gray-400">{t('dashboard.no_students')}</p>
            <button onClick={handleAdd} className="btn-primary mt-4 text-sm">
              <FiPlus size={14} className="inline mr-1" /> Tambah Siswa Pertama
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {students.map((s, i) => (
                <StudentCard key={s.id} student={s} index={i} onEdit={handleEdit} onDelete={handleDelete} />
              ))}
            </div>

            {pagination.page < pagination.totalPages && (
              <div className="text-center mt-8">
                <button onClick={handleLoadMore} disabled={loadingMore} className="btn-outline text-sm disabled:opacity-60">
                  {loadingMore ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Memuat...
                    </span>
                  ) : `${t('dashboard.load_more')} (${pagination.total - students.length} lagi)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <StudentFormModal
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditStudent(null); }}
        onSave={() => { loadStudents(1); loadStats(); }}
        student={editStudent}
      />
    </div>
  );
}
