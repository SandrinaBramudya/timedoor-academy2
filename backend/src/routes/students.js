const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const {
  getStudents, getStudentById, createStudent, updateStudent,
  deleteStudent, addProgressNote, togglePTM, getStats, exportStudents,
} = require('../controllers/studentController');

router.use(authenticate);

router.get('/stats', getStats);
router.get('/export', exportStudents);
router.get('/', getStudents);
router.get('/:id', getStudentById);
router.post('/', createStudent);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);
router.post('/:id/notes', addProgressNote);
router.patch('/:id/ptm', togglePTM);

module.exports = router;
