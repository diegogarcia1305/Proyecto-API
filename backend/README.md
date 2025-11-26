# Backend - AULAX LMS

Servidor API REST con Node.js, Express y MongoDB.

## 📁 Estructura

```
backend/
├── src/
│   ├── index.js                    # Servidor principal
│   ├── config/
│   │   └── config.js               # Configuración y conexión BD
│   ├── controllers/
│   │   ├── cursos.controller.js    # Lógica de cursos
│   │   ├── lecciones.controller.js # Lógica de lecciones
│   │   └── usuarios.controller.js  # Lógica de usuarios
│   ├── models/
│   │   ├── Curso.model.js          # Esquema Curso
│   │   ├── Leccion.model.js        # Esquema Lección
│   │   └── Usuario.model.js        # Esquema Usuario
│   ├── routes/
│   │   ├── cursos.routes.js        # Rutas de cursos
│   │   ├── lecciones.routes.js     # Rutas de lecciones
│   │   └── usuarios.routes.js      # Rutas de usuarios
│   └── middleware/
│       ├── responseHandler.js      # Manejador de respuestas
│       └── validationHandler.js    # Validaciones
├── .env                            # Variables de entorno
├── package.json                    # Dependencias
└── README.md                       # Este archivo
```

## 🚀 Instalación y Ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar .env
Crea o edita `.env` con:
```
PORT=3000
DB_URL=mongodb+srv://usuario:contraseña@cluster.mongodb.net/aulax?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:4200
DEBUG=true
```

### 3. Ejecutar

**Desarrollo (con nodemon):**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📚 Endpoints

### Cursos
```
GET    /api/cursos           # Obtener todos
GET    /api/cursos/:id       # Obtener por ID
POST   /api/cursos           # Crear
PUT    /api/cursos/:id       # Actualizar
DELETE /api/cursos/:id       # Eliminar
```

### Usuarios
```
GET    /api/usuarios         # Obtener todos
GET    /api/usuarios/:id     # Obtener por ID
POST   /api/usuarios         # Crear
PUT    /api/usuarios/:id     # Actualizar
DELETE /api/usuarios/:id     # Eliminar
```

### Lecciones
```
GET    /api/lecciones                # Obtener todas
GET    /api/lecciones/:id            # Obtener por ID
GET    /api/lecciones/curso/:cursoId # Obtener por curso
POST   /api/lecciones                # Crear
PUT    /api/lecciones/:id            # Actualizar
DELETE /api/lecciones/:id            # Eliminar
```

## 📝 Modelos

### Curso
```javascript
{
  _id: ObjectId,
  nombre: String,
  descripcion_corta: String,
  instructor: String,
  precio: Number,
  categoria: String (opcional),
  nivel: String (opcional),
  duracion_horas: Number (opcional),
  createdAt: Date,
  updatedAt: Date
}
```

### Usuario
```javascript
{
  _id: ObjectId,
  nombre: String,
  email: String,
  contraseña: String (hash),
  rol: Enum ['estudiante', 'instructor', 'admin'],
  createdAt: Date,
  updatedAt: Date
}
```

### Lección
```javascript
{
  _id: ObjectId,
  titulo: String,
  contenido: String,
  curso_id: ObjectId (ref: Curso),
  video_url: String (opcional),
  materiales: String (opcional),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 Ejemplo de Llamada API

```bash
# Obtener todos los cursos
curl http://localhost:3000/api/cursos

# Crear nuevo curso
curl -X POST http://localhost:3000/api/cursos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "JavaScript Avanzado",
    "descripcion_corta": "Aprende JS moderno",
    "instructor": "Juan Pérez",
    "precio": 49.99
  }'

# Actualizar curso
curl -X PUT http://localhost:3000/api/cursos/671a2b3c4d5e6f7g8h9i0j1k \
  -H "Content-Type: application/json" \
  -d '{"nombre": "JavaScript Pro"}'

# Eliminar curso
curl -X DELETE http://localhost:3000/api/cursos/671a2b3c4d5e6f7g8h9i0j1k
```

## 🛠️ Dependencias

- **express** - Framework web
- **mongoose** - ODM para MongoDB
- **cors** - Manejo de CORS
- **body-parser** - Parseo de JSON
- **dotenv** - Variables de entorno
- **validator** - Validación de datos
- **nodemon** (dev) - Reinicio automático

## 🐛 Solución de Problemas

**Error: MongoDB no conecta**
```
1. Verifica que DB_URL es correcto
2. Asegúrate que tu IP está en whitelist de MongoDB Atlas
3. Revisa la contraseña no tiene caracteres especiales sin escape
```

**Error: CORS bloqueado**
```
1. Verifica que FRONTEND_URL en .env es correcto
2. Asegúrate que el frontend está corriendo en ese puerto
```

**Puerto 3000 en uso (Windows):**
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## 📚 Características

✅ Gestión completa CRUD  
✅ Validación de datos  
✅ Manejo centralizado de errores  
✅ CORS habilitado  
✅ Middleware de validación  

---

**Última actualización:** 25 de noviembre, 2025
