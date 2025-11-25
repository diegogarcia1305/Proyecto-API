const Usuario = require('../models/Usuario.model');

exports.crearUsuario = async (req, res) => {
    try { const nuevoUsuario = new Usuario(req.body); const usuarioGuardado = await nuevoUsuario.save(); res.status(201).json(usuarioGuardado); } 
    catch (error) { res.status(400).json({ msg: 'Error al crear el usuario', error: error.message }); }
};
exports.obtenerUsuarios = async (req, res) => {
    try { const usuarios = await Usuario.find().select('-password').sort({ fecha_registro: 1 }); res.status(200).json(usuarios); } 
    catch (error) { res.status(500).json({ msg: 'Error al obtener los usuarios', error: error.message }); }
};
exports.actualizarUsuario = async (req, res) => {
    try { const usuario = await Usuario.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).select('-password');
        if (!usuario) { return res.status(404).json({ msg: 'Usuario no encontrado para actualizar' }); } res.status(200).json(usuario); } 
    catch (error) { res.status(400).json({ msg: 'Error al actualizar el usuario', error: error.message }); }
};
exports.eliminarUsuario = async (req, res) => {
    try { const usuario = await Usuario.findByIdAndDelete(req.params.id).select('-password');
        if (!usuario) { return res.status(404).json({ msg: 'Usuario no encontrado para eliminar' }); }
        res.status(200).json({ msg: 'Usuario eliminado correctamente', usuarioEliminado: usuario }); } 
    catch (error) { res.status(500).json({ msg: 'Error al eliminar el usuario', error: error.message }); }
};