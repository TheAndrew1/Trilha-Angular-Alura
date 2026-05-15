import { inject, Injectable } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ModalComponent } from '../../shared/modal/modal.component';
import { MatChipSelectionChange } from '@angular/material/chips';

@Injectable({
  providedIn: 'root'
})
export class FormBuscaService {
  dialog = inject(MatDialog);

  formBusca!: FormGroup;

  constructor() {
    this.formBusca = new FormGroup({
      somenteIda: new FormControl(false),
      partida: new FormControl(""),
      chegada: new FormControl(""),
      tipo: new FormControl("Econômica"),
      adultos: new FormControl(1),
      criancas: new FormControl(0),
      bebes: new FormControl(0),
    });
  }

  getControl(name: string) {
    return this.formBusca.get(name) as FormControl;
  }

  alterarValor(evento: MatChipSelectionChange, tipo: string) {
    if(evento.selected) {
      this.formBusca.patchValue({ tipo: tipo});
    }
  }

  openDialog() {
    this.dialog.open(ModalComponent, {
      width: "50%"
    });
  }
}
