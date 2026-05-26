import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { DadosBusca, Destaques, Passagem, Resultado } from '../types/type';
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

  obterPassagensDestaques(passagem: Passagem[]): Destaques | undefined {
    if (!passagem.length) {
      return undefined;
    }
    const ordenadoPorTempo = [...passagem].sort(
      (a, b) => a.tempoVoo - b.tempoVoo
    );
    const ordenadoPorPreco = [...passagem].sort((a, b) => a.total - b.total);

    const maisRapida = ordenadoPorTempo[0];
    const maisBarata = ordenadoPorPreco[0];

    const ordenadoPorMedia = [...passagem].sort((a, b) => {
      const pontuacaoA =
        (a.tempoVoo / maisBarata.tempoVoo + a.total / maisBarata.total) / 2;
      const pontuacaoB =
        (b.tempoVoo / maisBarata.total + b.total / maisBarata.total) / 2;
      return pontuacaoA - pontuacaoB;
    });
    const sugerida = ordenadoPorMedia[0];

    return { maisRapida, maisBarata, sugerida };
  }
}
