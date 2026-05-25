import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { DadosBusca, Resultado } from '../types/type';

@Injectable({
  providedIn: 'root'
})
export class PassagensService {
  private httpClient = inject(HttpClient);

  private url = environment.apiUrl;

  getPassagens(search: DadosBusca) {
    const params = this.converterparametroParaString(search);
    return this.httpClient.get<Resultado>(`${this.url}/passagem/search?` + params)
  }

  converterparametroParaString(busca: DadosBusca) {
    const query = Object.entries(busca).map( ([key, value]) => {
      if(!value) {
        return "";
      }
      return `${key}=${value}`;
    })
    .join("&");
    return query;
  }
}
