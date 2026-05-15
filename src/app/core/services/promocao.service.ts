import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Promocao } from '../types/type';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PromocaoService {
  private httpClient = inject(HttpClient);

  private apiUrl: string = environment.apiUrl;

  listar() {
    return this.httpClient.get<Promocao[]>(`${this.apiUrl}/promocoes`);
  }
}
