import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Resultado } from '../types/type';

@Injectable({
  providedIn: 'root'
})
export class PassagensService {
  private httpClient = inject(HttpClient);

  private url = environment.apiUrl;

  getPassagens(search: any) {
    const params = search;
    return this.httpClient.get<Resultado>(`${this.url}/passagem/search`, { params })
  }
}
