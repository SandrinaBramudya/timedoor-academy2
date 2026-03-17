import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiCode, FiTarget, FiTrendingUp, FiUsers, FiGlobe, FiStar, FiChevronDown } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

const curriculumData = [
  { name: 'Junior Coder', levels: 4, color: '#08CB00' },
  { name: 'Code Adventure', levels: 6, color: '#1C352D' },
  { name: 'Python Dev', levels: 3, color: '#F59E0B' },
  { name: 'Software Eng', levels: 3, color: '#3B82F6' },
  { name: 'AI Engineer', levels: 3, color: '#8B5CF6' },
];

const testimonials = [
  { name: 'Zahra Erika W. (11)', branch: 'Sukomanunggal', text: 'I love the vibes here! I could make games for my friends. The teachers are so nice and the rooms are clean!' },
  { name: 'Bu Nenni & Abizar (5)', branch: 'Sukomanunggal', text: 'Sangat senang menemukan tempat kursus coding yang cocok! Pengajar kompeten dan anak saya progress sangat luar biasa terutama VR 3D.' },
];

const faqs = [
  { q: 'Berapa anak dalam 1 kelas?', a: 'Kami menyediakan kelas kecil dengan 3–5 anak per kelas agar pembelajaran lebih efisien.' },
  { q: 'Berapa durasi 1 sesi kelas?', a: '90 menit untuk program kids, teens, dan roblox; 60 menit untuk program junior.' },
  { q: 'Jika anak tidak bisa hadir, apakah hangus?', a: 'Tidak! Dengan sistem Adaptive, pertemuan yang terlewat bisa diganti ke hari berikutnya.' },
  { q: 'Apakah bisa skip level?', a: 'Bisa! Kami memiliki metode belajar fleksibel dan tersedia akselerasi untuk siswa berbakat.' },
];

export default function LandingPage() {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary/5 via-cream to-primary/10 dark:from-dark dark:via-dark-bg dark:to-dark overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-dark/10 dark:bg-primary/10 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #08CB00 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <FiStar size={12} /> Sukomanunggal, Surabaya
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-dark dark:text-cream leading-tight mb-4">
              {t('landing.hero_title')}<br />
              <span className="text-primary">{t('landing.hero_highlight')}</span>
            </h1>
            <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-lg">
              {t('landing.hero_sub')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-primary px-8 py-3.5 text-base rounded-2xl shadow-xl shadow-primary/30">
                  {t('landing.cta')} 🚀
                </motion.button>
              </Link>
              <a href="#about" className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary transition-colors py-3.5">
                Pelajari lebih lanjut <FiChevronDown size={16} />
              </a>
            </div>

            {/* Quick stats */}
            <div className="flex gap-8 mt-10">
              {[['1000+', t('landing.stats_students')], ['30+', t('landing.stats_branches')], ['100+', t('landing.stats_teachers')]].map(([n, l]) => (
                <div key={l}>
                  <p className="text-2xl font-display font-black text-primary">{n}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{l}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="relative">
              <div className="bg-white dark:bg-dark-card rounded-3xl shadow-2xl p-8 border border-gray-100 dark:border-dark-border">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Curriculum Roadmap</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={curriculumData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip formatter={(val) => [`${val} levels`, 'Levels']} />
                    <Bar dataKey="levels" radius={[6, 6, 0, 0]}>
                      {curriculumData.map((entry, i) => (
                        <rect key={i} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                {/* Category badges */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {['5–7 yo: Junior', '8–12 yo: Code Adventure', '12+: Python/AI'].map(b => (
                    <span key={b} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">{b}</span>
                  ))}
                </div>
              </div>
              {/* Floating badge */}
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-4 -right-4 bg-primary text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg">
                🏆 IPO, IKCC, YCWC
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp()}>
            <h2 className="section-title mb-4">{t('landing.about_title')}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{t('landing.about_desc')}</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: FiTarget, title: t('landing.vision_title'), desc: t('landing.vision_desc') },
                { icon: FiTrendingUp, title: t('landing.mission_title'), desc: t('landing.mission_desc') },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card p-4">
                  <div className="w-9 h-9 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3"><Icon size={18} /></div>
                  <h3 className="font-bold text-sm mb-1 text-dark dark:text-cream">{title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp(0.2)}>
            <h3 className="font-display text-xl font-bold mb-5 text-dark dark:text-cream">{t('landing.goals_title')}</h3>
            <div className="space-y-3">
              {[1,2,3,4].map(n => (
                <div key={n} className="flex items-start gap-3 p-3 rounded-xl bg-primary/5 dark:bg-primary/10">
                  <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{n}</span>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{t(`landing.goal_${n}`)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20 bg-dark dark:bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-3">{t('landing.curriculum_title')}</h2>
            <p className="text-gray-400">Dari usia 5 tahun hingga 18 tahun</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Junior Coder', age: '5–7 tahun', color: 'from-green-500 to-green-700', levels: ['3D Animator', 'Website Designer', 'Virtual World Maker', 'Little Programmer'] },
              { title: 'Code Adventure', age: '8–12 tahun', color: 'from-blue-500 to-blue-700', levels: ['Coding Xplorer', 'Game Dev with Construct', 'Code & Designer with Roblox', 'Advanced Lua Coding'] },
              { title: 'Python Developer', age: '12+ tahun', color: 'from-orange-400 to-orange-600', levels: ['Python Coder', 'Python Game Dev', 'Python for AI'] },
              { title: 'Software Engineer', age: '12+ tahun', color: 'from-purple-500 to-purple-700', levels: ['JavaScript Developer', 'Website Developer', 'Android Apps Developer'] },
              { title: 'AI Engineer', age: '12+ tahun', color: 'from-pink-500 to-rose-600', levels: ['Python for Data Science', 'AI Machine Learning', 'AI Computer Vision'] },
              { title: 'IoT', age: '12+ tahun', color: 'from-cyan-500 to-cyan-700', levels: ['IoT Robotic', 'IoT Smart City'] },
            ].map((track, i) => (
              <motion.div key={track.title} {...fadeUp(i * 0.08)} className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 transition-all">
                <div className={`inline-block bg-gradient-to-r ${track.color} text-white text-xs font-bold px-3 py-1 rounded-full mb-3`}>{track.age}</div>
                <h3 className="text-white font-bold font-display text-lg mb-3">{track.title}</h3>
                <ul className="space-y-1.5">
                  {track.levels.map((l, j) => (
                    <li key={l} className="flex items-center gap-2 text-gray-400 text-xs">
                      <span className="w-4 h-4 rounded-full border border-gray-600 text-gray-500 text-xs flex items-center justify-center">{j+1}</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 {...fadeUp()} className="section-title text-center mb-10">{t('landing.testimonials_title')}</motion.h2>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} {...fadeUp(i * 0.1)} className="card p-6">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, j) => <FiStar key={j} size={14} className="text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 italic mb-4">"{t.text}"</p>
              <div>
                <p className="font-semibold text-sm text-dark dark:text-cream">{t.name}</p>
                <p className="text-xs text-primary">{t.branch}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-primary/5 dark:bg-dark-card/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 {...fadeUp()} className="section-title text-center mb-10">{t('landing.faq_title')}</motion.h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <motion.details key={i} {...fadeUp(i * 0.05)} className="card p-5 cursor-pointer group">
                <summary className="flex items-center justify-between font-semibold text-sm text-dark dark:text-cream list-none">
                  {f.q}
                  <FiChevronDown size={16} className="text-primary group-open:rotate-180 transition-transform" />
                </summary>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{f.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fadeUp()}>
            <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-4">Daftar FREE Trial Class Sekarang!</h2>
            <p className="text-white/80 mb-8">Lihat cara kami mengajar dan apa yang akan siswa pelajari selama 60 menit. <strong>GRATIS!</strong></p>
            <Link to="/login">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="bg-white text-primary font-bold px-10 py-4 rounded-2xl text-lg shadow-xl hover:shadow-2xl transition-all">
                Mulai Sekarang 🎓
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-dark dark:bg-black text-center text-gray-500 text-sm">
        <p>© 2024 Timedoor Academy Sukomanunggal · All rights reserved.</p>
        <p className="text-xs mt-1">Ruko Satelite Town Square, F-11, Sukomanunggal, Surabaya · +62 877-8043-0543</p>
      </footer>
    </div>
  );
}
