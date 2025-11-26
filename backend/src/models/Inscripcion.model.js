const mongoose = require('mongoose');

const InscripcionSchema = new mongoose.Schema({
    usuario_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    curso_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Curso',
        required: true
    },
    estado: {
        type: String,
        enum: ['activo', 'completado', 'cancelado'],
        default: 'activo'
    },
    progreso: {
        type: Number,
        default: 0, // Porcentaje de lecciones completadas
        min: 0,
        max: 100
    },
    fecha_inscripcion: {
        type: Date,
        default: Date.now
    },
    fecha_completacion: {
        type: Date,
        default: null
    },
    lecciones_completadas: [{
        leccion_id: mongoose.Schema.Types.ObjectId,
        fecha_completada: Date
    }]
});

// Indice unico: un usuario solo puede inscribirse una vez por curso
InscripcionSchema.index({ usuario_id: 1, curso_id: 1 }, { unique: true });

module.exports = mongoose.model('Inscripcion', InscripcionSchema);
