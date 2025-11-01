const Curso = require('../models/Curso.model');

exports.crearCurso = async (req, res) => {
    try { const nuevoCurso = new Curso(req.body); const cursoGuardado = await nuevoCurso.save(); res.status(201).json(cursoGuardado); } 
    catch (error) { res.status(400).json({ msg: 'Error al crear el curso', error: error.message }); }
};
exports.obtenerCursos = async (req, res) => {
    try { const cursos = await Curso.find().sort({ fecha_creacion: -1 }); res.status(200).json(cursos); } 
    catch (error) { res.status(500).json({ msg: 'Error al obtener los cursos', error: error.message }); }
};
exports.actualizarCurso = async (req, res) => {
    try { const curso = await Curso.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!curso) { return res.status(404).json({ msg: 'Curso no encontrado para actualizar' }); } res.status(200).json(curso); } 
    catch (error) { res.status(400).json({ msg: 'Error al actualizar el curso', error: error.message }); }
};
exports.eliminarCurso = async (req, res) => {
    try { const curso = await Curso.findByIdAndDelete(req.params.id);
        if (!curso) { return res.status(404).json({ msg: 'Curso no encontrado para eliminar' }); }
        res.status(200).json({ msg: 'Curso eliminado correctamente', cursoEliminado: curso }); } 
    catch (error) { res.status(500).json({ msg: 'Error al eliminar el curso', error: error.message }); }
};