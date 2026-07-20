// src/routes/authRoutes.js
const { Router } = require('express');
const authController = require('../controllers/authController');

const router = Router();

router.post('/cadastro', authController.cadastro);
router.post('/login', authController.login);

module.exports = router;
