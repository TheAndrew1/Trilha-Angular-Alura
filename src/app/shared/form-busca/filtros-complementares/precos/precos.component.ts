import { Component, inject, OnInit } from '@angular/core';
import { PassagensService } from '../../../../core/services/passagens.service';
import { FormBuscaService } from '../../../../core/services/form-busca.service';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-precos',
  templateUrl: './precos.component.html',
  styleUrl: './precos.component.scss'
})
export class PrecosComponent implements OnInit {
  passagemService = inject(PassagensService);
  private formBuscaService = inject(FormBuscaService);

  precoMin!: FormControl<number>;
  precoMax!: FormControl<number>;

  ngOnInit() {
    this.precoMin = this.formBuscaService.getControl("precoMin");
    this.precoMax = this.formBuscaService.getControl("precoMax");
  }
}