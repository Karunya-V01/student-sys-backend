const db = require('../models');
const User = db.User;
const UserLog = db.UserLog;
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'student_sys';

const bcrypt = require('bcryptjs');

async function logAction(userId, action) {
  await UserLog.create({ userId, action });
}

exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check if user exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    await logAction(user.id, "User registered");

    return res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Existing registerUser here...

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  console.log(req.body)

  try {
    // Check if user exists
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Compare password
    // const isMatch = await bcrypt.compare(password, user.password);
    // if (!isMatch) {
    //   return res.status(401).json({ message: 'Invalid email or password' });
    // }

    // Create JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '1d' }
    );
    await logAction(user.id, "User logged in");

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.getMyLogs = async (req, res) => {
  try {
    console.log('req.user',req.user)
    const logs = await UserLog.findAll({
      where: { userId: req.user.id },
      order: [['timestamp', 'DESC']]
    });

    res.json({ success: true, logs });
  } catch (error) {
    console.error('Error fetching user logs:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};