import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CadastroRequest } from '../../models';
import { ButtonComponent } from '../../shared/components/button.component';
import { FeedbackComponent } from '../../shared/components/feedback.component';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, FeedbackComponent],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.css'
})
export class CadastroComponent {

  dados: CadastroRequest = {
    nome: '',
    email: '',
    senha: ''
  };
  erro: string = '';
  sucesso: string = '';
  carregando: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/']);
    }
  }

  cadastrar() {
    if (!this.dados.nome || !this.dados.email || !this.dados.senha) {
      this.erro = 'Preencha todos os campos.';
      return;
    }

    if (this.dados.senha.length < 6) {
      this.erro = 'A senha deve ter pelo menos 6 caracteres.';
      return;
    }

    this.carregando = true;
    this.erro = '';
    this.sucesso = '';

    this.authService.cadastro(this.dados).subscribe({
      next: () => {
        this.sucesso = 'Conta criada com sucesso! Redirecionando...';
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (error) => {
        this.carregando = false;
        this.erro = error.message || 'Erro ao criar conta. Tente novamente.';
      }
    });
  }

  irParaLogin() {
    this.router.navigate(['/login']);
  }
}
