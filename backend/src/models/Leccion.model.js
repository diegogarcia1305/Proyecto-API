const mongoose = require('mongoose');

const LeccionSchema = new mongoose.Schema({
    titulo: { 
        type: String, 
        required: [true, 'El título de la lección es requerido'],
        trim: true,
        minlength: [3, 'El título debe tener al menos 3 caracteres'],
        maxlength: [100, 'El título no puede exceder 100 caracteres']
    },
    contenido: {
        type: String,
        required: [true, 'El contenido es requerido'],
        minlength: [5, 'El contenido debe tener al menos 5 caracteres'],
        maxlength: [2000, 'El contenido no puede exceder 2000 caracteres']
    },
    curso_id: { 
        type: mongoose.Schema.Types.ObjectId, 
        required: [true, 'El ID del curso es requerido'],
        ref: 'Curso'
    },
    video_url: {
        type: String,
        default: ''
    },
    materiales: {
        type: String,
        default: ''
    },
    duracion_minutos: { 
        type: Number, 
        min: [1, 'La duración debe ser al menos 1 minuto'],
        default: 5
    },
    orden: { 
        type: Number,
        default: 1,
        min: [1, 'El orden debe ser mayor a 0']
    },
    activa: {
        type: Boolean,
        default: true
    },
    fecha_creacion: {
        type: Date,
        default: Date.now
    },
    fecha_actualizacion: {
        type: Date,
        default: Date.now
    }
});

// Índices
LeccionSchema.index({ curso_id: 1, orden: 1 });

module.exports = mongoose.model('Leccion', LeccionSchema);