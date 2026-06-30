// src/routes/producto.routes.js
const express = require('express');
const router = express.Router();
const productoController = require('../controller/productoController');

// Mapeamos cada URL con su función correspondiente del controlador
router.get('/productos', productoController.obtenerProductos);
router.post('/agregar_productos', productoController.agregarProducto);
router.put('/productos/:id', productoController.editarProducto);
router.delete('/productos/:id', productoController.eliminarProducto);

module.exports = router;