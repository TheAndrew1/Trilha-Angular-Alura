import { Component, inject } from '@angular/core';
import { PassagensService } from '../../core/services/passagens.service';

@Component({
  selector: 'app-busca',
  templateUrl: './busca.component.html',
  styleUrl: './busca.component.scss'
})
export class BuscaComponent {
  private passagemService = inject(PassagensService);

  ngOnInit() {
    const buscaPadrao = {
      data: new Date().toISOString,
      pagina: 1,
      porPagina: 25,
      somenteida: false,
      passageirosAdultos: 1,
      tipo: "Executiva"
    }

    this.passagemService.getPassagens(buscaPadrao).subscribe(res => console.log(res));
  }
}
