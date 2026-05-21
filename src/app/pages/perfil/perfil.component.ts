import { Component, inject } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { Router } from '@angular/router';
import { PessoaUsuaria } from '../../core/types/type';
import { TokenService } from '../../core/services/token.service';
import { CadastroService } from '../../core/services/cadastro.service';
import { FormGroup } from '@angular/forms';
import { FormularioService } from '../../core/services/formulario.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss'
})
export class PerfilComponent {
  private router = inject(Router);
  private userService = inject(UserService);
  private tokenService = inject(TokenService);
  private cadastroService = inject(CadastroService);
  private formularioService = inject(FormularioService);

  token = "";
  nome = "";
  cadastro!: PessoaUsuaria;
  form!: FormGroup<any> | null;

  ngOnInit() {
    this.token = this.tokenService.retornarToken();
    this.cadastroService.buscarCadastro(this.token).subscribe(cadastro => {
      this.cadastro = cadastro;
      this.nome = this.cadastro.nome;
      this.carregarFormulario();
    })
  }

  carregarFormulario() {
    this.form = this.formularioService.getCadastro();
    this.form?.patchValue({
      nome: this.cadastro.nome,
      nascimento: this.cadastro.nascimento,
      cpf: this.cadastro.cpf,
      telefone: this.cadastro.telefone,
      email: this.cadastro.email,
      senha: this.cadastro.senha,
      cidade: this.cadastro.cidade,
      estado: this.cadastro.estado,
      genero: this.cadastro.genero,
    });
  }

  deslogar() {
    this.userService.logout();
    this.router.navigate(["/login"])
  }

  atualizar() {
    console.log("TESTE");
  }
}
