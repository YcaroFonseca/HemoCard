import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container page-section">
      <div class="profile-shell">
        <aside class="profile-summary card-soft">
          <img src="assets/FotoPerfil.jpg" alt="Foto de perfil" class="profile-avatar">
          <h1>Ycaro Silva</h1>
          <p>Doador ativo</p>
          <span class="blood-badge">Tipo O+</span>
        </aside>

        <div class="profile-details">
          <section class="info-card">
            <h2>Informações pessoais</h2>
            <div class="two-col-list">
              <p><strong>Email:</strong> ycaro&#64;email.com</p>
              <p><strong>Telefone:</strong> (83) 98888-0000</p>
              <p><strong>CPF:</strong> 000.000.000-00</p>
              <p><strong>Nascimento:</strong> 12/03/1999</p>
            </div>
          </section>

          <section class="info-card">
            <h2>Últimas doações</h2>
            <ul class="timeline-list">
              <li>05/09/2025 — Hemocentro de Campina Grande</li>
              <li>15/06/2025 — Hemocentro de João Pessoa</li>
            </ul>
          </section>

          <div class="button-row">
            <a routerLink="/doe-vida" class="btn btn-primary">Ver pedidos</a>
            <a routerLink="/comentarios" class="btn btn-secondary">Comunidade</a>
          </div>
        </div>
      </div>
    </section>
  `
})
export class PerfilComponent {}
