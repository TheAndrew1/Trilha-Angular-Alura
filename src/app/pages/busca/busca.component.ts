import { Component, inject } from '@angular/core';
import { PassagensService } from '../../core/services/passagens.service';
import { Passagem } from '../../core/types/type';
import { FormBuscaService } from '../../core/services/form-busca.service';

@Component({
  selector: 'app-busca',
  templateUrl: './busca.component.html',
  styleUrl: './busca.component.scss'
})
export class BuscaComponent {
  private passagemService = inject(PassagensService);
  private formBuscaService = inject(FormBuscaService);

  passagens: Passagem[] = [];

  ngOnInit() {
    const buscaPadrao = {
      data: new Date().toISOString,
      pagina: 1,
      porPagina: 25,
      somenteida: false,
      passageirosAdultos: 1,
      tipo: "Executiva"
    }

    const busca = this.formBuscaService.formEstaValido ? this.formBuscaService.obterDadosDeBusca() : buscaPadrao;
    this.passagemService.getPassagens(busca).subscribe(res => {
      this.passagens = res.resultado;
    });
  }

  busca(event: any) {
    this.passagemService.getPassagens(event).subscribe(res => {
      this.passagens = res.resultado;
    });
  }
}
