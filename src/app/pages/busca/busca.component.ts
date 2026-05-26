import { Component, inject, OnInit } from '@angular/core';
import { PassagensService } from '../../core/services/passagens.service';
import { DadosBusca, Destaques, Passagem } from '../../core/types/type';
import { FormBuscaService } from '../../core/services/form-busca.service';

@Component({
  selector: 'app-busca',
  templateUrl: './busca.component.html',
  styleUrl: './busca.component.scss'
})
export class BuscaComponent implements OnInit {
  private passagemService = inject(PassagensService);
  private formBuscaService = inject(FormBuscaService);

  passagens: Passagem[] = [];
  destaques?: Destaques;

  ngOnInit() {
    const buscaPadrao: DadosBusca = {
      dataIda: new Date().toISOString(),
      pagina: 1,
      porPagina: 25,
      somenteIda: false,
      passageirosAdultos: 1,
      tipo: "Executiva"
    };

    const busca = this.formBuscaService.formEstaValido ? this.formBuscaService.obterDadosDeBusca() : buscaPadrao;
    this.passagemService.getPassagens(busca).subscribe(res => {
      this.passagens = res.resultado;
      this.formBuscaService.formBusca.patchValue({
        precoMin: res.precoMin,
        precoMax: res.precoMax
      });
    });
  }

  busca(event: any) {
    this.passagemService.getPassagens(event).subscribe(res => {
      this.passagens = res.resultado;
      this.destaques = this.passagemService.obterPassagensDestaques(this.passagens);
    });
  }
}
