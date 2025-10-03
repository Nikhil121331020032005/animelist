const express = require('express');
const router = express.Router();
const {home , login , register, user} = require('../controllers/auth');
const validate =  require('../middleware/validate')
const signupSchema = require('../validator/auth')
const authMiddleware = require('../middleware/auth')

router.get('/', home);
router.post('/register',validate(signupSchema),register)
router.post('/login' , login);
router.get('/user', authMiddleware , user)

module.exports = router; 
