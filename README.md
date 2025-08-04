# Shankar IIT Classes - Teacher Management System

A comprehensive web application for managing teacher operations, student records, courses, and assignments. Built with React (Vite) frontend and Node.js backend.

## Features

### 🎓 Teacher Management
- Teacher registration and authentication
- Profile management with subject expertise
- Experience and qualification tracking

### 👥 Student Management
- Student registration and profile management
- Grade and board tracking (CBSE, ICSE, State Board)
- Parent contact information
- Subject enrollment

### 📚 Course Management
- Create and manage courses
- Subject and grade-specific classes
- Student enrollment tracking
- Fee management
- Schedule management

### 📝 Assignment Management
- Create assignments for courses
- Due date tracking
- Submission management
- Grading system

### 📊 Dashboard
- Overview of students, courses, and assignments
- Quick statistics
- Recent activity tracking

## Tech Stack

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **Axios** for API calls
- **Lucide React** for icons
- **Tailwind CSS** for styling

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd teacher
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/teacher_management
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Start the Development Servers

#### Backend (Terminal 1)
```bash
cd backend
npm run dev
```

#### Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new teacher
- `POST /api/auth/login` - Teacher login
- `GET /api/auth/me` - Get current teacher profile

### Teachers
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get teacher by ID
- `PUT /api/teachers/profile` - Update teacher profile
- `DELETE /api/teachers/:id` - Delete teacher

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `POST /api/courses/:id/students` - Add student to course
- `DELETE /api/courses/:id/students/:studentId` - Remove student from course

### Assignments
- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/:id` - Get assignment by ID
- `POST /api/assignments` - Create new assignment
- `PUT /api/assignments/:id` - Update assignment
- `DELETE /api/assignments/:id` - Delete assignment
- `PUT /api/assignments/:id/submissions/:submissionId` - Grade assignment submission

## Database Schema

### Teacher
- name, email, password, phone
- subjects (array), experience, qualification
- bio, profileImage, isActive, role

### Student
- name, email, phone, grade, board
- subjects (array), parentName, parentPhone
- address, isActive, enrollmentDate

### Course
- title, subject, grade, board, description
- teacher (reference), students (array)
- maxStudents, schedule, fee, duration
- isActive

### Assignment
- title, description, course (reference)
- teacher (reference), dueDate, maxMarks
- attachments (array), submissions (array)
- isActive

## Usage

### Getting Started
1. Register as a new teacher
2. Complete your profile with subjects and experience
3. Start adding students and creating courses
4. Create assignments for your courses
5. Track student progress and submissions

### Key Features
- **Dashboard**: Overview of all your teaching activities
- **Student Management**: Add, edit, and manage student records
- **Course Management**: Create courses and manage enrollments
- **Assignment Management**: Create assignments and track submissions
- **Profile Management**: Update your personal and professional information

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team.

---

**Shankar IIT Classes** - Empowering teachers with modern digital tools for effective education management. 