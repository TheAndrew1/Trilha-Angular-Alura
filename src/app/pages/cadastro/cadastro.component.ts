import { Component, inject } from '@angular/core';
import { FormularioService } from '../../core/services/formulario.service';
import { CadastroService } from '../../core/services/cadastro.service';
import { PessoaUsuaria } from '../../core/types/type';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent {
  private formularioService = inject(FormularioService);
  private cadastroService = inject(CadastroService);

  cadastrar() {
    const formCadastro = this.formularioService.getCadastro();
    if(formCadastro?.valid) {
      const novoUsuario = formCadastro.getRawValue() as PessoaUsuaria;
      console.log(novoUsuario);
      this.cadastroService.cadastrar(novoUsuario).subscribe({
        next: response => console.log(response),
        error: erro => console.log(erro)
      });
    }
  }
}
