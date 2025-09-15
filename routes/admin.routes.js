const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const auth = require('../middleware/authMiddleware');
router.post('/login', adminController.login);


router.get('/dashboard', auth, adminController.dashboard);
router.post('/student', auth, adminController.createstudent);
router.put('/student/:id', auth, adminController.updateStudent);
router.delete('/deleteStudent/:id', auth, adminController.deleteStudent);
router.get('/getLogs', auth, adminController.getLogs);

module.exports = router;
