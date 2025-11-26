/**
 * Archivo de configuración centralizado
 * Todas las constantes y configuraciones del proyecto
 */

require('dotenv').config();

const config = {
    // Servidor
    PORT: process.env.PORT || 3000,
    NODE_ENV: process.env.NODE_ENV || 'development',
    
    // Base de datos
    DB_URL: process.env.DB_URL,
    
    // CORS
    FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:4200',
    
    // JWT
    JWT_SECRET: process.env.JWT_SECRET || 'secret-key-development',
    JWT_EXPIRE: '7d',
    
    // Debug
    DEBUG: process.env.DEBUG === 'true',
    
    // Mensajes de respuesta
    MESSAGES: {
        SUCCESS: 'Operación exitosa',
        ERROR: 'Error en la operación',
        NOT_FOUND: 'Recurso no encontrado',
        INVALID_DATA: 'Datos inválidos',
        UNAUTHORIZED: 'No autorizado',
        SERVER_ERROR: 'Error interno del servidor'
    }
};

module.exports = config;
