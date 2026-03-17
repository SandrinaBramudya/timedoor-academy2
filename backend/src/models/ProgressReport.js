const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProgressReport = sequelize.define('ProgressReport', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  student_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'students', key: 'id' },
  },
  teacher_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'users', key: 'id' },
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  note: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  meeting_number: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
}, {
  tableName: 'progress_reports',
  timestamps: true,
});

module.exports = ProgressReport;
