const Leccion = require('../models/Leccion.model');
const Curso = require('../models/Curso.model');

/**
 * Crear una nueva lección
 */
exports.crearLeccion = async (req, res) => {
    try {
        // Validar que el curso exista
        const cursoExiste = await Curso.findById(req.body.curso_id);
        if (!cursoExiste) {
            return res.status(404).json({
                success: false,
                message: 'Curso no encontrado',
                error: 'El curso especificado no existe'
            });
        }

        const nuevaLeccion = new Leccion(req.body);
        const leccionGuardada = await nuevaLeccion.save();

        res.status(201).json({
            success: true,
            message: 'Lección creada exitosamente',
            data: leccionGuardada
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error al crear la lección',
            error: error.message
        });
    }
};

/**
 * Obtener todas las lecciones
 */
exports.obtenerLecciones = async (req, res) => {
    try {
        const { curso_id, activa } = req.query;
        let filtro = {};

        if (curso_id) filtro.curso_id = curso_id;
        if (activa !== undefined) filtro.activa = activa === 'true';

        const lecciones = await Leccion.find(filtro)
            .populate('curso_id', 'nombre')
            .sort({ orden: 1 });

        res.status(200).json({
            success: true,
            message: 'Lecciones obtenidas exitosamente',
            total: lecciones.length,
            data: lecciones
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener las lecciones',
            error: error.message
        });
    }
};

/**
 * Obtener una lección por ID
 */
exports.obtenerLeccionPorId = async (req, res) => {
    try {
        const leccion = await Leccion.findById(req.params.id).populate('curso_id', 'nombre');

        if (!leccion) {
            return res.status(404).json({
                success: false,
                message: 'Lección no encontrada',
                error: 'No existe una lección con ese ID'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Lección obtenida exitosamente',
            data: leccion
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener la lección',
            error: error.message
        });
    }
};

/**
 * Obtener lecciones de un curso específico
 */
exports.obtenerLeccionesPorCurso = async (req, res) => {
    try {
        const { curso_id } = req.params;

        // Validar que el curso exista
        const cursoExiste = await Curso.findById(curso_id);
        if (!cursoExiste) {
            return res.status(404).json({
                success: false,
                message: 'Curso no encontrado',
                error: 'El curso especificado no existe'
            });
        }

        const lecciones = await Leccion.find({ curso_id })
            .select('-curso_id')
            .sort({ orden: 1 });

        res.status(200).json({
            success: true,
            message: 'Lecciones del curso obtenidas exitosamente',
            total: lecciones.length,
            data: lecciones
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener las lecciones',
            error: error.message
        });
    }
};

/**
 * Actualizar una lección
 */
exports.actualizarLeccion = async (req, res) => {
    try {
        const leccion = await Leccion.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('curso_id', 'nombre');

        if (!leccion) {
            return res.status(404).json({
                success: false,
                message: 'Lección no encontrada',
                error: 'No existe una lección con ese ID para actualizar'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Lección actualizada exitosamente',
            data: leccion
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error al actualizar la lección',
            error: error.message
        });
    }
};

/**
 * Eliminar una lección
 */
exports.eliminarLeccion = async (req, res) => {
    try {
        const leccion = await Leccion.findByIdAndDelete(req.params.id);

        if (!leccion) {
            return res.status(404).json({
                success: false,
                message: 'Lección no encontrada',
                error: 'No existe una lección con ese ID para eliminar'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Lección eliminada exitosamente',
            data: leccion
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al eliminar la lección',
            error: error.message
        });
    }
};