const express = require('express');
const Course = require('../models/Course');
const Teacher = require('../models/Teacher');
const Student = require('../models/Student');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all courses
// @route   GET /api/courses
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const courses = await Course.findAll({
      // include: [{ model: Teacher, attributes: ['name', 'email'] }, { model: Student, attributes: ['name', 'email', 'grade'] }]
    });
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get course by ID
// @route   GET /api/courses/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Create new course
// @route   POST /api/courses
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const {
      title,
      subject,
      grade,
      board,
      description,
      maxStudents,
      schedule,
      fee,
      duration
    } = req.body;

    const course = await Course.create({
      title,
      subject,
      grade,
      board,
      description,
      // teacherId: req.teacher.id, // Uncomment if you have teacherId in req.teacher
      maxStudents,
      schedule,
      fee,
      duration,
      students: [],
      isActive: true
    });

    res.status(201).json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (course) {
      // Optionally check teacher ownership here
      await course.update({
        title: req.body.title || course.title,
        subject: req.body.subject || course.subject,
        grade: req.body.grade || course.grade,
        board: req.body.board || course.board,
        description: req.body.description || course.description,
        maxStudents: req.body.maxStudents || course.maxStudents,
        schedule: req.body.schedule || course.schedule,
        fee: req.body.fee || course.fee,
        duration: req.body.duration || course.duration,
        isActive: req.body.isActive !== undefined ? req.body.isActive : course.isActive,
      });
      res.json(course);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Add student to course
// @route   POST /api/courses/:id/students
// @access  Private
router.post('/:id/students', protect, async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    const { studentId } = req.body;
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    let students = course.students || [];
    if (students.includes(studentId)) {
      return res.status(400).json({ message: 'Student already enrolled in this course' });
    }
    if (students.length >= course.maxStudents) {
      return res.status(400).json({ message: 'Course is full' });
    }
    students.push(studentId);
    await course.update({ students });
    res.json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Remove student from course
// @route   DELETE /api/courses/:id/students/:studentId
// @access  Private
router.delete('/:id/students/:studentId', protect, async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    let students = course.students || [];
    students = students.filter(student => student !== req.params.studentId);
    await course.update({ students });
    res.json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (course) {
      await course.destroy();
      res.json({ message: 'Course removed' });
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 