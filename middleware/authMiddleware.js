const jwt = require('jsonwebtoken');
const JWT_SECRET = 'student_sys';

module.exports = function (req, res, next) {
  const token = req.headers['authorization'];
  console.log(token)

  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token.split(' ')[1], JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};
