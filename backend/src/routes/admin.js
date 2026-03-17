const express = require('express');
const router = express.Router();
const { authenticate, requireAdmin } = require('../middleware/auth');
const { getTeachers, createTeacher, deleteTeacher, getAdminStats } = require('../controllers/adminController');

router.use(authenticate, requireAdmin);

router.get('/stats', getAdminStats);
router.get('/teachers', getTeachers);
router.post('/teachers', createTeacher);
router.delete('/teachers/:id', deleteTeacher);

module.exports = router;
