const Usuario = require('../models/Usuario.model');

/**
 * Crear un nuevo usuario
 */
exports.crearUsuario = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Verificar que email no exista
        const usuarioExistente = await Usuario.findOne({ email });
        if (usuarioExistente) {
            return res.status(400).json({
                success: false,
                message: 'El email ya esta registrado',
                error: 'Este email ya tiene una cuenta'
            });
        }

        const nuevoUsuario = new Usuario(req.body);
        const usuarioGuardado = await nuevoUsuario.save();
        
        res.status(201).json({
            success: true,
            message: 'Usuario creado exitosamente',
            data: usuarioGuardado
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error al crear el usuario',
            error: error.message
        });
    }
};

/**
 * Login de usuario
 */
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email y contrasena son requeridos'
            });
        }

        // Buscar usuario por email
        const usuario = await Usuario.findOne({ email });

        if (!usuario) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas',
                error: 'El usuario no existe'
            });
        }

        // Verificar contraseña
        const coincide = await usuario.compararPassword(password);
        if (!coincide) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas',
                error: 'La contraseña es incorrecta'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Login exitoso',
            data: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error en el login',
            error: error.message
        });
    }
};


exports.obtenerUsuarios = async (req, res) => {
    try {
        const { rol, activo } = req.query;
        let filtro = {};

        if (rol) filtro.rol = rol;
        if (activo !== undefined) filtro.activo = activo === 'true';

        const usuarios = await Usuario.find(filtro)
            .select('-password')
            .sort({ fecha_registro: -1 });

        res.status(200).json({
            success: true,
            message: 'Usuarios obtenidos exitosamente',
            total: usuarios.length,
            data: usuarios
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener los usuarios',
            error: error.message
        });
    }
};

/**
 * Obtener un usuario por ID
 */
exports.obtenerUsuarioPorId = async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id).select('-password');

        if (!usuario) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado',
                error: 'No existe un usuario con ese ID'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Usuario obtenido exitosamente',
            data: usuario
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener el usuario',
            error: error.message
        });
    }
};

/**
 * Actualizar un usuario
 */
exports.actualizarUsuario = async (req, res) => {
    try {
        // No permitir actualizar contraseña desde aquí
        delete req.body.password;

        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).select('-password');

        if (!usuario) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado',
                error: 'No existe un usuario con ese ID para actualizar'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Usuario actualizado exitosamente',
            data: usuario
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error al actualizar el usuario',
            error: error.message
        });
    }
};

/**
 * Eliminar un usuario
 */
exports.eliminarUsuario = async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndDelete(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado',
                error: 'No existe un usuario con ese ID para eliminar'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Usuario eliminado exitosamente',
            data: usuario
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al eliminar el usuario',
            error: error.message
        });
    }
};