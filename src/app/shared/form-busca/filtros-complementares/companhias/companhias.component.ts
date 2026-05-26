import { Component, inject, OnInit } from '@angular/core';
import { FormBuscaService } from '../../../../core/services/form-busca.service';
import { Companhia } from '../../../../core/types/type';
import { FormControl } from '@angular/forms';
import { CompanhiaService } from '../../../../core/services/companhia.service';

@Component({
  selector: 'app-companhias',
  templateUrl: './companhias.component.html',
  styleUrl: './companhias.component.scss'
})
export class CompanhiasComponent implements OnInit {
  private companhiaService = inject(CompanhiaService);
  private formBuscaService = inject(FormBuscaService);

  companhias: Companhia[] = [];
  selecionadas: Companhia[] = [];

  companhiasControl!: FormControl<number[] | null>;

  ngOnInit(): void {
    this.companhiasControl = this.formBuscaService.getControl<number[] | null>('companhias');
    this.companhiaService.listar().subscribe(
      res => {
        this.companhias = res;
      }
    );
    this.companhiasControl.valueChanges.subscribe(value => {
      if (!value) {
        this.selecionadas = [];
      }
    });
  }

  alternarCompanhia(companhia: Companhia, checked: boolean): void {
    if (!checked) {
      this.selecionadas = this.selecionadas.filter(comp => comp != companhia);
    } else {
      this.selecionadas.push(companhia);
    }
    this.formBuscaService.formBusca.patchValue({
      companhias: this.selecionadas.map(comp => Number(comp.id))
    });
  }
  companhiaSelecionada(companhia: Companhia): boolean {

    return this.selecionadas.includes(companhia);
  }
}