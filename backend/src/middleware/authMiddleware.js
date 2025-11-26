// Middleware de autenticacion (simple para desarrollo)
// En produccion usar JWT

exports.verificarRol = (rolesPermitidos) => {
    return (req, res, next) => {
        // Por ahora, permitir si envian el rol en el header
        const rolUsuario = req.headers['x-rol'] || 'estudiante';
        
        if (!rolesPermitidos.includes(rolUsuario)) {
            return res.status(403).json({
                success: false,
                message: 'No tienes permisos para realizar esta accion',
                error: `Se requiere uno de estos roles: ${rolesPermitidos.join(', ')}`
            });
        }
        
        req.usuario = { rol: rolUsuario };
        next();
    };
};

exports.verificarAdmin = (req, res, next) => {
    const rolUsuario = req.headers['x-rol'] || 'estudiante';
    
    if (rolUsuario !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Solo administradores pueden realizar esta accion',
            error: 'Acceso denegado'
        });
    }
    
    req.usuario = { rol: rolUsuario };
    next();
};

exports.verificarInstructorOAdmin = (req, res, next) => {
    const rolUsuario = req.headers['x-rol'] || 'estudiante';
    
    if (!['instructor', 'admin'].includes(rolUsuario)) {
        return res.status(403).json({
            success: false,
            message: 'Solo instructores y administradores pueden crear cursos',
            error: 'Acceso denegado'
        });
    }
    
    req.usuario = { rol: rolUsuario };
    next();
};
