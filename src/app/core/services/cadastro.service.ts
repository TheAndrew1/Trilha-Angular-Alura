import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PessoaUsuaria } from '../types/type';

@Injectable({
  providedIn: 'root'
})
export class CadastroService {
  private httpClient = inject(HttpClient);

  private apiUrl: string = environment.apiUrl;

  cadastrar(usuario: PessoaUsuaria) {
    return this.httpClient.post<PessoaUsuaria>(`${this.apiUrl}/auth/cadastro`, usuario);
  }
}
