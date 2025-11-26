/**
 * Middleware para estandarizar respuestas de la API
 * Proporciona un formato consistente para éxito y error
 */

/**
 * Respuesta exitosa
 */
const successResponse = (res, statusCode, message, data = null) => {
    res.status(statusCode).json({
        success: true,
        message: message,
        data: data
    });
};

/**
 * Respuesta de error
 */
const errorResponse = (res, statusCode, message, error = null) => {
    res.status(statusCode).json({
        success: false,
        message: message,
        error: error ? error.toString() : null
    });
};

/**
 * Middleware que añade los métodos a la respuesta
 */
const responseHandler = (req, res, next) => {
    res.success = successResponse.bind(null, res);
    res.error = errorResponse.bind(null, res);
    next();
};

module.exports = responseHandler;
