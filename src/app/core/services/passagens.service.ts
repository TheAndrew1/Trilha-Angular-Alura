import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { DadosBusca, Resultado } from '../types/type';
import { take } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassagensService {
  private httpClient = inject(HttpClient);

  precoMin!: number;
  precoMax!: number;

  private url = environment.apiUrl;

  getPassagens(search: DadosBusca) {
    const params = this.converterparametroParaString(search);
    const obs = this.httpClient.get<Resultado>(`${this.url}/passagem/search?` + params);
    obs.pipe(take(1)).subscribe(response => {
      {
        this.precoMin = response.precoMin;
        this.precoMax = response.precoMax;
      }
    });
    return obs;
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
