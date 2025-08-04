const express = require('express');
const Teacher = require('../models/Teacher');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all teachers
// @route   GET /api/teachers
// @access  Private/Admin
router.get('/', protect, async (req, res) => {
  try {
    const teachers = await Teacher.findAll({ attributes: { exclude: ['password'] } });
    res.json(teachers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get teacher by ID
// @route   GET /api/teachers/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    if (teacher) {
      res.json(teacher);
    } else {
      res.status(404).json({ message: 'Teacher not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update teacher profile
// @route   PUT /api/teachers/profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
  try {
    const teacher = await Teacher.findByPk(req.teacher.id);
    if (teacher) {
      await teacher.update({
        name: req.body.name || teacher.name,
        email: req.body.email || teacher.email,
        phone: req.body.phone || teacher.phone,
        subjects: req.body.subjects || teacher.subjects,
        experience: req.body.experience || teacher.experience,
        qualification: req.body.qualification || teacher.qualification,
        bio: req.body.bio || teacher.bio,
      });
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
      });
    } else {
      res.status(404).json({ message: 'Teacher not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete teacher
// @route   DELETE /api/teachers/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id);
    if (teacher) {
      await teacher.destroy();
      res.json({ message: 'Teacher removed' });
    } else {
      res.status(404).json({ message: 'Teacher not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 