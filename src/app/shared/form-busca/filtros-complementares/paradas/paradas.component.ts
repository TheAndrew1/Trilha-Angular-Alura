import { Component, inject, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { FormBuscaService } from '../../../../core/services/form-busca.service';

interface OpcaoDeParada {
  display: string;
  value: string;
}

@Component({
  selector: 'app-paradas',
  templateUrl: './paradas.component.html',
  styleUrl: './paradas.component.scss'
})
export class ParadasComponent implements OnInit {
  private formBuscaService = inject(FormBuscaService);

  opcaoSelecionada: OpcaoDeParada | null = null;
  opcoes: OpcaoDeParada[] = [
    {
      display: "Direto",
      value: "0"
    },
    {
      display: "1 conexão",
      value: "1"
    },
    {
      display: "2 conexões",
      value: "2"
    },
    {
      display: "Mais de 2 conexões",
      value: "3"
    },
  ];
  conexaoControl!: FormControl<number | null>;

  ngOnInit() {
    this.conexaoControl = this.formBuscaService.getControl<number>("conexoes");
    this.conexaoControl.valueChanges.subscribe(value => {
      if(value == null) {
        this.opcaoSelecionada = null;
      }
    });
  }

  alternarParada(opcao: OpcaoDeParada, checked: boolean){
    if(!checked){
      this.opcaoSelecionada = null;
      this.formBuscaService.formBusca.patchValue({
        conexoes: null
      });
      return;
    }
    this.opcaoSelecionada = opcao;
    this.formBuscaService.formBusca.patchValue({
      conexoes: Number(opcao.value)
    });
  }

  paradaSelecionada(opcao: OpcaoDeParada) {
    return this.opcaoSelecionada == opcao;
  }

  incluirParada(opcao: OpcaoDeParada) {
    if(!this.opcaoSelecionada) {
      return false;
    } else {
      return this.opcaoSelecionada.value > opcao.value;
    }
  }
}
