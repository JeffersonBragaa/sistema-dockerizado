import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdutoService } from '../../services/produto.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Produto } from '../../models';
import { ButtonComponent } from '../../shared/components/button.component';
import { SpinnerComponent } from '../../shared/components/spinner.component';
import { EmptyStateComponent } from '../../shared/components/empty-state.component';

@Component({
  selector: 'app-listar-produtos',
  standalone: true,
  imports: [CommonModule, ButtonComponent, SpinnerComponent, EmptyStateComponent],
  templateUrl: './listar-produtos.component.html',
  styleUrl: './listar-produtos.component.css'
})
export class ListarProdutosComponent {
  constructor(
    private proutosService: ProdutoService,
    private authService: AuthService,
    private router: Router
  ) { }

  produtos: Produto[] = [];
  carregando: boolean = false;
  ordenacaoAtual: string = 'data_desc';

  ngOnInit() {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.carregando = true;
    this.proutosService.getProdutos(this.ordenacaoAtual).subscribe({
      next: (response) => {
        this.produtos = response.dados || [];
        this.carregando = false;
      },
      error: (error) => {
        if (error.status === 404) {
          this.produtos = [];
        }
        this.carregando = false;
      }
    });
  }

  mudarOrdenacao(novaOrdenacao: string) {
    this.ordenacaoAtual = novaOrdenacao;
    this.carregarProdutos();
  }

  cadastrarProduto() {
    this.router.navigate(['/produto/novo']);
  }

  deletarProduto(id: number) {
    this.proutosService.deletarProduto(id).subscribe(() => {
      this.carregarProdutos();
    });
  }

  venderProduto(id: number) {
    this.router.navigate(['produto/vender', id]);
  }

  logout() {
    this.authService.logout();
  }
}
