import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero-section container">
      <div class="hero-copy">
        <span class="eyebrow">Rede solidária de doação</span>
        <h1>Doe sangue com propósito e acompanhe o impacto da sua ajuda.</h1>
        <p>
          O HemoCard aproxima doadores, campanhas e pacientes de forma simples, humana e visualmente clara.
          Encontre pedidos, participe de campanhas e fortaleça uma rede que realmente salva vidas.
        </p>
        <div class="hero-actions">
          <a routerLink="/doe-vida" class="btn btn-primary">Quero ajudar</a>
          <a routerLink="/como-ajudar" class="btn btn-secondary">Como funciona</a>
        </div>
      </div>

      <div class="hero-visual card-soft">
        <img src="assets/Mascote HemoCard.png" alt="Mascote do HemoCard">
      </div>
    </section>

    <section class="container section-grid">
      <article class="feature-card">
        <h2>Mais clareza</h2>
        <p>Visual mais limpo para facilitar cadastro, navegação e pedidos de ajuda.</p>
      </article>
      <article class="feature-card">
        <h2>Mais confiança</h2>
        <p>Informações diretas, organização melhor e foco total no que importa.</p>
      </article>
      <article class="feature-card">
        <h2>Mais ação</h2>
        <p>Campanhas e perfis em destaque para transformar intenção em doação.</p>
      </article>
    </section>
  `
})
export class HomeComponent {}
