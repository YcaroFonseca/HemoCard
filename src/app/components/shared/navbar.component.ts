import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="container nav-card">
        <a class="brand" routerLink="/" aria-label="Ir para a página inicial">
          <img src="assets/Logo-Head-HemoCard.png" alt="Logo HemoCard">
        </a>

        <nav class="main-nav">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Início</a>
          <a routerLink="/como-ajudar" routerLinkActive="active">Como ajudar</a>
          <a routerLink="/comentarios" routerLinkActive="active">Comentários</a>
          <a routerLink="/perfil" routerLinkActive="active">Perfil</a>
        </nav>

        <div class="nav-actions">
          <a routerLink="/login" class="btn btn-secondary">Entrar</a>
          <a routerLink="/doe-vida" class="btn btn-primary">Doe vida</a>
        </div>
      </div>
    </header>
  `
})
export class NavbarComponent {}
