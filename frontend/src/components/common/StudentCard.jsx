import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiMonitor, FiCalendar, FiUser, FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { getCategoryColor, calcAge } from '../../utils/helpers';

export default function StudentCard({ student, onEdit, onDelete, index = 0 }) {
  const { t } = useTranslation();
  const schedules = student.schedules || [];
  const firstSchedule = schedules[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="card p-5 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-dark flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {student.name[0].toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-sm text-dark dark:text-cream leading-tight">{student.name}</h3>
            <p className="text-xs text-gray-400 font-mono">{student.username_lms}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {student.rental_laptop && (
            <span title="Sewa Laptop" className="text-primary">
              <FiMonitor size={14} />
            </span>
          )}
          <span className={`badge ${getCategoryColor(student.category)}`}>
            {t(`student.${student.category}`)}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-1.5 mb-4">
        {student.level && (
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
            <span className="font-medium text-dark dark:text-cream truncate">{student.level}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <FiUser size={11} />
          <span>{student.teacher?.name || '-'}</span>
        </div>
        {firstSchedule && (
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <FiCalendar size={11} />
            <span>{firstSchedule.day_of_week} · {firstSchedule.time_start}–{firstSchedule.time_end}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs">
          <span className={`font-medium ${student.language === 'en' ? 'text-blue-500' : 'text-orange-500'}`}>
            {student.language === 'en' ? '🇬🇧 English' : '🇮🇩 Indonesia'}
          </span>
          <span className="text-gray-300">·</span>
          <span className={`font-semibold text-xs ${student.ptm_status ? 'text-green-500' : 'text-red-400'}`}>
            PTM: {student.ptm_status ? '✓' : '✗'}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-dark-border">
        <Link
          to={`/students/${student.id}`}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
        >
          <FiEye size={12} /> {t('dashboard.view')}
        </Link>
        <button
          onClick={() => onEdit(student)}
          className="p-2 rounded-lg text-gray-400 hover:text-primary hover:bg-primary/10 transition-all"
        >
          <FiEdit2 size={14} />
        </button>
        <button
          onClick={() => onDelete(student)}
          className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          <FiTrash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
}
