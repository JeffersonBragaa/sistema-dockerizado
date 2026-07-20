import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto, ApiResponse } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private api = 'http://localhost:3000/'; 

  constructor(private http: HttpClient) { }

  cadastrarProduto(produto: Omit<Produto, 'id'>): Observable<ApiResponse<Produto>> {
    let url = this.api + 'cadastrar-produto';
    return this.http.post<ApiResponse<Produto>>(url, produto);
  }

  getProdutos(ordenacao: string = ''): Observable<ApiResponse<Produto[]>> {
    let url = this.api + 'produtosAll';
    if (ordenacao) {
      url += `?ordenacao=${ordenacao}`;
    }
    return this.http.get<ApiResponse<Produto[]>>(url);
  }

  deletarProduto(id: number): Observable<ApiResponse<Produto>> {
    let url = this.api + `remover-produto/${id}`;
    return this.http.delete<ApiResponse<Produto>>(url);
  }

  getProdutoById(id: number): Observable<ApiResponse<Produto>> {
    let url = this.api + `produto/${id}`;
    return this.http.get<ApiResponse<Produto>>(url);
  }

  venderProduto(id: number, quantidadeVendida: number): Observable<ApiResponse<Produto>> {
    let url = this.api + `produtos/${id}/vender`;
    return this.http.post<ApiResponse<Produto>>(url, { quantidade: quantidadeVendida });
  }

  atualizarProduto(id: number, produto: Partial<Produto>): Observable<ApiResponse<Produto>> {
    let url = this.api + `atualizar-produto/${id}`;
    return this.http.put<ApiResponse<Produto>>(url, produto);
  }
}
