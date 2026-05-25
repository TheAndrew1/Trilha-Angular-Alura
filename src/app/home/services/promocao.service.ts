import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Promocao } from '../../core/types/type';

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
