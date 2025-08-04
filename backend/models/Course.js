const { DataTypes } = require('sequelize');
const sequelize = require('../db'); // your sequelize instance

const Course = sequelize.define('Course', {
  title: DataTypes.STRING,
  subject: DataTypes.STRING,
  grade: DataTypes.STRING,
  board: DataTypes.STRING,
  description: DataTypes.TEXT,
  maxStudents: DataTypes.INTEGER,
  fee: DataTypes.FLOAT,
  duration: DataTypes.STRING,
  isActive: DataTypes.BOOLEAN,
  // Add other fields as needed
});

module.exports = Course; 