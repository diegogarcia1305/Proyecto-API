import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'AULAX - LMS';
  isLoggedIn = false;
  activeTab = 'cursos';

  ngOnInit(): void {
    this.verificarSesion();
  }

  verificarSesion(): void {
    this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }
}
