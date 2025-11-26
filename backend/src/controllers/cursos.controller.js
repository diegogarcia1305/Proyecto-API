const Curso = require('../models/Curso.model');

/**
 * Crear un nuevo curso
 */
exports.crearCurso = async (req, res) => {
    try {
        const nuevoCurso = new Curso(req.body);
        const cursoGuardado = await nuevoCurso.save();
        
        res.status(201).json({
            success: true,
            message: 'Curso creado exitosamente',
            data: cursoGuardado
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error al crear el curso',
            error: error.message
        });
    }
};

/**
 * Obtener todos los cursos
 */
exports.obtenerCursos = async (req, res) => {
    try {
        const { categoria, nivel, estado } = req.query;
        let filtro = {};

        if (categoria) filtro.categoria = categoria;
        if (nivel) filtro.nivel = nivel;
        if (estado) filtro.estado = estado;

        const cursos = await Curso.find(filtro).sort({ fecha_creacion: -1 });

        res.status(200).json({
            success: true,
            message: 'Cursos obtenidos exitosamente',
            total: cursos.length,
            data: cursos
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener los cursos',
            error: error.message
        });
    }
};

/**
 * Obtener un curso por ID
 */
exports.obtenerCursoPorId = async (req, res) => {
    try {
        const curso = await Curso.findById(req.params.id);

        if (!curso) {
            return res.status(404).json({
                success: false,
                message: 'Curso no encontrado',
                error: 'No existe un curso con ese ID'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Curso obtenido exitosamente',
            data: curso
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener el curso',
            error: error.message
        });
    }
};

/**
 * Actualizar un curso
 */
exports.actualizarCurso = async (req, res) => {
    try {
        // Eliminar campos que no deben ser actualizados
        delete req.body.fecha_creacion;
        delete req.body.estudiantes_inscritos;
        
        // Permitir actualización parcial sin validación estricta
        const curso = await Curso.findByIdAndUpdate(
            req.params.id, 
            { ...req.body, fecha_actualizacion: new Date() },
            { new: true, runValidators: false } // Desactivar validadores para permitir actualizaciones parciales
        );

        if (!curso) {
            return res.status(404).json({
                success: false,
                message: 'Curso no encontrado',
                error: 'No existe un curso con ese ID para actualizar'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Curso actualizado exitosamente',
            data: curso
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error al actualizar el curso',
            error: error.message
        });
    }
};

/**
 * Eliminar un curso
 */
exports.eliminarCurso = async (req, res) => {
    try {
        const curso = await Curso.findByIdAndDelete(req.params.id);

        if (!curso) {
            return res.status(404).json({
                success: false,
                message: 'Curso no encontrado',
                error: 'No existe un curso con ese ID para eliminar'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Curso eliminado exitosamente',
            data: curso
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al eliminar el curso',
            error: error.message
        });
    }
};