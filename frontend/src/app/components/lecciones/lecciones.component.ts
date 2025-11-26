import { Component, OnInit } from '@angular/core';
import { ApiService, Leccion, Curso } from '../../services/api.service';

@Component({
  selector: 'app-lecciones',
  templateUrl: './lecciones.component.html',
  styleUrls: ['./lecciones.component.css']
})
export class LeccionesComponent implements OnInit {
  lecciones: Leccion[] = [];
  cursos: Curso[] = [];
  cursoSeleccionado: string = '';
  nuevoFormulario: Leccion = {
    titulo: '',
    contenido: '',
    curso_id: '',
    video_url: '',
    materiales: ''
  };
  cargando = false;
  error = '';
  mensaje = '';
  mostrarFormulario = false;
  editando: string | null = null;

  // Rol del usuario
  usuarioRol: string = '';

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.usuarioRol = localStorage.getItem('userRole') || 'estudiante';
    this.cargarCursos();
    
    // Si hay un curso seleccionado (estudiante vindeo su curso inscrito)
    const cursoDelSession = sessionStorage.getItem('cursoSeleccionado');
    if (cursoDelSession) {
      this.cursoSeleccionado = cursoDelSession;
      this.cargarLeccionesPorCurso(cursoDelSession);
    } else {
      this.cargarLecciones();
    }
  }

  cargarCursos(): void {
    this.apiService.getCursos().subscribe({
      next: (data: any) => {
        this.cursos = data.data || data;
      },
      error: (err) => {
        console.error('Error al cargar cursos:', err);
      }
    });
  }

  cargarLecciones(): void {
    this.cargando = true;
    this.apiService.getLecciones().subscribe({
      next: (data: any) => {
        this.lecciones = data.data || data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar lecciones: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  cargarLeccionesPorCurso(cursoId: string): void {
    this.cargando = true;
    this.apiService.getLeccionesPorCurso(cursoId).subscribe({
      next: (data: any) => {
        this.lecciones = data.data || data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar lecciones: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  seleccionarCurso(cursoId: string): void {
    this.cursoSeleccionado = cursoId;
    this.cargarLeccionesPorCurso(cursoId);
  }

  toggleFormulario(): void {
    this.mostrarFormulario = !this.mostrarFormulario;
    if (!this.mostrarFormulario) {
      this.resetFormulario();
    }
  }

  resetFormulario(): void {
    this.nuevoFormulario = {
      titulo: '',
      contenido: '',
      curso_id: this.cursoSeleccionado || '',
      video_url: '',
      materiales: ''
    };
    this.editando = null;
  }

  crearLeccion(): void {
    if (!this.nuevoFormulario.titulo || !this.nuevoFormulario.contenido || !this.nuevoFormulario.curso_id) {
      this.error = 'Por favor completa los campos requeridos (Título, Contenido, Curso)';
      return;
    }

    if (this.editando) {
      this.actualizarLeccion(this.editando);
    } else {
      this.cargando = true;
      this.apiService.createLeccion(this.nuevoFormulario).subscribe({
        next: () => {
          this.cargarLeccionesPorCurso(this.nuevoFormulario.curso_id || '');
          this.resetFormulario();
          this.mostrarFormulario = false;
          this.error = '';
          this.mensaje = 'Lección creada exitosamente';
          this.cargando = false;
          setTimeout(() => this.mensaje = '', 3000);
        },
        error: (err) => {
          this.error = 'Error al crear lección: ' + (err.error?.error || err.message);
          this.cargando = false;
        }
      });
    }
  }

  editarLeccion(id: string | undefined): void {
    if (!id) return;
    const leccion = this.lecciones.find(l => l._id === id);
    if (leccion) {
      this.nuevoFormulario = { ...leccion };
      this.editando = id;
      this.mostrarFormulario = true;
    }
  }

  actualizarLeccion(id: string): void {
    this.cargando = true;
    this.apiService.updateLeccion(id, this.nuevoFormulario).subscribe({
      next: () => {
        this.cargarLeccionesPorCurso(this.nuevoFormulario.curso_id || '');
        this.resetFormulario();
        this.mostrarFormulario = false;
        this.error = '';
        this.mensaje = 'Lección actualizada exitosamente';
        this.cargando = false;
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: (err) => {
        this.error = 'Error al actualizar lección: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  eliminarLeccion(id: string | undefined): void {
    if (!id || !confirm('¿Estás seguro de que deseas eliminar esta lección?')) return;

    this.cargando = true;
    this.apiService.deleteLeccion(id).subscribe({
      next: () => {
        this.cargarLeccionesPorCurso(this.cursoSeleccionado || '');
        this.error = '';
        this.mensaje = 'Lección eliminada exitosamente';
        this.cargando = false;
        setTimeout(() => this.mensaje = '', 3000);
      },
      error: (err) => {
        this.error = 'Error al eliminar lección: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  getNombreCurso(cursoId: string | undefined): string {
    if (!cursoId) return 'Curso desconocido';
    const curso = this.cursos.find(c => c._id === cursoId);
    return curso ? curso.nombre : 'Curso desconocido';
  }

  puedoCrearLecciones(): boolean {
    return ['instructor', 'admin'].includes(this.usuarioRol);
  }
}
