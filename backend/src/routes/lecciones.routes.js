const express = require('express');
const router = express.Router();
const leccionesController = require('../controllers/lecciones.controller');
const { validateRequiredFields, validateMongoId } = require('../middleware/validationHandler');
const { verificarInstructorOAdmin, verificarAdmin } = require('../middleware/authMiddleware');

// GET - Obtener todas las lecciones (con filtros opcionales)
router.get('/', leccionesController.obtenerLecciones);

// GET - Obtener una lección por ID
router.get('/:id', validateMongoId, leccionesController.obtenerLeccionPorId);

// GET - Obtener lecciones de un curso específico
router.get('/curso/:curso_id', leccionesController.obtenerLeccionesPorCurso);

// POST - Crear una nueva lección (solo instructor o admin)
router.post(
    '/',
    verificarInstructorOAdmin,
    validateRequiredFields(['titulo', 'contenido', 'curso_id']),
    leccionesController.crearLeccion
);

// PUT - Actualizar una lección (solo instructor o admin)
router.put(
    '/:id',
    verificarInstructorOAdmin,
    validateMongoId,
    leccionesController.actualizarLeccion
);

// DELETE - Eliminar una lección (solo admin)
router.delete('/:id', verificarAdmin, validateMongoId, leccionesController.eliminarLeccion);

module.exports = router;