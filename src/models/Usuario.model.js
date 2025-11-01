const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    rol: { type: String, enum: ['Estudiante', 'Instructor', 'Administrador'], default: 'Estudiante' },
    fecha_registro: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Usuario', UsuarioSchema);