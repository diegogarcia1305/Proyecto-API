const Leccion = require('../models/Leccion.model');

exports.crearLeccion = async (req, res) => {
    try { const nuevaLeccion = new Leccion(req.body); const leccionGuardada = await nuevaLeccion.save(); res.status(201).json(leccionGuardada); } 
    catch (error) { res.status(400).json({ msg: 'Error al crear la lección', error: error.message }); }
};
exports.obtenerLecciones = async (req, res) => {
    try { const lecciones = await Leccion.find().sort({ orden: 1 }); res.status(200).json(lecciones); } 
    catch (error) { res.status(500).json({ msg: 'Error al obtener las lecciones', error: error.message }); }
};
exports.actualizarLeccion = async (req, res) => {
    try { const leccion = await Leccion.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!leccion) { return res.status(404).json({ msg: 'Lección no encontrada para actualizar' }); } res.status(200).json(leccion); } 
    catch (error) { res.status(400).json({ msg: 'Error al actualizar la lección', error: error.message }); }
};
exports.eliminarLeccion = async (req, res) => {
    try { const leccion = await Leccion.findByIdAndDelete(req.params.id);
        if (!leccion) { return res.status(404).json({ msg: 'Lección no encontrada para eliminar' }); }
        res.status(200).json({ msg: 'Lección eliminada correctamente', leccionEliminada: leccion }); } 
    catch (error) { res.status(500).json({ msg: 'Error al eliminar la lección', error: error.message }); }
};