import { Component, inject } from '@angular/core';
import { FormBuscaService } from '../../core/services/form-busca.service';

@Component({
  selector: 'app-form-busca',
  templateUrl: './form-busca.component.html',
  styleUrl: './form-busca.component.scss'
})
export class FormBuscaComponent {
  formBuscaService = inject(FormBuscaService);

  buscar() {
    console.log(this.formBuscaService.formBusca.value);
  }
}
