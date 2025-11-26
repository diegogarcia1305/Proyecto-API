const express = require('express');
const router = express.Router();
const cursosController = require('../controllers/cursos.controller');
const { validateRequiredFields, validateMongoId } = require('../middleware/validationHandler');
const { verificarInstructorOAdmin, verificarAdmin } = require('../middleware/authMiddleware');

// GET - Obtener todos los cursos (con filtros opcionales)
router.get('/', cursosController.obtenerCursos);

// GET - Obtener un curso por ID
router.get('/:id', validateMongoId, cursosController.obtenerCursoPorId);

// POST - Crear un nuevo curso (solo instructor o admin)
router.post(
    '/',
    verificarInstructorOAdmin,
    validateRequiredFields(['nombre', 'descripcion_corta', 'instructor', 'precio']),
    cursosController.crearCurso
);

// PUT - Actualizar un curso (solo instructor o admin)
router.put(
    '/:id',
    verificarInstructorOAdmin,
    validateMongoId,
    cursosController.actualizarCurso
);

// DELETE - Eliminar un curso (solo admin)
router.delete('/:id', verificarAdmin, validateMongoId, cursosController.eliminarCurso);

module.exports = router;