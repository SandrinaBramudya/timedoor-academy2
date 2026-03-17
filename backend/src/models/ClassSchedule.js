const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ClassSchedule = sequelize.define('ClassSchedule', {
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
  day_of_week: {
    type: DataTypes.ENUM('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'),
    allowNull: false,
  },
  time_start: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  time_end: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  meeting_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'class_schedules',
  timestamps: true,
});

module.exports = ClassSchedule;
