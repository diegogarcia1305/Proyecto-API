import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Obtener el rol del localStorage (se guarda cuando el usuario elige un rol)
    const rol = localStorage.getItem('userRole') || 'estudiante';
    
    // Agregar el rol al header
    const requestConRol = request.clone({
      setHeaders: {
        'x-rol': rol
      }
    });

    return next.handle(requestConRol);
  }
}
