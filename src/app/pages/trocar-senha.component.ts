import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container page-section narrow">
      <div class="auth-card single-card">
        <span class="eyebrow">Recuperação</span>
        <h1>Trocar senha</h1>

        <label>
          <span>Email ou CPF</span>
          <input type="text" placeholder="Digite seu email ou CPF">
        </label>
        <label>
          <span>Nova senha</span>
          <input type="password" placeholder="Nova senha">
        </label>
        <label>
          <span>Confirmar senha</span>
          <input type="password" placeholder="Repita a nova senha">
        </label>

        <a routerLink="/login" class="btn btn-primary full">Concluir</a>
      </div>
    </section>
  `
})
export class TrocarSenhaComponent {}
