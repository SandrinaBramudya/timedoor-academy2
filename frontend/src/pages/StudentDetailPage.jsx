import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FiArrowLeft, FiMonitor, FiCalendar, FiUser, FiDownload,
  FiCheck, FiX, FiPlus, FiExternalLink, FiTrash2, FiEdit2,
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import { studentService } from '../services/studentService';
import { calcAge, formatDate, getCategoryColor, exportToPDF } from '../utils/helpers';
import StudentFormModal from '../components/common/StudentFormModal';

export default function StudentDetailPage() {
  const { id } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [noteForm, setNoteForm] = useState({ date: new Date().toISOString().split('T')[0], note: '', meeting_number: '' });
  const [addingNote, setAddingNote] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [exportingPDF, setExportingPDF] = useState(false);

  const load = async () => {
    try {
      const res = await studentService.getById(id);
      setStudent(res.data.data);
    } catch {
      toast.error('Siswa tidak ditemukan');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [id]);

  const handleTogglePTM = async () => {
    try {
      await studentService.togglePTM(id);
      toast.success('Status PTM diperbarui!');
      load();
    } catch { toast.error(t('common.error')); }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteForm.note.trim()) return;
    setSavingNote(true);
    try {
      await studentService.addNote(id, noteForm);
      toast.success('Catatan berhasil ditambahkan!');
      setNoteForm({ date: new Date().toISOString().split('T')[0], note: '', meeting_number: '' });
      setAddingNote(false);
      load();
    } catch { toast.error(t('common.error')); }
    finally { setSavingNote(false); }
  };

  const handlePDF = async () => {
    setExportingPDF(true);
    await exportToPDF('student-detail-content', `${student.name.replace(/ /g, '_')}_detail.pdf`);
    setExportingPDF(false);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-gray-500">{t('common.loading')}</p>
      </div>
    </div>
  );

  if (!student) return null;

  const age = calcAge(student.birth_date);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back + Actions */}
        <div className="flex items-center justify-between mb-6">
          <Link to="/dashboard" className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors">
            <FiArrowLeft size={16} /> {t('student.back')}
          </Link>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowForm(true)} className="btn-outline text-sm py-2 px-4 flex items-center gap-1.5">
              <FiEdit2 size={14} /> {t('dashboard.edit')}
            </button>
            <button onClick={handlePDF} disabled={exportingPDF} className="btn-primary text-sm py-2 px-4 flex items-center gap-1.5 disabled:opacity-60">
              <FiDownload size={14} /> {exportingPDF ? 'Exporting...' : t('student.download_pdf')}
            </button>
          </div>
        </div>

        {/* PDF Content */}
        <div id="student-detail-content">
          {/* Header Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6 mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-dark flex items-center justify-center text-white font-display font-black text-3xl flex-shrink-0">
                {student.name[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="font-display text-xl font-bold text-dark dark:text-cream">{student.name}</h1>
                  <span className={`badge ${getCategoryColor(student.category)}`}>
                    {t(`student.${student.category}`)}
                  </span>
                  {student.rental_laptop && (
                    <span className="flex items-center gap-1 text-xs text-primary font-medium">
                      <FiMonitor size={12} /> Laptop Rental
                    </span>
                  )}
                </div>
                <p className="text-sm font-mono text-gray-500 dark:text-gray-400">{student.username_lms}</p>
                {student.lms_id && <p className="text-xs font-mono text-gray-400">{student.lms_id}</p>}
              </div>
              <div className="flex flex-col gap-2 sm:items-end">
                <span className={`inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-xl ${
                  student.ptm_status
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {student.ptm_status ? <FiCheck size={14} /> : <FiX size={14} />}
                  PTM {student.ptm_status ? t('student.ptm_completed') : t('student.ptm_not_completed')}
                </span>
                <button onClick={handleTogglePTM} className="text-xs text-gray-400 hover:text-primary underline transition-colors">
                  {t('student.toggle_ptm')}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Two-column layout */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column - details */}
            <div className="lg:col-span-1 space-y-5">
              {/* Info */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-5">
                <h2 className="font-semibold text-sm text-dark dark:text-cream mb-4 pb-2 border-b border-gray-100 dark:border-dark-border">
                  📋 Informasi Siswa
                </h2>
                <div className="space-y-3">
                  {[
                    { label: t('student.language'), value: student.language === 'en' ? '🇬🇧 English' : '🇮🇩 Indonesia' },
                    { label: t('student.age'), value: student.birth_date ? `${age} tahun (${formatDate(student.birth_date)})` : '-' },
                    { label: t('student.teacher'), value: student.teacher?.name || '-' },
                    { label: t('student.level'), value: student.level || '-' },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-xs text-gray-400 font-medium">{label}</p>
                      <p className="text-sm font-semibold text-dark dark:text-cream">{value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Schedules */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card p-5">
                <h2 className="font-semibold text-sm text-dark dark:text-cream mb-4 pb-2 border-b border-gray-100 dark:border-dark-border">
                  <FiCalendar className="inline mr-2 text-primary" size={14} />{t('student.schedule')}
                </h2>
                {student.schedules?.length > 0 ? student.schedules.map((sch, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-dark-border last:border-0">
                    <div>
                      <p className="text-xs font-semibold text-dark dark:text-cream">{sch.day_of_week}</p>
                      <p className="text-xs text-gray-400">{sch.time_start} – {sch.time_end}</p>
                    </div>
                    <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-lg">
                      {sch.meeting_count}x
                    </span>
                  </div>
                )) : <p className="text-xs text-gray-400">Belum ada jadwal</p>}
              </motion.div>

              {/* Projects */}
              {student.projects?.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-5">
                  <h2 className="font-semibold text-sm text-dark dark:text-cream mb-4 pb-2 border-b border-gray-100 dark:border-dark-border">
                    🎯 {t('student.projects')}
                  </h2>
                  {student.projects.map((proj, i) => (
                    <div key={i} className="mb-3 last:mb-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-dark dark:text-cream">{proj.title}</p>
                          {proj.type && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{proj.type}</span>}
                          {proj.description && <p className="text-xs text-gray-400 mt-1">{proj.description}</p>}
                        </div>
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark flex-shrink-0">
                            <FiExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Right column - progress notes */}
            <div className="lg:col-span-2">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="card p-5">
                <div className="flex items-center justify-between mb-5 pb-2 border-b border-gray-100 dark:border-dark-border">
                  <h2 className="font-semibold text-sm text-dark dark:text-cream">
                    📝 {t('student.progress_notes')}
                    <span className="ml-2 bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
                      {student.progressReports?.length || 0}
                    </span>
                  </h2>
                  <button onClick={() => setAddingNote(a => !a)} className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-all">
                    <FiPlus size={13} /> {t('student.add_note')}
                  </button>
                </div>

                {/* Add note form */}
                {addingNote && (
                  <motion.form initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                    onSubmit={handleAddNote}
                    className="mb-5 p-4 bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20 space-y-3">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.note_date')}</label>
                        <input type="date" className="input-field" value={noteForm.date}
                          onChange={e => setNoteForm(f => ({ ...f, date: e.target.value }))} required />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.meeting_num')}</label>
                        <input type="number" min="1" className="input-field" placeholder="e.g. 5"
                          value={noteForm.meeting_number}
                          onChange={e => setNoteForm(f => ({ ...f, meeting_number: e.target.value }))} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.note_text')}</label>
                      <textarea rows={3} className="input-field resize-none" placeholder="Tulis catatan progres siswa..." required
                        value={noteForm.note}
                        onChange={e => setNoteForm(f => ({ ...f, note: e.target.value }))} />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => setAddingNote(false)} className="btn-outline text-xs py-1.5 px-3">{t('student.cancel')}</button>
                      <button type="submit" disabled={savingNote} className="btn-primary text-xs py-1.5 px-3 disabled:opacity-60">
                        {savingNote ? '...' : t('student.save')}
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* Timeline */}
                {student.progressReports?.length > 0 ? (
                  <div className="space-y-0">
                    {student.progressReports.map((report, i) => (
                      <motion.div key={report.id}
                        initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                        className="flex gap-4 pb-5 last:pb-0">
                        {/* Timeline dot & line */}
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 border-2 border-primary/20">
                            {report.meeting_number || i + 1}
                          </div>
                          {i < student.progressReports.length - 1 && (
                            <div className="w-0.5 flex-1 bg-gray-200 dark:bg-dark-border mt-2" />
                          )}
                        </div>
                        {/* Content */}
                        <div className="flex-1 min-w-0 pb-2">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-semibold text-primary">{formatDate(report.date)}</span>
                            <span className="text-xs text-gray-400">{report.teacher?.name}</span>
                          </div>
                          <div className="bg-white dark:bg-dark-bg rounded-xl p-3 border border-gray-100 dark:border-dark-border">
                            <p className="text-sm text-dark dark:text-cream leading-relaxed">{report.note}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10">
                    <p className="text-3xl mb-2">📋</p>
                    <p className="text-sm text-gray-400">Belum ada catatan progres</p>
                    <button onClick={() => setAddingNote(true)} className="text-xs text-primary hover:underline mt-2">
                      + Tambah catatan pertama
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <StudentFormModal
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSave={load}
        student={student}
      />
    </div>
  );
}
