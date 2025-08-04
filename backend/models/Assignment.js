const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Assignment = sequelize.define('Assignment', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  courseId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  teacherId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  dueDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  maxMarks: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 100,
  },
  attachments: {
    type: DataTypes.JSON, // Array of { filename, path, uploadedAt }
    allowNull: true,
  },
  submissions: {
    type: DataTypes.JSON, // Array of submission objects
    allowNull: true,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  timestamps: true,
});

module.exports = Assignment; 