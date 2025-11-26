const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:4200',
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Conexión MongoDB
mongoose.connect(process.env.DB_URL)
    .then(() => console.log('✓ MongoDB conectado'))
    .catch(err => {
        console.error('✗ Error MongoDB:', err.message);
        process.exit(1);
    });

// Importar rutas
const cursosRoutes = require('./routes/cursos.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const leccionesRoutes = require('./routes/lecciones.routes');
const inscripcionesRoutes = require('./routes/inscripciones.routes');

// Rutas
app.get('/', (req, res) => {
    res.json({ message: 'API AULAX LMS' });
});

app.use('/api/cursos', cursosRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/lecciones', leccionesRoutes);
app.use('/api/inscripciones', inscripcionesRoutes);

// 404
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Ruta no encontrada' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ success: false, message: 'Error interno' });
});

// Iniciar
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✓ Servidor en http://localhost:${PORT}`);
});

