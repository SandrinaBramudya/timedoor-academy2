require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { sequelize, User, Student, ClassSchedule, ProgressReport, Project } = require('../models');

const seed = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('✅ Database synced');

    // Create admin
    const adminId = uuidv4();
    await User.create({
      id: adminId,
      name: 'Admin Sukomanunggal',
      email: 'admin@timedoor.id',
      password_hash: 'admin123',
      role: 'admin',
    });

    // Create teachers
    const teachers = [
      { id: uuidv4(), name: 'Ms. Eileen', email: 'eileen@timedoor.id', password_hash: 'teacher123', role: 'teacher' },
      { id: uuidv4(), name: 'Mr. Windu', email: 'windu@timedoor.id', password_hash: 'teacher123', role: 'teacher' },
      { id: uuidv4(), name: 'Mr. Vio', email: 'vio@timedoor.id', password_hash: 'teacher123', role: 'teacher' },
      { id: uuidv4(), name: 'Mr. Life', email: 'life@timedoor.id', password_hash: 'teacher123', role: 'teacher' },
    ];
    for (const t of teachers) await User.create(t);
    console.log('✅ Users created');

    // Dummy students
    const studentData = [
      { name: 'Alfredo K (Aldo)', username_lms: '20250858201', lms_id: 'STD202510217163', rental_laptop: true, category: 'kids', language: 'en', level: 'Coding Xplorer', teacher_id: teachers[0].id, birth_date: '2016-03-10', ptm_status: false },
      { name: 'Burhanudin bin Zainal (Aza)', username_lms: '20240646601', lms_id: 'STD2025102170341', rental_laptop: false, category: 'teens', language: 'id', level: 'Web Dev', teacher_id: teachers[1].id, birth_date: '2010-07-15', ptm_status: true },
      { name: 'Raymond Carlos Santoso (Raymond)', username_lms: '20250838101', lms_id: 'STD2025102171581', rental_laptop: false, category: 'kids', language: 'id', level: 'Coding Xplorer', teacher_id: teachers[2].id, birth_date: '2015-09-22', ptm_status: false },
      { name: 'Breanna Yang (Bre)', username_lms: '20250859501', lms_id: 'STD2025102271671', rental_laptop: true, category: 'junior', language: 'en', level: '3D Animator', teacher_id: teachers[0].id, birth_date: '2018-01-05', ptm_status: true },
      { name: 'Alan Saputra Liem (Alan)', username_lms: '20250858101', lms_id: 'STD2025102171621', rental_laptop: false, category: 'kids', language: 'id', level: 'Coding Xplorer', teacher_id: teachers[0].id, birth_date: '2016-11-30', ptm_status: false },
      { name: 'Matthew Ricardo Gomulja (Matthew)', username_lms: '20240762501', lms_id: 'STD2025102170531', rental_laptop: false, category: 'teens', language: 'en', level: 'Web Dev', teacher_id: teachers[3].id, birth_date: '2011-02-14', ptm_status: false },
      { name: 'Vincentius Triagung', username_lms: '20250859801', lms_id: 'STD2025102171701', rental_laptop: true, category: 'kids', language: 'id', level: 'Coding Xplorer', teacher_id: teachers[1].id, birth_date: '2017-06-08', ptm_status: false },
      { name: 'Zahra Putri Andini', username_lms: '20250847201', lms_id: 'STD2025102170451', rental_laptop: false, category: 'junior', language: 'en', level: 'Website Designer', teacher_id: teachers[0].id, birth_date: '2019-04-20', ptm_status: true },
      { name: 'Kevin Pratama (Kevin)', username_lms: '20250831101', lms_id: 'STD2025102171231', rental_laptop: true, category: 'teens', language: 'id', level: 'Python Coder', teacher_id: teachers[2].id, birth_date: '2012-12-01', ptm_status: false },
      { name: 'Nadia Salsabila (Nadia)', username_lms: '20250862301', lms_id: 'STD2025102170981', rental_laptop: false, category: 'kids', language: 'en', level: '3D Animator', teacher_id: teachers[3].id, birth_date: '2016-08-17', ptm_status: true },
    ];

    const students = [];
    for (const s of studentData) {
      const student = await Student.create({ id: uuidv4(), ...s });
      students.push(student);
    }
    console.log('✅ Students created');

    // Schedules
    const schedules = [
      { student_id: students[0].id, day_of_week: 'Saturday', time_start: '09:00', time_end: '10:30', meeting_count: 8 },
      { student_id: students[1].id, day_of_week: 'Saturday', time_start: '10:30', time_end: '12:00', meeting_count: 5 },
      { student_id: students[2].id, day_of_week: 'Saturday', time_start: '09:00', time_end: '10:30', meeting_count: 3 },
      { student_id: students[3].id, day_of_week: 'Saturday', time_start: '09:00', time_end: '10:30', meeting_count: 6 },
      { student_id: students[4].id, day_of_week: 'Wednesday', time_start: '16:00', time_end: '17:30', meeting_count: 4 },
      { student_id: students[4].id, day_of_week: 'Thursday', time_start: '16:30', time_end: '18:00', meeting_count: 4 },
      { student_id: students[5].id, day_of_week: 'Friday', time_start: '16:00', time_end: '17:30', meeting_count: 7 },
      { student_id: students[6].id, day_of_week: 'Tuesday', time_start: '16:00', time_end: '17:30', meeting_count: 2 },
      { student_id: students[7].id, day_of_week: 'Sunday', time_start: '10:00', time_end: '11:00', meeting_count: 9 },
      { student_id: students[8].id, day_of_week: 'Monday', time_start: '15:00', time_end: '16:30', meeting_count: 5 },
      { student_id: students[9].id, day_of_week: 'Wednesday', time_start: '14:00', time_end: '15:00', meeting_count: 11 },
    ];
    for (const s of schedules) await ClassSchedule.create({ id: uuidv4(), ...s });
    console.log('✅ Schedules created');

    // Progress reports
    const reports = [
      { student_id: students[0].id, teacher_id: teachers[0].id, date: '2025-08-30', note: 'Sudah mengerjakan dengan baik', meeting_number: 1 },
      { student_id: students[0].id, teacher_id: teachers[0].id, date: '2025-09-13', note: 'Sudah mengerjakan dengan baik, progress memuaskan', meeting_number: 2 },
      { student_id: students[0].id, teacher_id: teachers[0].id, date: '2025-09-20', note: 'Sudah selesai dengan Scratch, siap ke level berikutnya', meeting_number: 3 },
      { student_id: students[1].id, teacher_id: teachers[1].id, date: '2025-08-30', note: 'Sudah selesai', meeting_number: 1 },
      { student_id: students[1].id, teacher_id: teachers[1].id, date: '2025-09-13', note: 'Sudah selesai, pemahaman bagus', meeting_number: 2 },
      { student_id: students[3].id, teacher_id: teachers[0].id, date: '2025-08-30', note: 'Sudah mengerjakan dengan baik', meeting_number: 1 },
      { student_id: students[3].id, teacher_id: teachers[0].id, date: '2025-09-06', note: 'Sudah mengerjakan dengan baik', meeting_number: 2 },
      { student_id: students[5].id, teacher_id: teachers[3].id, date: '2025-02-07', note: 'Bisa menyelesaikan dengan baik', meeting_number: 1 },
      { student_id: students[5].id, teacher_id: teachers[3].id, date: '2025-02-14', note: 'Bisa menyelesaikan dengan baik', meeting_number: 2 },
      { student_id: students[5].id, teacher_id: teachers[3].id, date: '2025-02-21', note: 'Masih benerin items card, done', meeting_number: 3 },
    ];
    for (const r of reports) await ProgressReport.create({ id: uuidv4(), ...r });
    console.log('✅ Progress reports created');

    // Projects
    const projects = [
      { student_id: students[0].id, title: 'Scratch Game Adventure', type: 'Game', link: 'https://scratch.mit.edu', description: 'Platform game buatan sendiri' },
      { student_id: students[1].id, title: 'Portfolio Website', type: 'Website', link: 'https://sites.google.com', description: 'Website personal dengan HTML/CSS' },
      { student_id: students[5].id, title: 'Snake Game Python', type: 'Game', link: '', description: 'Classic snake game menggunakan Pygame' },
      { student_id: students[8].id, title: 'Number Guessing Game', type: 'App', link: '', description: 'Python console game' },
    ];
    for (const p of projects) await Project.create({ id: uuidv4(), ...p });
    console.log('✅ Projects created');

    console.log('\n🎉 Seeding complete!');
    console.log('📋 Login credentials:');
    console.log('   Admin: admin@timedoor.id / admin123');
    console.log('   Teacher: eileen@timedoor.id / teacher123');
    console.log('   Teacher: windu@timedoor.id / teacher123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
};

seed();
