import { inject, Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ModalComponent } from '../../shared/modal/modal.component';
import { MatChipSelectionChange } from '@angular/material/chips';
import { DadosBusca, UnidadeFederativa } from '../types/type';

@Injectable({
  providedIn: 'root'
})
export class FormBuscaService {
  dialog = inject(MatDialog);

  formBusca!: FormGroup;

  constructor() {
    const somenteIda = new FormControl(false, [Validators.required]);
    const dataVolta = new FormControl(null, [Validators.required]);

    this.formBusca = new FormGroup({
      somenteIda,
      partida: new FormControl("", [Validators.required]),
      chegada: new FormControl("", [Validators.required]),
      tipo: new FormControl("Econômica"),
      adultos: new FormControl(1),
      criancas: new FormControl(0),
      bebes: new FormControl(0),
      dataIda: new FormControl(null, [Validators.required]),
      dataVolta,
      conexoes: new FormControl(null),
      companhias: new FormControl(null),
      precoMin: new FormControl(null),
      precoMax: new FormControl(null)
    });

    somenteIda.valueChanges.subscribe(somenteIda => {
      if(somenteIda) {
        dataVolta.disable();
        dataVolta.setValidators(null);
      } else{
        dataVolta.enable();
        dataVolta.setValidators([Validators.required]);
      }
    });
  }

  getControl<T>(name: string) {
    return this.formBusca.get(name) as FormControl<T>;
  }

  obterDadosDeBusca() {
    const dataIdaControl = this.getControl<Date>('dataIda');
    const dadosBusca: DadosBusca = {
      pagina: 1,
      porPagina: 50,
      somenteIda: this.getControl<boolean>("somenteIda").value,
      origemId: this.getControl<UnidadeFederativa>("partida").value.id,
      destinoId: this.getControl<UnidadeFederativa>("chegada").value.id,
      tipo: this.getControl<string>("tipo").value,
      passageirosAdultos: this.getControl<number>("adultos").value,
      passageirosCriancas: this.getControl<number>("criancas").value,
      passageirosBebes: this.getControl<number>("bebes").value,
      dataIda: dataIdaControl.value.toISOString()
    };
    const dataVoltaControl = this.getControl<Date>("dataVolta");
    if(dataVoltaControl.value) {
      dadosBusca.dataVolta = dataVoltaControl.value.toISOString();
    }

    const conexoesControl = this.getControl<number>("conexoes");
    if(conexoesControl.value) {
      dadosBusca.conexoes = conexoesControl.value;
    }

    const precoMinControl = this.getControl<number>("precoMin");
    if(precoMinControl.value) {
      dadosBusca.precoMin = precoMinControl.value;
    }

    const precoMaxControl = this.getControl<number>("precoMax");
    if(precoMaxControl.value) {
      dadosBusca.precoMax = precoMaxControl.value;
    }

    const companhiasControl = this.getControl<number[]>("companhias");
    if(conexoesControl.value) {
      dadosBusca.companhiasId = companhiasControl.value;
    }

    return dadosBusca;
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

  get formEstaValido() {
    return this.formBusca.valid;
  }
}
