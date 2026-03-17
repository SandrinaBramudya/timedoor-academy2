const sequelize = require('../config/database');
const User = require('./User');
const Student = require('./Student');
const ClassSchedule = require('./ClassSchedule');
const ProgressReport = require('./ProgressReport');
const Project = require('./Project');

// Associations
User.hasMany(Student, { foreignKey: 'teacher_id', as: 'students' });
Student.belongsTo(User, { foreignKey: 'teacher_id', as: 'teacher' });

Student.hasMany(ClassSchedule, { foreignKey: 'student_id', as: 'schedules', onDelete: 'CASCADE' });
ClassSchedule.belongsTo(Student, { foreignKey: 'student_id' });

Student.hasMany(ProgressReport, { foreignKey: 'student_id', as: 'progressReports', onDelete: 'CASCADE' });
ProgressReport.belongsTo(Student, { foreignKey: 'student_id' });
ProgressReport.belongsTo(User, { foreignKey: 'teacher_id', as: 'teacher' });

Student.hasMany(Project, { foreignKey: 'student_id', as: 'projects', onDelete: 'CASCADE' });
Project.belongsTo(Student, { foreignKey: 'student_id' });

module.exports = { sequelize, User, Student, ClassSchedule, ProgressReport, Project };
