import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi';

const BOT_RESPONSES = {
  'tambah siswa': 'Untuk menambah siswa, klik tombol "Tambah Siswa" di dashboard, lalu isi form dengan data siswa seperti nama, username LMS, kategori, dan jadwal kelas.',
  'add student': 'To add a student, click the "Add Student" button on the dashboard and fill in the form.',
  'export': 'Klik tombol "Export Excel" di dashboard untuk mengunduh data semua siswa dalam format spreadsheet.',
  'pdf': 'Buka halaman detail siswa, lalu klik tombol "Download PDF" untuk mengekspor laporan siswa ke PDF.',
  'ptm': 'PTM (Parents Teacher Meeting) bisa di-toggle di halaman detail siswa. Klik tombol "Toggle PTM" untuk mengubah statusnya.',
  'catatan': 'Di halaman detail siswa, scroll ke bawah ke bagian "Catatan Progres" dan klik "Tambah Catatan" untuk menambah catatan pertemuan.',
  'jadwal': 'Jadwal kelas tersimpan di profil siswa. Anda bisa melihatnya di card siswa di dashboard atau di halaman detail.',
  'login': 'Gunakan email dan password Anda, lalu pilih role (Guru atau Admin) sebelum klik tombol Masuk.',
  'dark mode': 'Klik ikon bulan/matahari di navbar untuk beralih antara mode terang dan gelap.',
  'bahasa': 'Klik tombol ID/EN di navbar untuk mengganti bahasa antara Bahasa Indonesia dan English.',
  'delete': 'Klik ikon tempat sampah (🗑️) pada card siswa di dashboard untuk menghapus data siswa.',
  'edit': 'Klik ikon pensil (✏️) pada card siswa untuk mengedit data siswa.',
  'hello': 'Halo! Saya asisten Timedoor Academy. Ada yang bisa saya bantu? Tanya saja tentang cara pakai website ini.',
  'hi': 'Hi! I\'m the Timedoor Academy assistant. How can I help you today?',
  'help': 'Anda bisa tanya tentang: tambah siswa, export data, PTM, catatan progres, jadwal, login, dark mode, atau bahasa.',
};

const getResponse = (input) => {
  const lower = input.toLowerCase();
  for (const [key, val] of Object.entries(BOT_RESPONSES)) {
    if (lower.includes(key)) return val;
  }
  return 'Maaf, saya belum bisa menjawab itu. Coba tanya tentang: tambah siswa, export, PTM, catatan progres, jadwal, atau login.';
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Halo! Saya asisten Timedoor Academy 🎓 Ada yang bisa saya bantu?' }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input };
    const botMsg = { from: 'bot', text: getResponse(input) };
    setMessages(m => [...m, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 card w-80 overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="bg-primary px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-white font-semibold text-sm">Timedoor Assistant</span>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">
                <FiX size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-64 overflow-y-auto p-3 space-y-2 bg-gray-50 dark:bg-dark-bg">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] text-xs px-3 py-2 rounded-2xl ${
                    m.from === 'user'
                      ? 'bg-primary text-white rounded-tr-sm'
                      : 'bg-white dark:bg-dark-card text-dark dark:text-cream shadow-sm rounded-tl-sm'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-gray-100 dark:border-dark-border flex gap-2">
              <input
                className="input-field flex-1 text-xs py-2"
                placeholder="Ketik pertanyaan..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
              />
              <button onClick={send} className="btn-primary py-2 px-3">
                <FiSend size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(o => !o)}
        className="w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-dark transition-colors"
      >
        {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </motion.button>
    </div>
  );
}
