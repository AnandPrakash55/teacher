const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
// Remove mongoose
// const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

// Import sequelize
const sequelize = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/teachers', require('./routes/teachers'));
app.use('/api/students', require('./routes/students'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/assignments', require('./routes/assignments'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Teacher Management System API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

// Authenticate and sync Sequelize, then start server
sequelize.authenticate()
  .then(() => {
    console.log('MySQL connection established successfully.');
    return sequelize.sync();
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Unable to connect to the database:', err);
  }); 