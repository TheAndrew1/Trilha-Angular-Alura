import { Component, inject } from '@angular/core';
import { FormularioService } from '../../core/services/formulario.service';
import { CadastroService } from '../../core/services/cadastro.service';
import { PessoaUsuaria } from '../../core/types/type';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent {
  private formularioService = inject(FormularioService);
  private cadastroService = inject(CadastroService);
  private router = inject(Router);

  cadastrar() {
    const formCadastro = this.formularioService.getCadastro();
    if(formCadastro?.valid) {
      const novoUsuario = formCadastro.getRawValue() as PessoaUsuaria;
      this.cadastroService.cadastrar(novoUsuario).subscribe({
        next: response => {
          this.router.navigate(["/login"]);
        },
        error: erro => console.log(erro)
      });
    }
  }
}
