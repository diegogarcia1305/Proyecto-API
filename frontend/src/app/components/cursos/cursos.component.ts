import { Component, OnInit } from '@angular/core';
import { ApiService, Curso } from '../../services/api.service';

@Component({
  selector: 'app-cursos',
  templateUrl: './cursos.component.html',
  styleUrls: ['./cursos.component.css']
})
export class CursosComponent implements OnInit {
  cursos: Curso[] = [];
  misCursos: any[] = [];
  nuevoFormulario: Curso = {
    nombre: '',
    descripcion_corta: '',
    instructor: '',
    precio: 0
  };
  cargando = false;
  error = '';
  mensaje = '';
  mostrarFormulario = false;
  editando: string | null = null;

  // Rol y usuario
  usuarioRol: string = '';
  usuarioEmail: string = '';
  usuarioId: string = '';

  // Tabas para estudiantes
  tabActiva: 'disponibles' | 'inscritos' = 'disponibles';

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.usuarioRol = localStorage.getItem('userRole') || 'estudiante';
    this.usuarioEmail = localStorage.getItem('userEmail') || '';
    this.usuarioId = localStorage.getItem('userId') || '';
    
    this.cargarCursos();
    
    if (this.usuarioRol === 'estudiante') {
      this.cargarMisCursos();
    }
  }

  cargarCursos(): void {
    this.cargando = true;
    this.apiService.getCursos().subscribe({
      next: (data: any) => {
        this.cursos = data.data || data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar cursos: ' + (err.error?.error || err.message || 'Error desconocido');
        this.cargando = false;
      }
    });
  }

  cargarMisCursos(): void {
    if (!this.usuarioId) return;
    
    this.apiService.misCursos(this.usuarioId).subscribe({
      next: (data: any) => {
        this.misCursos = data.data || [];
      },
      error: (err) => {
        console.error('Error al cargar mis cursos:', err);
      }
    });
  }

  estaInscrito(cursoId: string | undefined): boolean {
    if (!cursoId) return false;
    return this.misCursos.some(c => c.curso_id?._id === cursoId);
  }

  inscribirse(cursoId: string | undefined): void {
    if (!cursoId) {
      this.error = 'ID de curso inválido';
      return;
    }
    if (!this.usuarioId) {
      this.error = 'Debes iniciar sesion';
      return;
    }

    this.cargando = true;
    this.apiService.inscribirse(this.usuarioId, cursoId).subscribe({
      next: () => {
        this.mensaje = 'Inscripcion exitosa';
        this.cargarMisCursos();
        this.cargando = false;
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: (err) => {
        this.error = 'Error: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  desuscribirse(cursoId: string | undefined): void {
    if (!cursoId) {
      this.error = 'ID de curso inválido';
      return;
    }
    if (!confirm('Deseas cancelar tu inscripcion?')) return;

    this.cargando = true;
    this.apiService.cancelarInscripcion(this.usuarioId, cursoId).subscribe({
      next: () => {
        this.mensaje = 'Inscripcion cancelada';
        this.cargarMisCursos();
        this.cargando = false;
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: (err) => {
        this.error = 'Error: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  toggleFormulario(): void {
    this.mostrarFormulario = !this.mostrarFormulario;
    if (!this.mostrarFormulario) {
      this.resetFormulario();
    }
  }

  resetFormulario(): void {
    this.nuevoFormulario = {
      nombre: '',
      descripcion_corta: '',
      instructor: this.usuarioEmail, // El instructor es siempre el usuario autenticado
      precio: 0,
      nivel: 'Basico',
      duracion_horas: 1
    };
    this.editando = null;
  }

  crearCurso(): void {
    if (!this.nuevoFormulario.nombre || !this.nuevoFormulario.descripcion_corta) {
      this.error = 'Por favor completa todos los campos';
      return;
    }

    if (this.editando) {
      this.actualizarCurso(this.editando);
    } else {
      this.cargando = true;
      this.apiService.createCurso(this.nuevoFormulario).subscribe({
        next: (res: any) => {
          this.cargarCursos();
          this.resetFormulario();
          this.mostrarFormulario = false;
          this.error = '';
          this.cargando = false;
          this.mensaje = 'Curso creado exitosamente';
          setTimeout(() => this.mensaje = '', 3000);
        },
        error: (err) => {
          this.error = 'Error al crear curso: ' + (err.error?.error || err.message);
          this.cargando = false;
        }
      });
    }
  }

  editarCurso(id: string | undefined): void {
    if (!id) return;
    const curso = this.cursos.find(c => c._id === id);
    if (curso) {
      this.nuevoFormulario = { ...curso };
      this.editando = id;
      this.mostrarFormulario = true;
    }
  }

  actualizarCurso(id: string): void {
    this.cargando = true;
    this.apiService.updateCurso(id, this.nuevoFormulario).subscribe({
      next: () => {
        this.cargarCursos();
        this.resetFormulario();
        this.mostrarFormulario = false;
        this.error = '';
        this.cargando = false;
        this.mensaje = 'Curso actualizado';
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: (err) => {
        this.error = 'Error al actualizar curso: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  eliminarCurso(id: string | undefined): void {
    if (!id || !confirm('¿Estás seguro?')) return;

    this.cargando = true;
    this.apiService.deleteCurso(id).subscribe({
      next: () => {
        this.cargarCursos();
        this.error = '';
        this.cargando = false;
        this.mensaje = 'Curso eliminado';
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: (err) => {
        this.error = 'Error al eliminar curso: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  puedoEditarCursos(): boolean {
    return ['instructor', 'admin'].includes(this.usuarioRol);
  }

  goToLecciones(cursoId: string | undefined): void {
    if (!cursoId) {
      this.error = 'ID de curso inválido';
      return;
    }
    // Guardar el curso seleccionado en sessionStorage
    sessionStorage.setItem('cursoSeleccionado', cursoId);
    // Navegar al menú de lecciones
    const dashboard = document.querySelector('app-dashboard') as any;
    if (dashboard && dashboard.component) {
      dashboard.component.seleccionarMenu('lecciones');
    }
  }
}
