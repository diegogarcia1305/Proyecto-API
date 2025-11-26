# AULAX LMS - Sistema de Gestión de Cursos

Proyecto Full-Stack con Backend en Node.js/Express y Frontend en Angular.

## 📁 Estructura del Proyecto

```
Proyecto-API/
├── backend/                   # Servidor Node.js + Express + MongoDB
│   ├── src/
│   │   ├── index.js          # Punto de entrada del servidor
│   │   ├── config/           # Configuración (base de datos, variables)
│   │   ├── controllers/      # Lógica de negocio (Cursos, Usuarios, Lecciones)
│   │   ├── models/           # Esquemas Mongoose
│   │   ├── routes/           # Definición de rutas API
│   │   └── middleware/       # Middlewares (validación, manejo de errores)
│   ├── .env                  # Variables de entorno
│   ├── package.json          # Dependencias del backend
│   └── README.md             # Instrucciones del backend
│
├── frontend/                  # Aplicación Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/   # Componentes (Cursos, Usuarios, Lecciones)
│   │   │   ├── services/     # Servicios HTTP
│   │   │   └── interceptors/ # Interceptores de errores
│   │   ├── environments/     # Configuración de ambientes
│   │   ├── index.html        # Página principal
│   │   ├── main.ts           # Bootstrap de Angular
│   │   └── styles.css        # Estilos globales
│   ├── package.json          # Dependencias del frontend
│   ├── proxy.conf.json       # Proxy para desarrollo
│   ├── angular.json          # Configuración de Angular CLI
│   ├── tsconfig.json         # Configuración de TypeScript
│   └── README.md             # Instrucciones del frontend
│
└── README.md                  # Este archivo
```

## 🚀 Inicio Rápido

### Prerequisitos
- Node.js 18+ 
- MongoDB (conexión remota o local)
- Angular CLI (opcional pero recomendado)

### Instalación

**1. Backend**
```bash
cd backend
npm install
npm run dev
# Accesible en http://localhost:3000
```

**2. Frontend** (en otra terminal)
```bash
cd frontend
npm install
npm start
# Se abrirá automáticamente en http://localhost:4200
```

### Con Proxy (Una sola terminal)
```bash
cd frontend
npm run serve:proxy
# Las peticiones a /api se redirigen automáticamente a http://localhost:3000
```

## 🔧 Configuración

### Backend (.env)
```
PORT=3000
DB_URL=mongodb+srv://usuario:contraseña@cluster.mongodb.net/aulax
FRONTEND_URL=http://localhost:4200
DEBUG=true
```

## 📚 Funcionalidades

✅ Gestión de Cursos (CRUD)  
✅ Gestión de Usuarios (CRUD)  
✅ Gestión de Lecciones (CRUD)  
✅ Asignación de roles (estudiante, instructor, admin)  
✅ Asociación de lecciones a cursos  
✅ Manejo de errores centralizado  

## 📖 Documentación

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)

## 🛠️ Tecnologías

**Backend:**
- Node.js
- Express.js
- MongoDB + Mongoose
- Dotenv, CORS, Body-parser

**Frontend:**
- Angular 17
- TypeScript
- RxJS
- Bootstrap 5

## 🏗️ Arquitectura del Sistema

### **Estructura de Funcionamiento**

```
┌─────────────────────────────────────────────────────────────┐
│                    NAVEGADOR DEL USUARIO                     │
│              (http://localhost:4200)                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │           APLICACIÓN ANGULAR (Frontend)              │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │ Componentes:                                 │   │   │
│  │  │ - Login/Registro                             │   │   │
│  │  │ - Dashboard (Navegación principal)           │   │   │
│  │  │ - Cursos (Vista estudiante/instructor)       │   │   │
│  │  │ - Lecciones (Contenido de cursos)            │   │   │
│  │  │ - Usuarios (Admin)                           │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │ Servicios HTTP (api.service.ts)              │   │   │
│  │  │ Interceptores:                               │   │   │
│  │  │ - AuthInterceptor (añade rol en headers)     │   │   │
│  │  │ - ErrorInterceptor (maneja errores)          │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
│                         ↓↑ HTTP/REST                        │
│                    (localhost:3000)                         │
└─────────────────────────────────────────────────────────────┘
                            ↓↑
┌─────────────────────────────────────────────────────────────┐
│                  NODE.JS SERVER (Backend)                    │
│              (http://localhost:3000)                        │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Rutas API (/api):                                  │   │
│  │ ├─ /usuarios (registro, login, CRUD)             │   │
│  │ ├─ /cursos (crear, editar, eliminar cursos)      │   │
│  │ ├─ /lecciones (crear, editar lecciones)          │   │
│  │ └─ /inscripciones (enrolled students)             │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Middleware:                                         │   │
│  │ ├─ authMiddleware (verifica rol del usuario)      │   │
│  │ ├─ validationHandler (valida campos)              │   │
│  │ └─ Error handler (respuestas consistentes)        │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Controladores (Lógica de negocio):                 │   │
│  │ ├─ usuariosController                             │   │
│  │ ├─ cursosController                               │   │
│  │ ├─ leccionesController                            │   │
│  │ └─ inscripcionesController                        │   │
│  └─────────────────────────────────────────────────────┘   │
│                         ↓↑ Mongoose                         │
└─────────────────────────────────────────────────────────────┘
                            ↓↑
┌─────────────────────────────────────────────────────────────┐
│                    MONGODB (Base de Datos)                   │
│                  (Atlas Cloud Service)                      │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Colecciones:                                        │   │
│  │ ├─ usuarios (email, password, rol)               │   │
│  │ ├─ cursos (nombre, descripción, instructor)      │   │
│  │ ├─ lecciones (titulo, contenido, curso_id)       │   │
│  │ └─ inscripciones (usuario_id, curso_id, estado)  │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Funcionamiento

### **1. INICIO DE SESIÓN**
```
┌─────────────────────────────────────────────┐
│ Usuario llega a http://localhost:4200       │
│ Ve: Formulario de Login/Registro            │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│ Usuario rellena datos y hace click           │
│ en "Registrarse" o "Iniciar Sesión"        │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│ Frontend envía POST a:                       │
│ - /api/usuarios (registro nuevo usuario)    │
│ - /api/usuarios/auth/login (verificar)      │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│ Backend:                                     │
│ 1. Valida campos (email único, password 6+) │
│ 2. Verifica credenciales en MongoDB         │
│ 3. Retorna datos del usuario o error        │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│ Frontend guarda en localStorage:             │
│ - userEmail, userRole, userId, isLoggedIn   │
│ → Redirige al Dashboard                     │
└─────────────────────────────────────────────┘
```

### **2. DASHBOARD (Menú Principal)**
```
┌────────────────────────────────────────────┐
│ Dashboard carga y muestra sidebar con       │
│ opciones según ROL del usuario:             │
├────────────────────────────────────────────┤
│ ESTUDIANTE:           │ INSTRUCTOR:  │ ADMIN:     │
│ • Ver Cursos          │ • Cursos      │ • Cursos   │
│ • Mis Cursos          │ • Lecciones   │ • Lecciones│
│ • Lecciones           │ • Perfil      │ • Usuarios │
│ • Perfil              │              │ • Perfil   │
└────────────────────────────────────────────┘
```

### **3. GESTIÓN DE CURSOS**

#### **Como ESTUDIANTE:**
```
┌──────────────────────────────────────┐
│ 1. Ve lista de "Cursos Disponibles"  │
│    (todos los cursos del sistema)    │
├──────────────────────────────────────┤
│ 2. Cada curso muestra:                │
│    - Nombre, descripción, precio      │
│    - Instructor, nivel, duración      │
├──────────────────────────────────────┤
│ 3. Hace click en "Inscribirse"       │
│    ↓                                  │
│    POST /api/inscripciones/inscribirse│
│    {usuario_id, curso_id}             │
├──────────────────────────────────────┤
│ 4. Backend crea registro en BD        │
│    → Ahora aparece en "Mis Cursos"    │
├──────────────────────────────────────┤
│ 5. Click en curso inscrito            │
│    → Ve "Ver Lecciones"               │
│    → Accede al contenido del curso    │
└──────────────────────────────────────┘
```

#### **Como INSTRUCTOR:**
```
┌──────────────────────────────────────┐
│ 1. Click en "+ Crear Nuevo Curso"    │
├──────────────────────────────────────┤
│ 2. Rellena formulario:                │
│    - Nombre (3-100 caracteres)        │
│    - Descripción (5+ caracteres)      │
│    - Precio, Nivel, Duración          │
├──────────────────────────────────────┤
│ 3. Backend:                            │
│    - Verifica rol = instructor/admin  │
│    - Valida campos requeridos         │
│    - Crea curso en MongoDB            │
│    - Asigna instructor = su email     │
├──────────────────────────────────────┤
│ 4. Curso aparece en lista             │
│    - Puede editarlo o borrarlo        │
│    - Solo él puede modificarlo        │
└──────────────────────────────────────┘
```

### **4. GESTIÓN DE LECCIONES**

#### **Flujo Instructor creando lección:**
```
┌──────────────────────────────────────────┐
│ 1. Selecciona un curso del selector      │
│ 2. Click "+ Nueva Lección"               │
├──────────────────────────────────────────┤
│ 3. Rellena datos:                         │
│    - Título (3-100 caracteres)           │
│    - Contenido (5+ caracteres)           │
│    - URL Video (opcional)                │
│    - Materiales (opcional)               │
├──────────────────────────────────────────┤
│ 4. Backend:                               │
│    - Verifica instructor/admin           │
│    - Crea lección en MongoDB             │
│    - La vincula al curso (curso_id)      │
├──────────────────────────────────────────┤
│ 5. Lección aparece:                       │
│    - En lista de lecciones del curso     │
│    - Visible para estudiantes inscritos  │
└──────────────────────────────────────────┘
```

#### **Flujo Estudiante viendo lección:**
```
┌──────────────────────────────────────────┐
│ 1. En "Mis Cursos", click "Ver Lecciones"│
├──────────────────────────────────────────┤
│ 2. Ve todas las lecciones del curso:      │
│    - Título y contenido completo         │
│    - Duración                             │
│    - Botones para videos/materiales       │
├──────────────────────────────────────────┤
│ 3. Backend en background:                 │
│    - Verifica que estudiante esté inscrito│
│    - GET /api/lecciones/curso/{id}       │
│    - Retorna lecciones del curso         │
├──────────────────────────────────────────┤
│ 4. Puede acceder a:                       │
│    - Videos (enlace externo)              │
│    - Materiales (PDF, documentos)        │
└──────────────────────────────────────────┘
```

---

## 🔐 Sistema de Roles y Permisos

| Acción | Estudiante | Instructor | Admin |
|--------|-----------|-----------|-------|
| Ver cursos disponibles | ✅ | ✅ | ✅ |
| Inscribirse a cursos | ✅ | ❌ | ❌ |
| Ver mis cursos | ✅ | ❌ | ❌ |
| Ver lecciones del curso | ✅ | ✅ | ✅ |
| Crear cursos | ❌ | ✅ | ✅ |
| Editar sus cursos | ❌ | ✅ (suyos) | ✅ (todos) |
| Eliminar cursos | ❌ | ❌ | ✅ |
| Crear lecciones | ❌ | ✅ | ✅ |
| Editar lecciones | ❌ | ✅ | ✅ |
| Eliminar lecciones | ❌ | ❌ | ✅ |
| Ver usuarios | ❌ | ❌ | ✅ |

---

## 🔌 Cómo se Comunican Backend y Frontend

### **1. Autenticación (AuthInterceptor)**
```typescript
// Cada petición HTTP automáticamente incluye:
Headers: {
  'x-rol': localStorage.getItem('userRole')  // Ej: 'instructor'
}

Backend verifica este header y:
✅ Si rol = instructor → permite crear cursos
❌ Si rol = estudiante → rechaza crear cursos
```

### **2. Flujo de una Petición**
```
Frontend:
  this.apiService.createCurso(datos)
           ↓
  HTTP POST /api/cursos + headers + datos
           ↓
Backend (Express):
  Route: POST /api/cursos
           ↓
  Middleware: verificarInstructorOAdmin (valida rol)
           ↓
  Middleware: validateRequiredFields (valida campos)
           ↓
  Controller: crearCurso()
           ↓
  Model: Curso.save() a MongoDB
           ↓
  Response: {success, message, data}
           ↓
Frontend:
  Recibe respuesta
  → Actualiza lista de cursos
  → Muestra mensaje de éxito
```

### **3. LocalStorage (Gestión de Sesión)**
```javascript
// Frontend almacena después de login exitoso:
localStorage.setItem('isLoggedIn', 'true');
localStorage.setItem('userEmail', 'usuario@email.com');
localStorage.setItem('userRole', 'instructor');
localStorage.setItem('userId', '507f1f77bcf86cd799439011');

// En cada recarga:
- Verifica isLoggedIn
- Si false → muestra Login
- Si true → muestra Dashboard
```

---

## 📡 Endpoints API Principales

### **Usuarios**
```
POST   /api/usuarios                 Registrar nuevo usuario
POST   /api/usuarios/auth/login      Iniciar sesión
GET    /api/usuarios                 Obtener todos los usuarios (admin)
GET    /api/usuarios/:id             Obtener usuario por ID
PUT    /api/usuarios/:id             Actualizar usuario
DELETE /api/usuarios/:id             Eliminar usuario
```

### **Cursos**
```
GET    /api/cursos                   Obtener todos los cursos
POST   /api/cursos                   Crear curso (instructor/admin)
GET    /api/cursos/:id               Obtener curso por ID
PUT    /api/cursos/:id               Actualizar curso (instructor/admin)
DELETE /api/cursos/:id               Eliminar curso (admin)
```

### **Lecciones**
```
GET    /api/lecciones                Obtener todas las lecciones
POST   /api/lecciones                Crear lección (instructor/admin)
GET    /api/lecciones/:id            Obtener lección por ID
GET    /api/lecciones/curso/:id      Obtener lecciones de un curso
PUT    /api/lecciones/:id            Actualizar lección (instructor/admin)
DELETE /api/lecciones/:id            Eliminar lección (admin)
```

### **Inscripciones**
```
POST   /api/inscripciones/inscribirse    Inscribirse a un curso
GET    /api/inscripciones/mis-cursos/:id Ver mis cursos (estudiante)
GET    /api/inscripciones/verificar/:uid/:cid  ¿Estoy inscrito?
POST   /api/inscripciones/cancelar       Cancelar inscripción
POST   /api/inscripciones/leccion-completada   Marcar leccion completada
```

---

## 🎯 Ejemplo Real de Flujo Completo

### **Caso: Estudiante inscribirse a un curso**

**Paso 1: Frontend (Angular)**
```typescript
// Usuario hace click en "Inscribirse"
inscribirse(cursoId) {
  // 1. Obtiene su ID del localStorage
  const usuarioId = localStorage.getItem('userId');
  
  // 2. Llama al servicio
  this.apiService.inscribirse(usuarioId, cursoId).subscribe(
    response => {
      // 3. Éxito: muestra mensaje y recarga lista
      this.mensaje = 'Inscripción exitosa';
      this.cargarMisCursos();
    },
    error => {
      this.error = 'Error: ' + error.message;
    }
  );
}
```

**Paso 2: HTTP Request**
```
POST /api/inscripciones/inscribirse
Headers:
  x-rol: 'estudiante'
Body:
  {
    "usuario_id": "507f1f77bcf86cd799439011",
    "curso_id": "507f1f77bcf86cd799439012"
  }
```

**Paso 3: Backend (Node.js)**
```javascript
// 1. Middleware verifica rol
if (rol !== 'estudiante') → rechaza

// 2. Controlador recibe datos
const { usuario_id, curso_id } = req.body;

// 3. Verifica que curso existe
const curso = await Curso.findById(curso_id);

// 4. Verifica que no esté ya inscrito
const yaInscrito = await Inscripcion.findOne({ usuario_id, curso_id });

// 5. Si todo está bien, crea registro
const inscripcion = new Inscripcion({
  usuario_id,
  curso_id,
  estado: 'activo',
  progreso: 0
});
await inscripcion.save();

// 6. Retorna respuesta
res.status(201).json({
  success: true,
  message: 'Inscripción realizada exitosamente',
  data: inscripcion
});
```

**Paso 4: MongoDB**
```javascript
// Se crea documento en colección "inscripciones"
{
  "_id": ObjectId("..."),
  "usuario_id": ObjectId("507f1f77bcf86cd799439011"),
  "curso_id": ObjectId("507f1f77bcf86cd799439012"),
  "estado": "activo",
  "progreso": 0,
  "lecciones_completadas": [],
  "fecha_inicio": ISODate("2025-11-26T05:10:00.000Z")
}
```

**Paso 5: Frontend (Angular)**
```typescript
// Recibe respuesta exitosa
// 1. Actualiza el mensaje
this.mensaje = 'Inscripción exitosa';

// 2. Recarga sus cursos
this.cargarMisCursos(); // GET /api/inscripciones/mis-cursos/{userId}

// 3. El botón "Inscribirse" desaparece
// 4. Aparece botón "Cancelar inscripción"

// 5. Después de 3 segundos, el mensaje desaparece
setTimeout(() => this.mensaje = '', 3000);
```

---

## 📊 Flujo de Datos Completo

```
USUARIO EN NAVEGADOR
        ↓
Angular Components (UI)
        ↓
ApiService (HTTP Client)
        ↓
AuthInterceptor (añade headers)
        ↓
HTTP Request a Backend
        ↓
Express Router (elige ruta)
        ↓
Middleware (valida rol y campos)
        ↓
Controller (lógica de negocio)
        ↓
Mongoose Model (acceso a BD)
        ↓
MongoDB (guarda/recupera datos)
        ↓
Response JSON
        ↓
Frontend recibe respuesta
        ↓
Componentes actualizan vista
        ↓
Usuario ve cambios en la UI
```

---

## ✅ Resumen Rápido

| Componente | Función | Ubicación |
|-----------|---------|-----------|
| **Frontend** | Interfaz visual, validación frontend, almacena sesión | Angular en puerto 4200 |
| **Backend** | Procesa lógica, valida datos, protege con roles | Express en puerto 3000 |
| **BD** | Almacena usuarios, cursos, lecciones, inscripciones | MongoDB Atlas |
| **AuthInterceptor** | Añade rol en cada petición | Frontend |
| **Middleware** | Verifica permisos y valida datos | Backend |
| **Controllers** | Ejecuta la lógica de negocio | Backend |
| **Models** | Definen estructura de datos | Backend + MongoDB |

---

## 📝 Endpoints Principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/cursos` | Obtener todos los cursos |
| POST | `/api/cursos` | Crear nuevo curso |
| PUT | `/api/cursos/:id` | Actualizar curso |
| DELETE | `/api/cursos/:id` | Eliminar curso |
| GET | `/api/usuarios` | Obtener todos los usuarios |
| POST | `/api/usuarios` | Crear nuevo usuario |
| GET | `/api/lecciones` | Obtener todas las lecciones |
| POST | `/api/lecciones` | Crear nueva lección |

## 🐛 Solución de Problemas

**Puerto 3000 en uso:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**MongoDB no conecta:**
- Verifica que `DB_URL` en `.env` es correcto
- Asegúrate de que la IP está en whitelist de MongoDB Atlas

**Angular no inicia:**
```bash
cd frontend
npm cache clean --force
rm -r node_modules package-lock.json
npm install
npm start
```

## 📞 Soporte

Si algo no funciona:
1. Verifica que ambos servidores estén corriendo
2. Abre la consola del navegador (F12)
3. Revisa los logs del backend en la terminal
4. Comprueba las variables de entorno

---

**Última actualización:** 25 de noviembre, 2025
