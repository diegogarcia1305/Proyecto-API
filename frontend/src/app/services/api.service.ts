import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Curso {
  _id?: string;
  nombre: string;
  descripcion_corta: string;
  instructor: string;
  precio: number;
  nivel?: string;
  duracion_horas?: number;
}

export interface Usuario {
  _id?: string;
  nombre: string;
  email: string;
  password?: string;
  rol?: string;
}

export interface Leccion {
  _id?: string;
  titulo: string;
  contenido: string;
  curso_id: string;
  video_url?: string;
  materiales?: string;
  duracion_minutos?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = `${environment.apiUrl}/api`;

  constructor(private http: HttpClient) { }

  // CURSOS
  getCursos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/cursos`);
  }

  getCursoById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/cursos/${id}`);
  }

  createCurso(curso: Curso): Observable<any> {
    return this.http.post(`${this.apiUrl}/cursos`, curso);
  }

  updateCurso(id: string, curso: Curso): Observable<any> {
    return this.http.put(`${this.apiUrl}/cursos/${id}`, curso);
  }

  deleteCurso(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/cursos/${id}`);
  }

  // USUARIOS
  getUsuarios(): Observable<any> {
    return this.http.get(`${this.apiUrl}/usuarios`);
  }

  getUsuarioById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/usuarios/${id}`);
  }

  createUsuario(usuario: Usuario): Observable<any> {
    return this.http.post(`${this.apiUrl}/usuarios`, usuario);
  }

  loginUsuario(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/usuarios/auth/login`, {
      email,
      password
    });
  }

  updateUsuario(id: string, usuario: Usuario): Observable<any> {
    return this.http.put(`${this.apiUrl}/usuarios/${id}`, usuario);
  }

  deleteUsuario(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/usuarios/${id}`);
  }

  // LECCIONES
  getLecciones(): Observable<any> {
    return this.http.get(`${this.apiUrl}/lecciones`);
  }

  getLeccionById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/lecciones/${id}`);
  }

  getLeccionesPorCurso(cursoId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/lecciones/curso/${cursoId}`);
  }

  createLeccion(leccion: Leccion): Observable<any> {
    return this.http.post(`${this.apiUrl}/lecciones`, leccion);
  }

  updateLeccion(id: string, leccion: Leccion): Observable<any> {
    return this.http.put(`${this.apiUrl}/lecciones/${id}`, leccion);
  }

  deleteLeccion(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/lecciones/${id}`);
  }

  // INSCRIPCIONES
  inscribirse(usuario_id: string, curso_id: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/inscripciones/inscribirse`, {
      usuario_id,
      curso_id
    });
  }

  misCursos(usuario_id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/inscripciones/mis-cursos/${usuario_id}`);
  }

  estaInscrito(usuario_id: string, curso_id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/inscripciones/verificar/${usuario_id}/${curso_id}`);
  }

  cancelarInscripcion(usuario_id: string, curso_id: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/inscripciones/cancelar`, {
      usuario_id,
      curso_id
    });
  }

  marcarLeccionCompletada(usuario_id: string, curso_id: string, leccion_id: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/inscripciones/leccion-completada`, {
      usuario_id,
      curso_id,
      leccion_id
    });
  }
}
