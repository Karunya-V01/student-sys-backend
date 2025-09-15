const jwt = require('jsonwebtoken');
const db = require('../models');
const Student = db.Student;
const UserLog = db.UserLog;
const AdminLog = db.adminLog;

const Admin = db.Admin;

const JWT_SECRET = 'student_sys';

// helper for logging
async function logAction(userId, action) {
  try {
    await AdminLog.create({ userId, action });
  } catch (err) {
    console.error("Log error:", err);
  }
}

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ where: { email, password } });

    if (!admin) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const payload = { id: admin.id, email: admin.email };

    // Sign JWT token
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    // Log admin login
    await logAction(admin.id, "Admin logged in");

    res.json({
      success: true,
      message: 'Admin login successful',
      token,
      isAdmin: 1
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.dashboard = async (req, res) => {
  try {
    const students = await Student.findAll();
    const studentCount = await Student.count();

    res.json({
      message: `Welcome Admin ${req.user.email}`,
      studentCount,
      students,
    });
  } catch (error) {
    console.error('Dashboard fetch error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.createstudent = async (req, res) => { 
  try {
    const {
      name,
      class: className,
      image,
      age,
      course,
      email,
      phone,
      enrollmentDate,
      gender,
      address
    } = req.body;

    const newStudent = await Student.create({
      name,
      class: className,
      image: image || null,
      age,
      course,
      email,
      phone,
      enrollmentDate,
      gender,
      address
    });

    // ✅ log with admin id from JWT
    await logAction(req.user.id, "Created new student");

    res.status(201).json({ success: true, student: newStudent });

  } catch (error) {
    console.error('Error creating student:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Student.update(req.body, { where: { id } });

    if (!updated[0]) {
      return res.status(404).json({ success: false, message: 'Student not found or not updated' });
    }

    await logAction(req.user.id, "Updated student");

    res.json({ success: true, message: 'Student updated successfully' });
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await Student.destroy({ where: { id } });

    if (result === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    await logAction(req.user.id, "Deleted student");

    res.json({ success: true, message: 'Student deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};



exports.getLogs = async (req, res) => {
  try {
    console.log('req.user',req.user)
    const logs = await AdminLog.findAll({
      where: { userId: req.user.id },
      order: [['timestamp', 'DESC']]
    });

    res.json({ success: true, logs });
  } catch (error) {
    console.error('Error fetching user logs:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};