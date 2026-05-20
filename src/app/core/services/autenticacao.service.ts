import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AutenticacaoService {
  private httpClient = inject(HttpClient);

  private url = environment.apiUrl;

  autenticar(email: string, senha: string) {
    return this.httpClient.post(this.url+"/auth/login", { email, senha });
  }
}
