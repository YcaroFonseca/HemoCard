import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <h3>HemoCard</h3>
          <p>Conectando doadores a quem precisa de ajuda com mais agilidade e cuidado.</p>
        </div>
        <div>
          <h3>Contato</h3>
          <p>hemocard&#64;contato.com</p>
          <p>(83) 4002-8922</p>
        </div>
        <div>
          <h3>Horário</h3>
          <p>Segunda a sexta</p>
          <p>9h30 às 17h</p>
        </div>
      </div>
      <p class="copy">© 2026 HemoCard. Todos os direitos reservados.</p>
    </footer>
  `
})
export class FooterComponent {}
