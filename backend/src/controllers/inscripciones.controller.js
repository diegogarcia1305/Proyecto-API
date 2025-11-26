const Inscripcion = require('../models/Inscripcion.model');
const Curso = require('../models/Curso.model');

// Inscribir usuario a un curso
exports.inscribirse = async (req, res) => {
    try {
        const { usuario_id, curso_id } = req.body;

        if (!usuario_id || !curso_id) {
            return res.status(400).json({
                success: false,
                message: 'usuario_id y curso_id son requeridos'
            });
        }

        // Verificar que el curso existe
        const curso = await Curso.findById(curso_id);
        if (!curso) {
            return res.status(404).json({
                success: false,
                message: 'Curso no encontrado'
            });
        }

        // Verificar si ya esta inscrito
        const yaInscrito = await Inscripcion.findOne({
            usuario_id,
            curso_id
        });

        if (yaInscrito) {
            return res.status(400).json({
                success: false,
                message: 'Ya estas inscrito en este curso'
            });
        }

        // Crear inscripcion
        const inscripcion = new Inscripcion({
            usuario_id,
            curso_id,
            estado: 'activo',
            progreso: 0
        });

        await inscripcion.save();

        res.status(201).json({
            success: true,
            message: 'Inscripcion realizada exitosamente',
            data: inscripcion
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al inscribirse',
            error: error.message
        });
    }
};

// Obtener cursos en los que esta inscrito el usuario
exports.misCursos = async (req, res) => {
    try {
        const { usuario_id } = req.params;

        const inscripciones = await Inscripcion.find({
            usuario_id,
            estado: 'activo'
        }).populate('curso_id').select('-lecciones_completadas');

        res.status(200).json({
            success: true,
            message: 'Cursos del usuario obtenidos',
            data: inscripciones
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener cursos',
            error: error.message
        });
    }
};

// Verificar si usuario esta inscrito en un curso
exports.estaInscrito = async (req, res) => {
    try {
        const { usuario_id, curso_id } = req.params;

        const inscripcion = await Inscripcion.findOne({
            usuario_id,
            curso_id
        });

        res.status(200).json({
            success: true,
            estaInscrito: !!inscripcion,
            data: inscripcion
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al verificar inscripcion',
            error: error.message
        });
    }
};

// Marcar leccion como completada
exports.marcarLeccionCompletada = async (req, res) => {
    try {
        const { usuario_id, curso_id, leccion_id } = req.body;

        const inscripcion = await Inscripcion.findOneAndUpdate(
            { usuario_id, curso_id },
            {
                $push: {
                    lecciones_completadas: {
                        leccion_id,
                        fecha_completada: new Date()
                    }
                }
            },
            { new: true }
        );

        if (!inscripcion) {
            return res.status(404).json({
                success: false,
                message: 'Inscripcion no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Leccion marcada como completada',
            data: inscripcion
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al marcar leccion',
            error: error.message
        });
    }
};

// Cancelar inscripcion
exports.cancelarInscripcion = async (req, res) => {
    try {
        const { usuario_id, curso_id } = req.body;

        const inscripcion = await Inscripcion.findOneAndUpdate(
            { usuario_id, curso_id },
            { estado: 'cancelado' },
            { new: true }
        );

        if (!inscripcion) {
            return res.status(404).json({
                success: false,
                message: 'Inscripcion no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Inscripcion cancelada',
            data: inscripcion
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al cancelar inscripcion',
            error: error.message
        });
    }
};
