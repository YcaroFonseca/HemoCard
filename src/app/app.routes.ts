import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ComoAjudarComponent } from './pages/como-ajudar.component';
import { LoginComponent } from './pages/login.component';
import { CadastroComponent } from './pages/cadastro.component';
import { TrocarSenhaComponent } from './pages/trocar-senha.component';
import { PerfilComponent } from './pages/perfil.component';
import { DoeVidaComponent } from './pages/doe-vida.component';
import { ComentariosComponent } from './pages/comentarios.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'HemoCard | Início' },
  { path: 'como-ajudar', component: ComoAjudarComponent, title: 'HemoCard | Como ajudar' },
  { path: 'login', component: LoginComponent, title: 'HemoCard | Login' },
  { path: 'cadastro', component: CadastroComponent, title: 'HemoCard | Cadastro' },
  { path: 'trocar-senha', component: TrocarSenhaComponent, title: 'HemoCard | Trocar senha' },
  { path: 'perfil', component: PerfilComponent, title: 'HemoCard | Perfil' },
  { path: 'doe-vida', component: DoeVidaComponent, title: 'HemoCard | Doe Vida' },
  { path: 'comentarios', component: ComentariosComponent, title: 'HemoCard | Comentários' },
  { path: '**', redirectTo: '' }
];
