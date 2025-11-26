const express = require('express');
const router = express.Router();
const inscripcionesController = require('../controllers/inscripciones.controller');

// POST - Inscribirse a un curso
router.post('/inscribirse', inscripcionesController.inscribirse);

// GET - Obtener cursos del usuario
router.get('/mis-cursos/:usuario_id', inscripcionesController.misCursos);

// GET - Verificar si esta inscrito
router.get('/verificar/:usuario_id/:curso_id', inscripcionesController.estaInscrito);

// POST - Marcar leccion como completada
router.post('/leccion-completada', inscripcionesController.marcarLeccionCompletada);

// POST - Cancelar inscripcion
router.post('/cancelar', inscripcionesController.cancelarInscripcion);

module.exports = router;
