import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PessoaUsuaria } from '../../core/types/type';
import { FormGroup } from '@angular/forms';
import { FormularioService } from '../../core/services/formulario.service';
import { CadastroService } from '../services/cadastro.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss'
})
export class PerfilComponent implements OnInit {
  private router = inject(Router);
  private userService = inject(UserService);
  private cadastroService = inject(CadastroService);
  private formularioService = inject(FormularioService);

  nome = "";
  cadastro!: PessoaUsuaria;
  form!: FormGroup | null;

  ngOnInit() {
    this.cadastroService.buscarCadastro().subscribe(cadastro => {
      this.cadastro = cadastro;
      this.nome = this.cadastro.nome;
      this.carregarFormulario();
    });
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
    this.router.navigate(["/login"]);
  }

  atualizar() {
    console.log("TESTE");
  }
}
