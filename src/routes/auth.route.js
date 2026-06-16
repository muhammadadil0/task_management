const express = require('express')
const authMiddleware = require('../middlewares/auth.middleware')
const router = express.Router()
const authController = require('../controllers/auth.controller')
const validation = require('../validations/auth.validation')
const validationMiddleware = require('../middlewares/validate')
router.post('/register',validation.registerValidation,validationMiddleware,authController.register)
router.post('/login',validation.loginValidation,validationMiddleware,authController.login)
router.get('/users',authController.getUser)
router.get('/profile',authMiddleware.isAuthenticated,authController.profile)

module.exports = router;