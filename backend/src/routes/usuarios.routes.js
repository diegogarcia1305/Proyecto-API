const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuarios.controller');
const { validateRequiredFields, validateMongoId } = require('../middleware/validationHandler');

// POST - Login de usuario (debe ir primero para evitar conflicto)
router.post(
    '/auth/login',
    validateRequiredFields(['email', 'password']),
    usuariosController.login
);

// GET - Obtener todos los usuarios (con filtros opcionales)
router.get('/', usuariosController.obtenerUsuarios);

// GET - Obtener un usuario por ID
router.get('/:id', validateMongoId, usuariosController.obtenerUsuarioPorId);

// POST - Crear un nuevo usuario
router.post(
    '/',
    validateRequiredFields(['nombre', 'email', 'password', 'rol']),
    usuariosController.crearUsuario
);

// PUT - Actualizar un usuario
router.put(
    '/:id',
    validateMongoId,
    usuariosController.actualizarUsuario
);

// DELETE - Eliminar un usuario
router.delete('/:id', validateMongoId, usuariosController.eliminarUsuario);

module.exports = router;