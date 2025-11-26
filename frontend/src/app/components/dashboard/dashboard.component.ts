import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  menuActivo: string = 'inicio';
  usuarioEmail: string = '';
  usuarioRol: string = '';
  sidebarAbierta = false;

  constructor() { }

  ngOnInit(): void {
    this.usuarioEmail = localStorage.getItem('userEmail') || 'Usuario';
    this.usuarioRol = localStorage.getItem('userRole') || 'estudiante';
  }

  seleccionarMenu(menu: string): void {
    this.menuActivo = menu;
    this.sidebarAbierta = false; // Cerrar sidebar en mobile
  }

  cerrarSesion(): void {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    localStorage.removeItem('isLoggedIn');
    window.location.reload();
  }

  puedoCrearCursos(): boolean {
    return ['instructor', 'admin'].includes(this.usuarioRol);
  }

  esAdmin(): boolean {
    return this.usuarioRol === 'admin';
  }

  toggleSidebar(): void {
    this.sidebarAbierta = !this.sidebarAbierta;
  }
}
