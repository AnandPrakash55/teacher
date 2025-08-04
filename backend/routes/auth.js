const express = require('express');
const jwt = require('jsonwebtoken');
const Teacher = require('../models/Teacher');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

// @desc    Register teacher
// @route   POST /api/auth/register
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, subjects, experience, qualification, bio } = req.body;

    // Check if teacher exists
    const teacherExists = await Teacher.findOne({ where: { email } });
    if (teacherExists) {
      return res.status(400).json({ message: 'Teacher already exists' });
    }

    // Create teacher
    const teacher = await Teacher.create({
      name,
      email,
      password,
      phone,
      subjects,
      experience,
      qualification,
      bio
    });

    if (teacher) {
      res.status(201).json({
        id: teacher.id,
        name: teacher.name,
        email: teacher.email,
        phone: teacher.phone,
        subjects: teacher.subjects,
        experience: teacher.experience,
        qualification: teacher.qualification,
        bio: teacher.bio,
        role: teacher.role,
        token: generateToken(teacher.id),
      });
    } else {
      res.status(400).json({ message: 'Invalid teacher data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Login teacher
// @route   POST /api/auth/login
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for teacher email
    const teacher = await Teacher.findOne({ where: { email } });

    if (teacher && (await teacher.comparePassword(password))) {
      res.json({
        id: teacher.id,
        name: teacher.name,
        email: teacher.email,
        phone: teacher.phone,
        subjects: teacher.subjects,
        experience: teacher.experience,
        qualification: teacher.qualification,
        bio: teacher.bio,
        role: teacher.role,
        token: generateToken(teacher.id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get current teacher
// @route   GET /api/auth/me
// @access  Private
router.get('/me', protect, async (req, res) => {
  try {
    const teacher = await Teacher.findByPk(req.teacher.id);
    res.json(teacher);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 