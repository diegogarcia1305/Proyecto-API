# Frontend - AULAX LMS

Aplicación Angular 17 para la gestión de cursos, usuarios y lecciones.

## 📁 Estructura

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── cursos/
│   │   │   │   ├── cursos.component.ts       # Lógica
│   │   │   │   ├── cursos.component.html     # Template
│   │   │   │   └── cursos.component.css      # Estilos
│   │   │   ├── usuarios/
│   │   │   │   ├── usuarios.component.ts
│   │   │   │   ├── usuarios.component.html
│   │   │   │   └── usuarios.component.css
│   │   │   └── lecciones/
│   │   │       ├── lecciones.component.ts
│   │   │       ├── lecciones.component.html
│   │   │       └── lecciones.component.css
│   │   ├── services/
│   │   │   └── api.service.ts                # Servicio HTTP
│   │   ├── interceptors/
│   │   │   └── error.interceptor.ts          # Manejo de errores
│   │   ├── app.component.ts                  # Componente raíz
│   │   ├── app.component.html
│   │   ├── app.component.css
│   │   ├── app.module.ts                     # Módulo principal
│   │   └── app.config.ts                     # Configuración
│   ├── environments/
│   │   ├── environment.ts                    # Desarrollo
│   │   └── environment.prod.ts               # Producción
│   ├── index.html                            # Página principal
│   ├── main.ts                               # Bootstrap
│   └── styles.css                            # Estilos globales
├── proxy.conf.json                           # Proxy para desarrollo
├── angular.json                              # Configuración Angular CLI
├── tsconfig.json                             # Configuración TypeScript
├── package.json                              # Dependencias
└── README.md                                 # Este archivo
```

## 🚀 Instalación y Ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Opciones de ejecución

**Opción 1: Desarrollo normal**
```bash
npm start
# Se abrirá automáticamente en http://localhost:4200
```

**Opción 2: Con proxy (recomendado)**
```bash
npm run serve:proxy
# Las peticiones a /api se redirigen automáticamente a http://localhost:3000
```

**Opción 3: Compilar para producción**
```bash
npm run build
# Genera la carpeta dist/
```

## 🔧 Configuración

### proxy.conf.json
Redirige las peticiones a `/api` hacia el backend:
```json
{
  "/api": {
    "target": "http://localhost:3000",
    "pathRewrite": {
      "^/api": ""
    }
  }
}
```

### environments/environment.ts
Configuración de desarrollo:
```typescript
export const environment = {
  production: false,
  apiUrl: '/api'
};
```

### environments/environment.prod.ts
Configuración de producción:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://tu-dominio.com/api'
};
```

## 📚 Componentes

### Cursos (`components/cursos/`)
- Listar todos los cursos
- Crear nuevo curso
- Editar curso existente
- Eliminar curso
- Visualizar detalles

**Llamadas HTTP:**
```typescript
GET    /api/cursos
POST   /api/cursos
PUT    /api/cursos/:id
DELETE /api/cursos/:id
```

### Usuarios (`components/usuarios/`)
- Listar todos los usuarios
- Crear nuevo usuario
- Editar usuario
- Eliminar usuario
- Asignar roles

**Llamadas HTTP:**
```typescript
GET    /api/usuarios
POST   /api/usuarios
PUT    /api/usuarios/:id
DELETE /api/usuarios/:id
```

### Lecciones (`components/lecciones/`)
- Listar todas las lecciones
- Crear nueva lección
- Editar lección
- Eliminar lección
- Filtrar por curso

**Llamadas HTTP:**
```typescript
GET    /api/lecciones
GET    /api/lecciones/curso/:cursoId
POST   /api/lecciones
PUT    /api/lecciones/:id
DELETE /api/lecciones/:id
```

## 🔗 Servicio API (`services/api.service.ts`)

Centraliza todas las llamadas HTTP:

```typescript
// Inyectar en componentes
constructor(private apiService: ApiService) {}

// Obtener cursos
this.apiService.getCursos().subscribe(data => {
  console.log(data);
});

// Crear curso
this.apiService.crearCurso(curso).subscribe(data => {
  console.log(data);
});

// Actualizar curso
this.apiService.actualizarCurso(id, curso).subscribe(data => {
  console.log(data);
});

// Eliminar curso
this.apiService.eliminarCurso(id).subscribe(data => {
  console.log(data);
});
```

## 🚨 Interceptor de Errores (`interceptors/error.interceptor.ts`)

Captura y maneja automáticamente todos los errores HTTP:

```typescript
// Los errores se capturan automáticamente
// Muestra mensajes de error al usuario
// Registra errores en consola
```

## 📦 Dependencias Principales

- **@angular/core** - Framework Angular
- **@angular/forms** - Formularios
- **@angular/common** - Directivas comunes
- **@angular/platform-browser** - Renderizado
- **rxjs** - Programación reactiva
- **bootstrap** - Estilos UI
- **typescript** - Lenguaje tipado

## 🎨 Estilos

### Bootstrap 5
Se importa de manera global en `styles.css`

### Estilos por componente
Cada componente tiene su archivo `.css` individual

### Estilos globales
Definidos en `src/styles.css`

## 🐛 Solución de Problemas

**Angular no inicia:**
```bash
npm cache clean --force
rm -r node_modules package-lock.json
npm install
npm start
```

**Puerto 4200 en uso (Windows):**
```powershell
netstat -ano | findstr :4200
taskkill /PID <PID> /F
```

**Proxy no funciona:**
1. Verifica que el backend está corriendo en puerto 3000
2. Asegúrate que `proxy.conf.json` es correcto
3. Usa `npm run serve:proxy` en lugar de `npm start`

**Errores de CORS:**
1. Verifica que el backend tiene CORS habilitado
2. Comprueba que `FRONTEND_URL` en `.env` del backend es correcto

## 🚀 Deployment

### Compilar para producción
```bash
npm run build
```

Genera carpeta `dist/` con archivos optimizados lista para producción.

### En servidor web (Apache, Nginx, etc.)
1. Copia contenido de `dist/` a servidor
2. Configura rewrite rules para SPA
3. Actualiza `environment.prod.ts` con URL del backend

## 📝 Comandos Útiles

```bash
npm start              # Inicia desarrollo
npm run build          # Compilar para producción
npm run serve:proxy    # Desarrollo con proxy
ng generate component  # Generar nuevo componente
ng generate service    # Generar nuevo servicio
npm test              # Ejecutar tests (si están configurados)
```

## ✨ Características

✅ Two-way binding con `[(ngModel)]`  
✅ Servicios reutilizables  
✅ Interceptor centralizado de errores  
✅ Proxy configurado para desarrollo  
✅ Bootstrap para UI responsiva  
✅ Programación reactiva con RxJS  
✅ TypeScript tipado  

---

**Última actualización:** 25 de noviembre, 2025
