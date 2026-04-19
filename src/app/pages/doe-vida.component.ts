import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="container page-section">
      <span class="eyebrow">Pedidos ativos</span>
      <h1>Doe vida para quem precisa agora</h1>

      <div class="donation-grid">
        <article class="person-card" *ngFor="let pessoa of pessoas">
          <img src="assets/FotoPerfil.jpg" alt="Perfil da campanha">
          <div>
            <h2>{{ pessoa.nome }}</h2>
            <p>{{ pessoa.local }}</p>
            <span class="blood-badge">{{ pessoa.tipo }}</span>
          </div>
          <button class="btn btn-primary">Fazer doação</button>
        </article>
      </div>
    </section>
  `
})
export class DoeVidaComponent {
  pessoas = [
    { nome: 'Ycaro Silva', local: 'Campina Grande', tipo: 'O+' },
    { nome: 'Zac Lohan', local: 'João Pessoa', tipo: 'A-' },
    { nome: 'Lucas Vinicius', local: 'Patos', tipo: 'B+' },
    { nome: 'Ryan Matheus', local: 'Recife', tipo: 'AB+' },
    { nome: 'Lucas Arruda', local: 'Natal', tipo: 'O-' }
  ];
}
