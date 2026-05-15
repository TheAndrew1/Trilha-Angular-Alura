import { Component, inject } from '@angular/core';
import { PromocaoService } from '../../core/services/promocao.service';
import { Depoimento, Promocao } from '../../core/types/type';
import { DepoimentoService } from '../../core/services/depoimento.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  promocaoService = inject(PromocaoService);
  depoimentoService = inject(DepoimentoService);

  promocoes!: Promocao[];
  depoimentos!: Depoimento[];

  ngOnInit() {
    this.promocaoService.listar().subscribe(resposta => this.promocoes = resposta);
    this.depoimentoService.listar().subscribe(resposta => this.depoimentos = resposta);
  }
}
