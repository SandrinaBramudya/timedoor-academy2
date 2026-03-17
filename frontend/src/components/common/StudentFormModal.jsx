import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiX, FiPlus, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { studentService } from '../../services/studentService';

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const LEVELS = [
  '3D Animator','Website Designer','Virtual World Maker + STEM','Little Programmer',
  'Coding Xplorer','Game Dev with Construct','Code & Designer with Roblox',
  'Interactive Mechanics on Roblox','Full Stack Programming for Roblox','Advanced Lua Coding with Roblox',
  'Python Coder','Python Game Dev','Python for AI',
  'JavaScript Developer','Website Developer','Android Apps Developer',
  'Python for Data Science','AI Machine Learning','AI Computer Vision',
];

const defaultForm = {
  name: '', username_lms: '', lms_id: '', rental_laptop: false,
  category: 'kids', birth_date: '', language: 'id', level: '',
  schedules: [{ day_of_week: 'Saturday', time_start: '09:00', time_end: '10:30', meeting_count: 0 }],
};

export default function StudentFormModal({ isOpen, onClose, onSave, student = null, teachers = [] }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (student) {
      setForm({
        name: student.name || '',
        username_lms: student.username_lms || '',
        lms_id: student.lms_id || '',
        rental_laptop: student.rental_laptop || false,
        category: student.category || 'kids',
        birth_date: student.birth_date || '',
        language: student.language || 'id',
        level: student.level || '',
        teacher_id: student.teacher_id || '',
        schedules: student.schedules?.length > 0
          ? student.schedules.map(s => ({ day_of_week: s.day_of_week, time_start: s.time_start, time_end: s.time_end, meeting_count: s.meeting_count }))
          : defaultForm.schedules,
      });
    } else {
      setForm(defaultForm);
    }
  }, [student, isOpen]);

  const set = (field, val) => setForm(f => ({ ...f, [field]: val }));
  const setSchedule = (i, field, val) => {
    const s = [...form.schedules];
    s[i] = { ...s[i], [field]: val };
    setForm(f => ({ ...f, schedules: s }));
  };
  const addSchedule = () => setForm(f => ({ ...f, schedules: [...f.schedules, { day_of_week: 'Saturday', time_start: '09:00', time_end: '10:30', meeting_count: 0 }] }));
  const removeSchedule = (i) => setForm(f => ({ ...f, schedules: f.schedules.filter((_, idx) => idx !== i) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.username_lms || !form.category) {
      toast.error('Nama, Username LMS, dan Kategori wajib diisi');
      return;
    }
    setSaving(true);
    try {
      if (student) {
        await studentService.update(student.id, form);
      } else {
        await studentService.create(form);
      }
      toast.success(t('common.save_success'));
      onSave();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || t('common.error'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={e => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-dark-border">
              <h2 className="text-lg font-bold font-display text-dark dark:text-cream">
                {student ? t('student.edit_student') : t('student.add_student')}
              </h2>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-border transition-colors">
                <FiX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.name')} *</label>
                  <input className="input-field" value={form.name} onChange={e => set('name', e.target.value)} required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.username_lms')} *</label>
                  <input className="input-field font-mono" value={form.username_lms} onChange={e => set('username_lms', e.target.value)} required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.lms_id')}</label>
                  <input className="input-field font-mono" value={form.lms_id} onChange={e => set('lms_id', e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.birth_date')}</label>
                  <input type="date" className="input-field" value={form.birth_date} onChange={e => set('birth_date', e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.category')} *</label>
                  <select className="input-field" value={form.category} onChange={e => set('category', e.target.value)}>
                    <option value="kids">Kids</option>
                    <option value="junior">Junior</option>
                    <option value="teens">Teens</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.language')}</label>
                  <select className="input-field" value={form.language} onChange={e => set('language', e.target.value)}>
                    <option value="id">Bahasa Indonesia</option>
                    <option value="en">English</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.level')}</label>
                  <select className="input-field" value={form.level} onChange={e => set('level', e.target.value)}>
                    <option value="">-- Pilih Level --</option>
                    {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                {teachers.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">{t('student.teacher')}</label>
                    <select className="input-field" value={form.teacher_id || ''} onChange={e => set('teacher_id', e.target.value)}>
                      <option value="">-- Pilih Guru --</option>
                      {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                  </div>
                )}
              </div>

              {/* Rental Laptop */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-primary rounded" checked={form.rental_laptop} onChange={e => set('rental_laptop', e.target.checked)} />
                <span className="text-sm font-medium">{t('student.rental_laptop')}</span>
              </label>

              {/* Schedules */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">{t('student.schedule')}</label>
                  <button type="button" onClick={addSchedule} className="flex items-center gap-1 text-xs text-primary hover:underline">
                    <FiPlus size={12} /> Tambah Jadwal
                  </button>
                </div>
                {form.schedules.map((sch, i) => (
                  <div key={i} className="flex items-center gap-2 mb-2">
                    <select className="input-field flex-1" value={sch.day_of_week} onChange={e => setSchedule(i, 'day_of_week', e.target.value)}>
                      {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                    <input type="time" className="input-field w-28" value={sch.time_start} onChange={e => setSchedule(i, 'time_start', e.target.value)} />
                    <input type="time" className="input-field w-28" value={sch.time_end} onChange={e => setSchedule(i, 'time_end', e.target.value)} />
                    {form.schedules.length > 1 && (
                      <button type="button" onClick={() => removeSchedule(i)} className="text-red-400 hover:text-red-600">
                        <FiTrash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-dark-border">
                <button type="button" onClick={onClose} className="btn-outline py-2 px-4 text-sm">{t('student.cancel')}</button>
                <button type="submit" disabled={saving} className="btn-primary py-2 px-4 text-sm disabled:opacity-60">
                  {saving ? t('common.loading') : t('student.save')}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
