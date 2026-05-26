import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuscaService } from '../../../core/services/form-busca.service';
import { PassagensService } from '../../../core/services/passagens.service';

@Component({
  selector: 'app-filtros-complementares',
  templateUrl: './filtros-complementares.component.html',
  styleUrl: './filtros-complementares.component.scss'
})
export class FiltrosComplementaresComponent {
  formBuscaService = inject(FormBuscaService);
  private passagemService = inject(PassagensService);

  @Output() realizarBusca = new EventEmitter();

  busca() {
    if(!this.formBuscaService.formEstaValido) {
      this.formBuscaService.formBusca.markAllAsTouched();
      window.scroll({
        top: 0,
        left: 0,
        behavior: "smooth"
      });
    }
    this.realizarBusca.emit(this.formBuscaService.obterDadosDeBusca());
  }

  limparFiltros() {
    this.formBuscaService.formBusca.patchValue({
      conexoes: null,
      companhias: null,
      precoMin: this.passagemService.precoMin,
      precoMax: this.passagemService.precoMax
    });
  }
}
