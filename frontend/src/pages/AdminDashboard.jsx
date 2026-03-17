import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FiUsers, FiCheckCircle, FiClock, FiUserPlus, FiTrash2, FiShield,
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { adminService, studentService } from '../services/studentService';
import { exportToExcel } from '../utils/helpers';
import StatCard from '../components/common/StatCard';
import StudentCard from '../components/common/StudentCard';
import StudentFormModal from '../components/common/StudentFormModal';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const [stats, setStats] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [tab, setTab] = useState('overview');
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [teacherForm, setTeacherForm] = useState({ name: '', email: '', password: '' });
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [search, setSearch] = useState('');

  const loadStats = async () => {
    try {
      const res = await adminService.getStats();
      setStats(res.data.data);
    } catch {}
  };

  const loadTeachers = async () => {
    try {
      const res = await adminService.getTeachers();
      setTeachers(res.data.data);
    } catch {}
  };

  const loadStudents = async (page = 1, append = false) => {
    setLoadingStudents(true);
    try {
      const res = await studentService.getAll({ page, limit: 12, search });
      setStudents(prev => append ? [...prev, ...res.data.data] : res.data.data);
      setPagination(res.data.pagination);
    } catch {} finally { setLoadingStudents(false); }
  };

  useEffect(() => { loadStats(); loadTeachers(); }, []);
  useEffect(() => {
    if (tab === 'students') {
      const timer = setTimeout(() => loadStudents(1), 300);
      return () => clearTimeout(timer);
    }
  }, [tab, search]);

  const handleAddTeacher = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminService.createTeacher(teacherForm);
      toast.success('Guru berhasil ditambahkan!');
      setTeacherForm({ name: '', email: '', password: '' });
      setShowAddTeacher(false);
      loadTeachers();
    } catch (err) {
      toast.error(err.response?.data?.message || t('common.error'));
    } finally { setSaving(false); }
  };

  const handleDeleteTeacher = async (id, name) => {
    if (!window.confirm(`Hapus guru ${name}?`)) return;
    try {
      await adminService.deleteTeacher(id);
      toast.success(t('common.delete_success'));
      loadTeachers();
    } catch { toast.error(t('common.error')); }
  };

  const handleDeleteStudent = async (student) => {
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
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center"><FiShield size={16} /></div>
            <h1 className="font-display text-2xl font-bold text-dark dark:text-cream">{t('admin.title')}</h1>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Timedoor Academy Sukomanunggal - Full Control Panel</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-dark-border">
          {[
            { key: 'overview', label: '📊 Overview' },
            { key: 'teachers', label: `👨‍🏫 ${t('admin.teachers')}` },
            { key: 'students', label: `👦 ${t('admin.all_students')}` },
          ].map(tab_ => (
            <button key={tab_.key} onClick={() => setTab(tab_.key)}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${
                tab === tab_.key
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-dark dark:hover:text-cream'
              }`}>
              {tab_.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {tab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {stats && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <StatCard title="Total Siswa" value={stats.totalStudents} icon={FiUsers} delay={0} />
                  <StatCard title="Total Guru" value={stats.totalTeachers} icon={FiUserPlus} color="text-blue-500" delay={0.1} />
                  <StatCard title={t('dashboard.ptm_completed')} value={stats.ptmCompleted} icon={FiCheckCircle} color="text-green-500" delay={0.2} />
                  <StatCard title={t('dashboard.ptm_pending')} value={stats.ptmPending} icon={FiClock} color="text-orange-500" delay={0.3} />
                </div>
                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="card p-5">
                    <h3 className="font-semibold text-sm mb-4">{t('dashboard.distribution')}</h3>
                    <ResponsiveContainer width="100%" height={220}>
                      <PieChart>
                        <Pie data={stats.byCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                          {stats.byCategory.map((e, i) => <Cell key={i} fill={e.color} />)}
                        </Pie>
                        <Tooltip /><Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="card p-5">
                    <h3 className="font-semibold text-sm mb-4">Siswa per Kategori</h3>
                    <ResponsiveContainer width="100%" height={220}>
                      <BarChart data={stats.byCategory}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Bar dataKey="value" radius={[6,6,0,0]}>
                          {stats.byCategory.map((e, i) => <Cell key={i} fill={e.color} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}

        {/* Teachers Tab */}
        {tab === 'teachers' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm text-gray-500">{teachers.length} guru terdaftar</p>
              <button onClick={() => setShowAddTeacher(a => !a)} className="btn-primary flex items-center gap-2 text-sm py-2 px-4">
                <FiUserPlus size={14} /> {t('admin.add_teacher')}
              </button>
            </div>

            {showAddTeacher && (
              <motion.form initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                onSubmit={handleAddTeacher}
                className="card p-5 mb-6 grid sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">{t('admin.teacher_name')}</label>
                  <input className="input-field" value={teacherForm.name} onChange={e => setTeacherForm(f => ({ ...f, name: e.target.value }))} required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">{t('admin.teacher_email')}</label>
                  <input type="email" className="input-field" value={teacherForm.email} onChange={e => setTeacherForm(f => ({ ...f, email: e.target.value }))} required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">{t('admin.teacher_password')}</label>
                  <input type="password" className="input-field" value={teacherForm.password} onChange={e => setTeacherForm(f => ({ ...f, password: e.target.value }))} required minLength={6} />
                </div>
                <div className="sm:col-span-3 flex justify-end gap-2">
                  <button type="button" onClick={() => setShowAddTeacher(false)} className="btn-outline text-sm py-2 px-4">Batal</button>
                  <button type="submit" disabled={saving} className="btn-primary text-sm py-2 px-4 disabled:opacity-60">
                    {saving ? '...' : 'Tambah Guru'}
                  </button>
                </div>
              </motion.form>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {teachers.map((teacher, i) => (
                <motion.div key={teacher.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white font-bold flex items-center justify-center">
                        {teacher.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-dark dark:text-cream">{teacher.name}</p>
                        <p className="text-xs text-gray-400">{teacher.email}</p>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteTeacher(teacher.id, teacher.name)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Students Tab */}
        {tab === 'students' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <input className="input-field flex-1" placeholder="Cari siswa..." value={search} onChange={e => setSearch(e.target.value)} />
              <button onClick={handleExport} className="btn-secondary text-sm py-2.5 px-4">Export Excel</button>
              <button onClick={() => { setEditStudent(null); setShowStudentForm(true); }} className="btn-primary text-sm py-2.5 px-4 flex items-center gap-2">
                <FiUserPlus size={14} /> Tambah Siswa
              </button>
            </div>
            {loadingStudents ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => <div key={i} className="card p-5 h-48 animate-pulse" />)}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {students.map((s, i) => (
                    <StudentCard key={s.id} student={s} index={i}
                      onEdit={(s) => { setEditStudent(s); setShowStudentForm(true); }}
                      onDelete={handleDeleteStudent} />
                  ))}
                </div>
                {pagination.page < pagination.totalPages && (
                  <div className="text-center mt-6">
                    <button onClick={() => loadStudents(pagination.page + 1, true)} className="btn-outline text-sm">
                      Muat Lebih Banyak
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </div>

      <StudentFormModal
        isOpen={showStudentForm}
        onClose={() => { setShowStudentForm(false); setEditStudent(null); }}
        onSave={() => { loadStudents(1); loadStats(); }}
        student={editStudent}
        teachers={teachers}
      />
    </div>
  );
}
