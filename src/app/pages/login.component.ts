import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container auth-layout">
      <div class="auth-copy">
        <span class="eyebrow">Acesse sua conta</span>
        <h1>Bem-vindo de volta</h1>
        <p>Entre para acompanhar doações, campanhas e seu histórico dentro do HemoCard.</p>
      </div>

      <form class="auth-card" autocomplete="off">
        <label>
          <span>Email ou CPF</span>
          <input type="text" placeholder="Digite seu email ou CPF">
        </label>

        <label>
          <span>Senha</span>
          <input type="password" placeholder="Digite sua senha">
        </label>

        <a routerLink="/trocar-senha" class="link-inline">Esqueci minha senha</a>

        <div class="auth-actions">
          <a routerLink="/doe-vida" class="btn btn-primary full">Entrar</a>
          <a routerLink="/cadastro" class="btn btn-secondary full">Criar conta</a>
        </div>
      </form>
    </section>
  `
})
export class LoginComponent {}
