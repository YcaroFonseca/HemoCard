import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container auth-layout">
      <div class="auth-copy">
        <span class="eyebrow">Cadastro</span>
        <h1>Crie sua conta no HemoCard</h1>
        <p>Preencha seus dados para começar a participar da rede de doação.</p>
      </div>

      <form class="auth-card" autocomplete="off">
        <label>
          <span>Nome completo</span>
          <input type="text" placeholder="Seu nome completo">
        </label>
        <label>
          <span>CPF</span>
          <input type="text" placeholder="000.000.000-00">
        </label>
        <label>
          <span>Email</span>
          <input type="email" placeholder="nome&#64;email.com">
        </label>
        <label>
          <span>Telefone</span>
          <input type="text" placeholder="(83) 99999-9999">
        </label>
        <label>
          <span>Senha</span>
          <input type="password" placeholder="Crie uma senha">
        </label>
        <label>
          <span>Confirmar senha</span>
          <input type="password" placeholder="Repita sua senha">
        </label>

        <div class="checkbox-row">
          <input id="termos" type="checkbox">
          <label for="termos">Li e concordo com os termos.</label>
        </div>

        <a routerLink="/login" class="btn btn-primary full">Cadastrar</a>
      </form>
    </section>
  `
})
export class CadastroComponent {}
