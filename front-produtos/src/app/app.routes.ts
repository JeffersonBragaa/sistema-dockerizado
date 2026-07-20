import { Routes } from '@angular/router';
import { ListarProdutosComponent } from './features/listar-produtos/listar-produtos.component';
import { CadastrarProdutoComponent } from './features/cadastrar-produto/cadastrar-produto.component';
import { VenderProdutoComponent } from './features/vender-produto/vender-produto.component';
import { LoginComponent } from './features/login/login.component';
import { CadastroComponent } from './features/cadastro/cadastro.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Rotas públicas — sem guard
  { path: 'login',    component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },

  // Rotas protegidas — exigem autenticação
  { path: '',                   component: ListarProdutosComponent,    canActivate: [authGuard] },
  { path: 'produto/novo',       component: CadastrarProdutoComponent,  canActivate: [authGuard] },
  { path: 'produto/vender/:id', component: VenderProdutoComponent,     canActivate: [authGuard] },
];
