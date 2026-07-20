import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProdutoService } from '../../services/produto.service';
import { FormsModule } from '@angular/forms';
import { Produto } from '../../models';
import { ButtonComponent } from '../../shared/components/button.component';
import { FeedbackComponent } from '../../shared/components/feedback.component';

@Component({
  selector: 'app-cadastrar-produto',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, FeedbackComponent],
  templateUrl: './cadastrar-produto.component.html',
  styleUrl: './cadastrar-produto.component.css'
})
export class CadastrarProdutoComponent {

  produto: Partial<Produto> = {
    nome: '',
    preco: undefined,
    quantidade: undefined
  };
  carregando: boolean = false;
  erro: string = '';

  constructor(
    private router: Router,
    private produtoService: ProdutoService
  ) {}

  cadastrar() {
    if (!this.produto.nome || this.produto.preco === undefined || this.produto.quantidade === undefined) {
      this.erro = 'Preencha todos os campos corretamente.';
      return;
    }

    this.carregando = true;
    this.erro = '';

    const payload: Omit<Produto, 'id'> = {
      nome: this.produto.nome,
      preco: Number(this.produto.preco),
      quantidade: Number(this.produto.quantidade)
    };

    this.produtoService.cadastrarProduto(payload).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.carregando = false;
        this.erro = err.message || 'Erro ao cadastrar produto.';
      }
    });
  }

  voltarLista() {
    this.router.navigate(['/']);
  }
}