import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuscaService } from '../../../core/services/form-busca.service';

@Component({
  selector: 'app-filtros-complementares',
  templateUrl: './filtros-complementares.component.html',
  styleUrl: './filtros-complementares.component.scss'
})
export class FiltrosComplementaresComponent {
  private formBuscaService = inject(FormBuscaService);

  @Output() realizarBusca = new EventEmitter();

  busca() {
    if(!this.formBuscaService.formEstaValido) {
      this.formBuscaService.formBusca.markAllAsTouched();
      window.scroll({
        top: 0,
        left: 0,
        behavior: "smooth"
      })
    }
    this.realizarBusca.emit(this.formBuscaService.obterDadosDeBusca());
  }
}
