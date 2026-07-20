export interface Usuario {
  id: number;
  nome: string;
  email: string;
}

export interface Produto {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
  user_id?: number;
  criado_em?: string;
}

export interface LoginRequest {
  email?: string;
  senha?: string;
}

export interface CadastroRequest {
  nome?: string;
  email?: string;
  senha?: string;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}

export interface ApiResponse<T> {
  success: boolean;
  mensagem: string;
  dados?: T;
  erro?: unknown;
}
