const express = require('express');
const router = express.Router();
const leccionesController = require('../controllers/lecciones.controller');

router.post('/', leccionesController.crearLeccion);
router.get('/', leccionesController.obtenerLecciones);
router.put('/:id', leccionesController.actualizarLeccion);
router.delete('/:id', leccionesController.eliminarLeccion);

module.exports = router;