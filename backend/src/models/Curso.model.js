const mongoose = require('mongoose');

const CursoSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: [true, 'El nombre del curso es requerido'],
        trim: true,
        minlength: [3, 'El nombre debe tener al menos 3 caracteres'],
        maxlength: [100, 'El nombre no puede exceder 100 caracteres']
    },
    descripcion_corta: { 
        type: String, 
        required: [true, 'La descripción corta es requerida'],
        minlength: [5, 'La descripción debe tener al menos 5 caracteres'],
        maxlength: [500, 'La descripción no puede exceder 500 caracteres']
    },
    descripcion_larga: {
        type: String,
        default: '',
        maxlength: [2000, 'La descripción larga no puede exceder 2000 caracteres']
    },
    instructor: { 
        type: String, 
        required: [true, 'El instructor es requerido'],
        minlength: [3, 'El nombre del instructor debe tener al menos 3 caracteres']
    },
    precio: { 
        type: Number, 
        required: [true, 'El precio es requerido'],
        min: [0, 'El precio no puede ser negativo'],
        max: [999999, 'El precio no puede exceder 999999']
    },
    nivel: {
        type: String,
        default: 'Básico',
        enum: ['Básico', 'Intermedio', 'Avanzado']
    },
    duracion_horas: {
        type: Number,
        min: [1, 'La duración debe ser al menos 1 hora'],
        default: 1
    },
    estudiantes_inscritos: {
        type: Number,
        default: 0,
        min: 0
    },
    estado: {
        type: String,
        default: 'activo',
        enum: ['activo', 'inactivo', 'suspendido']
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

// Índices para mejorar búsquedas
CursoSchema.index({ instructor: 1 });

// Middleware para actualizar fecha de actualización
CursoSchema.pre('findByIdAndUpdate', function() {
    this.update({}, { $set: { fecha_actualizacion: new Date() } });
});

module.exports = mongoose.model('Curso', CursoSchema);