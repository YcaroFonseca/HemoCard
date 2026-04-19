import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <section class="container page-section narrow">
      <span class="eyebrow">Como ajudar</span>
      <h1>Três passos para participar</h1>
      <div class="stack-list">
        <article class="info-card">
          <h2>1. Crie sua conta</h2>
          <p>Cadastre seus dados para montar seu perfil de doador e acompanhar oportunidades.</p>
        </article>
        <article class="info-card">
          <h2>2. Encontre campanhas</h2>
          <p>Veja pedidos ativos, locais de coleta e pessoas que precisam de apoio.</p>
        </article>
        <article class="info-card">
          <h2>3. Compartilhe e doe</h2>
          <p>Além de doar, você pode divulgar campanhas e aumentar o alcance da ajuda.</p>
        </article>
      </div>
    </section>
  `
})
export class ComoAjudarComponent {}
