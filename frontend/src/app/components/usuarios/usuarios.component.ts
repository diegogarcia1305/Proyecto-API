import { Component, OnInit } from '@angular/core';
import { ApiService, Usuario } from '../../services/api.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];
  nuevoFormulario: Usuario = {
    nombre: '',
    email: '',
    password: '',
    rol: 'estudiante'
  };
  cargando = false;
  error = '';
  mostrarFormulario = false;
  editando: string | null = null;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.cargando = true;
    this.apiService.getUsuarios().subscribe({
      next: (data: any) => {
        this.usuarios = data.data || data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar usuarios: ' + (err.error?.error || err.message);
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
      email: '',
      password: '',
      rol: 'estudiante'
    };
    this.editando = null;
  }

  crearUsuario(): void {
    if (!this.nuevoFormulario.nombre || !this.nuevoFormulario.email || !this.nuevoFormulario.password) {
      this.error = 'Por favor completa todos los campos';
      return;
    }

    if (this.editando) {
      this.actualizarUsuario(this.editando);
    } else {
      this.cargando = true;
      this.apiService.createUsuario(this.nuevoFormulario).subscribe({
        next: () => {
          // Guardar el rol del nuevo usuario en localStorage
          localStorage.setItem('userRole', this.nuevoFormulario.rol || 'estudiante');
          this.cargarUsuarios();
          this.resetFormulario();
          this.mostrarFormulario = false;
          this.error = '';
          this.cargando = false;
        },
        error: (err) => {
          this.error = 'Error al crear usuario: ' + (err.error?.error || err.message);
          this.cargando = false;
        }
      });
    }
  }

  editarUsuario(id: string | undefined): void {
    if (!id) return;
    const usuario = this.usuarios.find(u => u._id === id);
    if (usuario) {
      this.nuevoFormulario = { ...usuario };
      this.editando = id;
      this.mostrarFormulario = true;
    }
  }

  actualizarUsuario(id: string): void {
    this.cargando = true;
    this.apiService.updateUsuario(id, this.nuevoFormulario).subscribe({
      next: () => {
        this.cargarUsuarios();
        this.resetFormulario();
        this.mostrarFormulario = false;
        this.error = '';
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al actualizar usuario: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  eliminarUsuario(id: string | undefined): void {
    if (!id || !confirm('¿Estás seguro de que deseas eliminar este usuario?')) return;

    this.cargando = true;
    this.apiService.deleteUsuario(id).subscribe({
      next: () => {
        this.cargarUsuarios();
        this.error = '';
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al eliminar usuario: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }
}
