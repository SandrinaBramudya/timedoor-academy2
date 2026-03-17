import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function StatCard({ title, value, icon: Icon, color = 'text-primary', delay = 0 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!value) return;
    let start = 0;
    const end = parseInt(value);
    if (start === end) return;
    const duration = 1000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setDisplay(end); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="card p-5 flex items-center gap-4 hover:shadow-lg transition-shadow"
    >
      <div className={`w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center ${color}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{title}</p>
        <p className={`text-2xl font-bold font-display ${color}`}>{display}</p>
      </div>
    </motion.div>
  );
}
