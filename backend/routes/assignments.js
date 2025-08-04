const express = require('express');
const Assignment = require('../models/Assignment');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all assignments
// @route   GET /api/assignments
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const assignments = await Assignment.find({})
      .populate('course', 'title subject grade')
      .populate('teacher', 'name email')
      .populate('submissions.student', 'name email');
    res.json(assignments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get assignment by ID
// @route   GET /api/assignments/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate('course', 'title subject grade')
      .populate('teacher', 'name email')
      .populate('submissions.student', 'name email');
    
    if (assignment) {
      res.json(assignment);
    } else {
      res.status(404).json({ message: 'Assignment not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Create new assignment
// @route   POST /api/assignments
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const {
      title,
      description,
      course,
      dueDate,
      maxMarks,
      attachments
    } = req.body;

    const assignment = await Assignment.create({
      title,
      description,
      course,
      teacher: req.teacher._id,
      dueDate,
      maxMarks,
      attachments
    });

    const populatedAssignment = await Assignment.findById(assignment._id)
      .populate('course', 'title subject grade')
      .populate('teacher', 'name email');

    res.status(201).json(populatedAssignment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update assignment
// @route   PUT /api/assignments/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (assignment) {
      // Check if the teacher owns this assignment
      if (assignment.teacher.toString() !== req.teacher._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to update this assignment' });
      }

      assignment.title = req.body.title || assignment.title;
      assignment.description = req.body.description || assignment.description;
      assignment.course = req.body.course || assignment.course;
      assignment.dueDate = req.body.dueDate || assignment.dueDate;
      assignment.maxMarks = req.body.maxMarks || assignment.maxMarks;
      assignment.attachments = req.body.attachments || assignment.attachments;
      assignment.isActive = req.body.isActive !== undefined ? req.body.isActive : assignment.isActive;

      const updatedAssignment = await assignment.save();
      const populatedAssignment = await Assignment.findById(updatedAssignment._id)
        .populate('course', 'title subject grade')
        .populate('teacher', 'name email')
        .populate('submissions.student', 'name email');

      res.json(populatedAssignment);
    } else {
      res.status(404).json({ message: 'Assignment not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Grade assignment submission
// @route   PUT /api/assignments/:id/submissions/:submissionId
// @access  Private
router.put('/:id/submissions/:submissionId', protect, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    if (assignment.teacher.toString() !== req.teacher._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to grade this assignment' });
    }

    const submission = assignment.submissions.id(req.params.submissionId);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    submission.marks = req.body.marks;
    submission.feedback = req.body.feedback;
    submission.isGraded = true;

    await assignment.save();

    const populatedAssignment = await Assignment.findById(assignment._id)
      .populate('course', 'title subject grade')
      .populate('teacher', 'name email')
      .populate('submissions.student', 'name email');

    res.json(populatedAssignment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete assignment
// @route   DELETE /api/assignments/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (assignment) {
      if (assignment.teacher.toString() !== req.teacher._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to delete this assignment' });
      }

      await assignment.deleteOne();
      res.json({ message: 'Assignment removed' });
    } else {
      res.status(404).json({ message: 'Assignment not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 