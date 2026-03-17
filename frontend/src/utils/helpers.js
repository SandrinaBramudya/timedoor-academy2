import * as XLSX from 'xlsx';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const calcAge = (birthDate) => {
  if (!birthDate) return '-';
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
};

export const formatDate = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
};

export const getCategoryColor = (cat) => {
  const map = { kids: 'badge-kids', junior: 'badge-junior', teens: 'badge-teens' };
  return map[cat] || 'badge-kids';
};

export const exportToExcel = (students) => {
  const rows = students.map((s, i) => ({
    No: i + 1,
    'Nama Siswa': s.name,
    'Username LMS': s.username_lms,
    'ID LMS': s.lms_id || '-',
    Kategori: s.category?.toUpperCase(),
    Level: s.level || '-',
    Bahasa: s.language === 'en' ? 'English' : 'Indonesia',
    'Sewa Laptop': s.rental_laptop ? 'Ya' : 'Tidak',
    'Guru Pengajar': s.teacher?.name || '-',
    'Jadwal': s.schedules?.map(sch => `${sch.day_of_week} ${sch.time_start}-${sch.time_end}`).join(', ') || '-',
    'Status PTM': s.ptm_status ? 'Selesai' : 'Belum',
    'Umur': s.birth_date ? calcAge(s.birth_date) + ' tahun' : '-',
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Siswa');

  // Column widths
  ws['!cols'] = [
    {wch:5},{wch:25},{wch:18},{wch:18},{wch:10},{wch:22},{wch:12},
    {wch:12},{wch:18},{wch:30},{wch:10},{wch:10},
  ];

  XLSX.writeFile(wb, `Timedoor_Students_${new Date().toISOString().split('T')[0]}.xlsx`);
};

export const exportToPDF = async (elementId, filename) => {
  const el = document.getElementById(elementId);
  if (!el) return;
  const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const imgWidth = pageWidth - 20;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  let position = 10;
  let remainingHeight = imgHeight;

  pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
  remainingHeight -= (pdf.internal.pageSize.getHeight() - 20);

  while (remainingHeight > 0) {
    pdf.addPage();
    position -= (pdf.internal.pageSize.getHeight() - 20);
    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    remainingHeight -= (pdf.internal.pageSize.getHeight() - 20);
  }

  pdf.save(filename || 'student-detail.pdf');
};
