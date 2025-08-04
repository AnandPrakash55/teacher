const express = require('express');
const Student = require('../models/Student');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all students
// @route   GET /api/students
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const students = await Student.find({});
    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get student by ID
// @route   GET /api/students/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (student) {
      res.json(student);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Create new student
// @route   POST /api/students
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      grade,
      board,
      subjects,
      parentName,
      parentPhone,
      address
    } = req.body;

    const student = await Student.create({
      name,
      email,
      phone,
      grade,
      board,
      subjects,
      parentName,
      parentPhone,
      address
    });

    res.status(201).json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update student
// @route   PUT /api/students/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      student.name = req.body.name || student.name;
      student.email = req.body.email || student.email;
      student.phone = req.body.phone || student.phone;
      student.grade = req.body.grade || student.grade;
      student.board = req.body.board || student.board;
      student.subjects = req.body.subjects || student.subjects;
      student.parentName = req.body.parentName || student.parentName;
      student.parentPhone = req.body.parentPhone || student.parentPhone;
      student.address = req.body.address || student.address;
      student.isActive = req.body.isActive !== undefined ? req.body.isActive : student.isActive;

      const updatedStudent = await student.save();
      res.json(updatedStudent);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete student
// @route   DELETE /api/students/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      await student.deleteOne();
      res.json({ message: 'Student removed' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 