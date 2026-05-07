import { Component, inject } from '@angular/core';
import { PromocaoService } from '../../core/services/promocao.service';
import { Promocao } from '../../core/types/type';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  promocaoService = inject(PromocaoService);

  promocoes!: Promocao[];

  ngOnInit() {
    this.promocaoService.listar().subscribe(resposta => this.promocoes = resposta);
  }
}
