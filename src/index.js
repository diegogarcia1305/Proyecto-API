const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

// Carga variables de entorno del archivo .env
dotenv.config(); 

const app = express();
const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DB_URL;

// --- Conexión a MongoDB ---
mongoose.connect(DB_URL)
    .then(() => console.log('Conexión exitosa a MongoDB'))
    .catch(err => {
        console.error('Error de conexión a MongoDB:', err.message);
        process.exit(1); 
    });

// --- Middlewares ---
app.use(cors()); 
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// --- Definición de Rutas (Integración de los 3 CRUDs) ---

// Importa e integra las rutas:
const cursosRoutes = require('./routes/cursos.routes'); 
app.use('/api/cursos', cursosRoutes); 

const usuariosRoutes = require('./routes/usuarios.routes'); 
app.use('/api/usuarios', usuariosRoutes); 

const leccionesRoutes = require('./routes/lecciones.routes');
app.use('/api/lecciones', leccionesRoutes);

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.send('API de AULAX LMS funcionando. Cursos, Usuarios y Lecciones listos.');
});

// --- Inicio del Servidor ---
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
    console.log(`Endpoints disponibles: /api/cursos, /api/usuarios, /api/lecciones`);
});