const express = require('express')
const router = express.router();
const {register, login, getUserProfile} = require('../controllers/authControllers')
const { protect } = require('../middleware/authMiddleware')

router.post('/register', register)
router.post('/login', login);
router.get('/getUserProfile', getUserProfile)

module.exports = router