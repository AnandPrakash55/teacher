const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const bcrypt = require('bcryptjs');

const Teacher = sequelize.define('Teacher', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  subjects: {
    type: DataTypes.JSON, // store as array of strings
    allowNull: true,
  },
  experience: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  qualification: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  bio: {
    type: DataTypes.STRING(500),
    allowNull: true,
  },
  profileImage: {
    type: DataTypes.STRING,
    defaultValue: '',
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  role: {
    type: DataTypes.ENUM('teacher', 'admin'),
    defaultValue: 'teacher',
  },
}, {
  timestamps: true,
  hooks: {
    beforeCreate: async (teacher) => {
      if (teacher.password) {
        const salt = await bcrypt.genSalt(12);
        teacher.password = await bcrypt.hash(teacher.password, salt);
      }
    },
    beforeUpdate: async (teacher) => {
      if (teacher.changed('password')) {
        const salt = await bcrypt.genSalt(12);
        teacher.password = await bcrypt.hash(teacher.password, salt);
      }
    },
  },
});

Teacher.prototype.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = Teacher; 