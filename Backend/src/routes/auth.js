const express = require('express');
const router = express.Router(); // creating the router instance
const { register, login } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);

module.exports = router;

