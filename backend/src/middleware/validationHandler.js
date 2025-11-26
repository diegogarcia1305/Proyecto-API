/**
 * Middleware para validación de datos
 * Verifica que los datos necesarios estén presentes
 */

/**
 * Valida que los campos requeridos estén presentes
 */
const validateRequiredFields = (requiredFields) => {
    return (req, res, next) => {
        const { body } = req;
        const missingFields = [];

        requiredFields.forEach(field => {
            if (!body[field] || (typeof body[field] === 'string' && body[field].trim() === '')) {
                missingFields.push(field);
            }
        });

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Campos requeridos faltantes',
                missingFields: missingFields
            });
        }

        next();
    };
};

/**
 * Valida que el ID sea un ObjectId válido de MongoDB
 */
const validateMongoId = (req, res, next) => {
    const { id } = req.params;
    
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({
            success: false,
            message: 'ID inválido',
            error: 'El ID debe ser un ObjectId válido de MongoDB'
        });
    }

    next();
};

module.exports = {
    validateRequiredFields,
    validateMongoId
};
