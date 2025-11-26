const mongoose = require('mongoose');
const { isEmail } = require('validator');

const UsuarioSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: [true, 'El nombre es requerido'],
        trim: true,
        minlength: [3, 'El nombre debe tener al menos 3 caracteres'],
        maxlength: [50, 'El nombre no puede exceder 50 caracteres']
    },
    email: { 
        type: String, 
        required: [true, 'El email es requerido'],
        unique: true, 
        lowercase: true,
        validate: [isEmail, 'Por favor ingresa un email válido']
    },
    password: { 
        type: String, 
        required: [true, 'La contraseña es requerida'],
        minlength: [6, 'La contraseña debe tener al menos 6 caracteres'],
        select: false // No retornar por defecto
    },
    rol: { 
        type: String, 
        enum: {
            values: ['estudiante', 'instructor', 'admin'],
            message: 'El rol debe ser: estudiante, instructor o admin'
        },
        default: 'estudiante' 
    },
    telefono: {
        type: String,
        default: ''
    },
    fecha_registro: { 
        type: Date, 
        default: Date.now 
    },
    fecha_actualizacion: {
        type: Date,
        default: Date.now
    },
    activo: {
        type: Boolean,
        default: true
    }
});

// Índices
UsuarioSchema.index({ rol: 1 });

// Método para comparar contraseñas
UsuarioSchema.methods.compararPassword = async function(passwordIngresada) {
    // Por ahora comparación simple (en producción usar bcrypt)
    return this.password === passwordIngresada;
};

module.exports = mongoose.model('Usuario', UsuarioSchema);