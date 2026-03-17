const { Op } = require('sequelize');
const { Student, User, ClassSchedule, ProgressReport, Project } = require('../models');

// GET all students (with pagination, search, filter)
const getStudents = async (req, res) => {
  try {
    const {
      page = 1, limit = 20, search = '', category = '',
      teacher_id = '', ptm_status = ''
    } = req.query;

    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { username_lms: { [Op.iLike]: `%${search}%` } },
      ];
    }
    if (category) where.category = category;
    if (ptm_status !== '') where.ptm_status = ptm_status === 'true';

    // Teachers can only see their own students
    if (req.user.role === 'teacher') {
      where.teacher_id = req.user.id;
    } else if (teacher_id) {
      where.teacher_id = teacher_id;
    }

    const offset = (page - 1) * limit;
    const { count, rows } = await Student.findAndCountAll({
      where,
      include: [
        { model: User, as: 'teacher', attributes: ['id', 'name', 'email'] },
        { model: ClassSchedule, as: 'schedules' },
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['name', 'ASC']],
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET student by ID
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id, {
      include: [
        { model: User, as: 'teacher', attributes: ['id', 'name', 'email'] },
        { model: ClassSchedule, as: 'schedules' },
        { model: ProgressReport, as: 'progressReports',
          include: [{ model: User, as: 'teacher', attributes: ['id', 'name'] }],
          order: [['date', 'DESC']],
        },
        { model: Project, as: 'projects' },
      ],
    });
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    // Check permission
    if (req.user.role === 'teacher' && student.teacher_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    res.json({ success: true, data: student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST create student
const createStudent = async (req, res) => {
  try {
    const { schedules, projects, ...studentData } = req.body;

    // Teachers assign to themselves
    if (req.user.role === 'teacher') {
      studentData.teacher_id = req.user.id;
    }

    const student = await Student.create(studentData);

    if (schedules && schedules.length > 0) {
      await ClassSchedule.bulkCreate(schedules.map(s => ({ ...s, student_id: student.id })));
    }

    if (projects && projects.length > 0) {
      await Project.bulkCreate(projects.map(p => ({ ...p, student_id: student.id })));
    }

    const full = await Student.findByPk(student.id, {
      include: [
        { model: User, as: 'teacher', attributes: ['id', 'name'] },
        { model: ClassSchedule, as: 'schedules' },
        { model: Project, as: 'projects' },
      ],
    });

    res.status(201).json({ success: true, data: full });
  } catch (err) {
    console.error(err);
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ success: false, message: 'Username LMS already exists' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT update student
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    if (req.user.role === 'teacher' && student.teacher_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const { schedules, projects, ...studentData } = req.body;
    await student.update(studentData);

    if (schedules !== undefined) {
      await ClassSchedule.destroy({ where: { student_id: student.id } });
      if (schedules.length > 0) {
        await ClassSchedule.bulkCreate(schedules.map(s => ({ ...s, student_id: student.id })));
      }
    }

    if (projects !== undefined) {
      await Project.destroy({ where: { student_id: student.id } });
      if (projects.length > 0) {
        await Project.bulkCreate(projects.map(p => ({ ...p, student_id: student.id })));
      }
    }

    const full = await Student.findByPk(student.id, {
      include: [
        { model: User, as: 'teacher', attributes: ['id', 'name'] },
        { model: ClassSchedule, as: 'schedules' },
        { model: Project, as: 'projects' },
      ],
    });

    res.json({ success: true, data: full });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE student
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    if (req.user.role === 'teacher' && student.teacher_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    await student.destroy();
    res.json({ success: true, message: 'Student deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST add progress note
const addProgressNote = async (req, res) => {
  try {
    const { date, note, meeting_number } = req.body;
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    const report = await ProgressReport.create({
      student_id: req.params.id,
      teacher_id: req.user.id,
      date,
      note,
      meeting_number,
    });

    res.status(201).json({ success: true, data: report });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH toggle PTM status
const togglePTM = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    await student.update({ ptm_status: !student.ptm_status });
    res.json({ success: true, data: { ptm_status: student.ptm_status } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET stats for dashboard
const getStats = async (req, res) => {
  try {
    const where = req.user.role === 'teacher' ? { teacher_id: req.user.id } : {};

    const total = await Student.count({ where });
    const kidsCount = await Student.count({ where: { ...where, category: 'kids' } });
    const juniorCount = await Student.count({ where: { ...where, category: 'junior' } });
    const teensCount = await Student.count({ where: { ...where, category: 'teens' } });
    const ptmCompleted = await Student.count({ where: { ...where, ptm_status: true } });

    res.json({
      success: true,
      data: {
        total,
        byCategory: [
          { name: 'Kids', value: kidsCount, color: '#08CB00' },
          { name: 'Junior', value: juniorCount, color: '#1C352D' },
          { name: 'Teens', value: teensCount, color: '#F59E0B' },
        ],
        ptmCompleted,
        ptmPending: total - ptmCompleted,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET export data
const exportStudents = async (req, res) => {
  try {
    const where = req.user.role === 'teacher' ? { teacher_id: req.user.id } : {};
    const students = await Student.findAll({
      where,
      include: [
        { model: User, as: 'teacher', attributes: ['name'] },
        { model: ClassSchedule, as: 'schedules' },
        { model: ProgressReport, as: 'progressReports', order: [['date', 'ASC']] },
      ],
      order: [['name', 'ASC']],
    });
    res.json({ success: true, data: students });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getStudents, getStudentById, createStudent, updateStudent,
  deleteStudent, addProgressNote, togglePTM, getStats, exportStudents,
};
