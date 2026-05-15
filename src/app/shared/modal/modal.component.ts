import { Component, inject } from '@angular/core';
import { FormBuscaService } from '../../core/services/form-busca.service';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent {
  formBuscaService = inject(FormBuscaService);

  console() {
    console.log(this.formBuscaService.formBusca.value);
  }
}
