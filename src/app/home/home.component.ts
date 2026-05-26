import { Component, inject, OnInit } from '@angular/core';
import { Depoimento, Promocao } from '../core/types/type';
import { Router } from '@angular/router';
import { PromocaoService } from './services/promocao.service';
import { DepoimentoService } from './services/depoimento.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  promocaoService = inject(PromocaoService);
  depoimentoService = inject(DepoimentoService);
  router = inject(Router);

  promocoes!: Promocao[];
  depoimentos!: Depoimento[];

  ngOnInit() {
    this.promocaoService.listar().subscribe(resposta => this.promocoes = resposta);
    this.depoimentoService.listar().subscribe(resposta => this.depoimentos = resposta);
  }

  navegarParaBusca(event: any) {
    this.router.navigate(["/busca"]);
  }
}
