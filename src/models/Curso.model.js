const mongoose = require('mongoose');

const CursoSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true, unique: true },
    descripcion_corta: { type: String, required: true },
    instructor: { type: String, required: true },
    precio: { type: Number, required: true, min: 0 },
    categoria: { type: String, default: 'General' },
    fecha_creacion: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Curso', CursoSchema);