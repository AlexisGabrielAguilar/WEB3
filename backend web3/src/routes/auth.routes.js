// src/routes/auth.routes.js
const express = require('express');
const router = express.Router();
const authController = require('../controller/auth.controller');

// Definimos que el método POST en la raíz de este archivo maneje el login
router.post('/login', authController.login);

module.exports = router;