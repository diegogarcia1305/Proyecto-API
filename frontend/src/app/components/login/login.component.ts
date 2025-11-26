import { Component } from '@angular/core';
import { ApiService, Usuario } from '../../services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  modo: 'login' | 'registro' = 'login';
  cargando = false;
  error = '';
  mensaje = '';

  formulario: any = {
    nombre: '',
    email: '',
    password: '',
    rol: 'estudiante'
  };

  constructor(private apiService: ApiService) { }

  cambiarModo(modo: 'login' | 'registro'): void {
    this.modo = modo;
    this.error = '';
    this.mensaje = '';
    this.resetFormulario();
  }

  resetFormulario(): void {
    this.formulario = {
      nombre: '',
      email: '',
      password: '',
      rol: 'estudiante'
    };
  }

  login(): void {
    if (!this.formulario.email || !this.formulario.password) {
      this.error = 'Por favor ingresa email y contrasena';
      return;
    }

    this.cargando = true;
    
    // Llamar al backend para validar usuario
    this.apiService.loginUsuario(this.formulario.email, this.formulario.password).subscribe({
      next: (data: any) => {
        // Guardar datos de sesion
        localStorage.setItem('userEmail', data.data.email);
        localStorage.setItem('userRole', data.data.rol);
        localStorage.setItem('userId', data.data._id);
        localStorage.setItem('isLoggedIn', 'true');

        this.cargando = false;
        this.error = '';
        this.mensaje = 'Sesion iniciada correctamente';
        
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      },
      error: (err) => {
        this.error = 'Error: ' + (err.error?.message || err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }

  registrarse(): void {
    if (!this.formulario.nombre || !this.formulario.email || !this.formulario.password) {
      this.error = 'Por favor completa todos los campos';
      return;
    }

    if (this.formulario.password.length < 6) {
      this.error = 'La contrasena debe tener al menos 6 caracteres';
      return;
    }

    this.cargando = true;
    this.apiService.createUsuario(this.formulario).subscribe({
      next: (data: any) => {
        // Guardar datos de sesion
        localStorage.setItem('userEmail', this.formulario.email);
        localStorage.setItem('userRole', this.formulario.rol);
        localStorage.setItem('userId', data.data?._id || 'default-id');
        localStorage.setItem('isLoggedIn', 'true');

        this.cargando = false;
        this.error = '';
        this.mensaje = 'Usuario creado exitosamente. Redirigiendo...';
        
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      },
      error: (err) => {
        this.error = 'Error: ' + (err.error?.error || err.message);
        this.cargando = false;
      }
    });
  }
}
