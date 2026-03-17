const { User, Student } = require('../models');
const bcrypt = require('bcryptjs');

const getTeachers = async (req, res) => {
  try {
    const teachers = await User.findAll({
      where: { role: 'teacher' },
      attributes: { exclude: ['password_hash'] },
    });
    res.json({ success: true, data: teachers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const createTeacher = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(400).json({ success: false, message: 'Email already in use' });

    const teacher = await User.create({ name, email, password_hash: password, role: 'teacher' });
    res.status(201).json({
      success: true,
      data: { id: teacher.id, name: teacher.name, email: teacher.email, role: teacher.role },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteTeacher = async (req, res) => {
  try {
    const teacher = await User.findByPk(req.params.id);
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }
    await teacher.destroy();
    res.json({ success: true, message: 'Teacher deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getAdminStats = async (req, res) => {
  try {
    const totalStudents = await Student.count();
    const totalTeachers = await User.count({ where: { role: 'teacher' } });
    const kidsCount = await Student.count({ where: { category: 'kids' } });
    const juniorCount = await Student.count({ where: { category: 'junior' } });
    const teensCount = await Student.count({ where: { category: 'teens' } });
    const ptmCompleted = await Student.count({ where: { ptm_status: true } });

    res.json({
      success: true,
      data: {
        totalStudents,
        totalTeachers,
        byCategory: [
          { name: 'Kids', value: kidsCount, color: '#08CB00' },
          { name: 'Junior', value: juniorCount, color: '#1C352D' },
          { name: 'Teens', value: teensCount, color: '#F59E0B' },
        ],
        ptmCompleted,
        ptmPending: totalStudents - ptmCompleted,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getTeachers, createTeacher, deleteTeacher, getAdminStats };
