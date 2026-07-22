const express = require('express')
const router = express.Router()
const { register, login, profile } = require('../controller/userController')
const { isLoggedIn } = require('../middleware/auth')

router.post('/register', register)
router.post('/login', login)
router.get('/profile', isLoggedIn, profile)

module.exports = router
