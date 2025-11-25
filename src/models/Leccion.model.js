const mongoose = require('mongoose');

const LeccionSchema = new mongoose.Schema({
    titulo: { type: String, required: true, trim: true },
    curso_id: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Curso' },
    tipo_contenido: { type: String, enum: ['Video', 'Lectura', 'Quiz'], default: 'Lectura' },
    duracion_minutos: { type: Number, min: 1 },
    orden: { type: Number, required: true },
});

module.exports = mongoose.model('Leccion', LeccionSchema);