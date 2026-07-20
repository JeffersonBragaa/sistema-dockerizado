import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models';
import { ButtonComponent } from '../../shared/components/button.component';
import { FeedbackComponent } from '../../shared/components/feedback.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, FeedbackComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  credentials: LoginRequest = {
    email: '',
    senha: ''
  };
  erro: string = '';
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

  login() {
    if (!this.credentials.email || !this.credentials.senha) {
      this.erro = 'Preencha todos os campos.';
      return;
    }

    this.carregando = true;
    this.erro = '';

    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.carregando = false;
        this.erro = error.message || 'Erro ao realizar login. Tente novamente.';
      }
    });
  }

  irParaCadastro() {
    this.router.navigate(['/cadastro']);
  }
}
