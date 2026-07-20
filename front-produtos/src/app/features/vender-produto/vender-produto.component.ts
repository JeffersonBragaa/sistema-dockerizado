import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdutoService } from '../../services/produto.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Produto } from '../../models';
import { ButtonComponent } from '../../shared/components/button.component';
import { FeedbackComponent } from '../../shared/components/feedback.component';

@Component({
  selector: 'app-vender-produto',
  standalone: true,
  imports: [
    CommonModule, FormsModule, ButtonComponent, FeedbackComponent
  ],
  templateUrl: './vender-produto.component.html',
  styleUrl: './vender-produto.component.css'
})
export class VenderProdutoComponent {
  id!: number;
  produto: Produto | null = null;
  quantidadeVendida: number = 0;
  carregando: boolean = false;

  mensagem: string = '';
  tipoMensagem: 'sucesso' | 'erro' | 'info' = 'info';

  constructor(
    private produtoService: ProdutoService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.produtoService.getProdutoById(this.id).subscribe({
      next: (response) => {
        this.produto = response.dados || null;
      },
      error: (error) => {
        this.mensagem = error.message || 'Erro ao carregar produto. Redirecionando...';
        this.tipoMensagem = 'erro';
        setTimeout(() => this.router.navigate(['/']), 2000);
      }
    });
  }

  vender() {
    if (this.quantidadeVendida > 0) {
      this.carregando = true;
      this.produtoService.venderProduto(this.id, this.quantidadeVendida).subscribe({
        next: () => {
          this.mensagem = 'Produto vendido com sucesso!';
          this.tipoMensagem = 'sucesso';
          setTimeout(() => this.router.navigate(['/']), 1500);
        },
        error: (error) => {
          this.carregando = false;
          this.mensagem = error.message || 'Erro ao vender produto. Tente novamente.';
          this.tipoMensagem = 'erro';
        }
      });
    } else {
      this.mensagem = 'Informe uma quantidade válida para a venda.';
      this.tipoMensagem = 'erro';
    }
  }

  voltar() {
    this.router.navigate(['/']);
  }
}