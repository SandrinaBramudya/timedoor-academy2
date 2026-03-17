const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  username_lms: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  lms_id: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  rental_laptop: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  category: {
    type: DataTypes.ENUM('kids', 'junior', 'teens'),
    allowNull: false,
  },
  birth_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  language: {
    type: DataTypes.ENUM('id', 'en'),
    allowNull: false,
    defaultValue: 'id',
  },
  ptm_status: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  teacher_id: {
    type: DataTypes.UUID,
    allowNull: true,
    references: { model: 'users', key: 'id' },
  },
  level: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  photo_url: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'students',
  timestamps: true,
});

module.exports = Student;
