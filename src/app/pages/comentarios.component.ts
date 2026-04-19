import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="container page-section narrow">
      <span class="eyebrow">Comunidade</span>
      <h1>Comentários</h1>
      <p class="section-text">Compartilhe mensagens de apoio e incentive mais pessoas a ajudar.</p>

      <div class="comment-box">
        <input
          type="text"
          [(ngModel)]="novoComentario"
          placeholder="Digite seu comentário"
          (keyup.enter)="adicionarComentario()"
        >
        <button class="btn btn-primary" (click)="adicionarComentario()">Enviar</button>
      </div>

      <div class="comment-list">
        <article class="comment-card" *ngFor="let comentario of comentarios">
          {{ comentario }}
        </article>
      </div>
    </section>
  `
})
export class ComentariosComponent {
  novoComentario = '';
  comentarios = [
    'Gostei muito da ideia. Quero participar das próximas campanhas.',
    'Layout ficou bem mais claro e fácil de usar.'
  ];

  adicionarComentario(): void {
    const valor = this.novoComentario.trim();
    if (!valor) {
      return;
    }
    this.comentarios.unshift(valor);
    this.novoComentario = '';
  }
}
