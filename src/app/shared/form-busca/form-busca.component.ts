import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuscaService } from '../../core/services/form-busca.service';

@Component({
  selector: 'app-form-busca',
  templateUrl: './form-busca.component.html',
  styleUrl: './form-busca.component.scss'
})
export class FormBuscaComponent {
  formBuscaService = inject(FormBuscaService);

  @Output() realizarBusca = new EventEmitter();

  buscar() {
    if(this.formBuscaService.formEstaValido) {
      this.realizarBusca.emit(this.formBuscaService.obterDadosDeBusca());
    }
  }
}
