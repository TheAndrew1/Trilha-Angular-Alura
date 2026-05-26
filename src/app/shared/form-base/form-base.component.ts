import { Component, EventEmitter, inject, Input, Output, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { UnidadeFederativa } from '../../core/types/type';
import { FormularioService } from '../../core/services/formulario.service';
import { FormValidations } from '../form-validation';

@Component({
  selector: 'app-form-base',
  templateUrl: './form-base.component.html',
  styleUrl: './form-base.component.scss'
})
export class FormBaseComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private formularioService = inject(FormularioService);

  @Input() perfilComponent!: boolean;
  @Input() titulo = "Crie sua conta";
  @Input() textoBotao = "CADASTRAR";
  @Output() acaoClique: EventEmitter<any> = new EventEmitter<any>();
  @Output() sair: EventEmitter<any> = new EventEmitter<any>();

  cadastroForm!: FormGroup;
  estadoControl = new FormControl<UnidadeFederativa | null>(null, Validators.required);

  ngOnInit() {
    this.cadastroForm = this.formBuilder.group({
      nome: [null, Validators.required],
      nascimento: [null, [Validators.required]],
      cpf: [null, [Validators.required]],
      cidade: [null, Validators.required],
      email: [null, [Validators.required, Validators.email]],
      senha: [null, [Validators.required, Validators.minLength(3)]],
      genero: ['outro'],
      telefone: [null, Validators.required],
      estado: this.estadoControl,
      confirmarEmail: [null, [Validators.required, Validators.email, FormValidations.equalTo("email")]],
      confirmarSenha: [null, [Validators.required, Validators.minLength(3), FormValidations.equalTo("senha")]],
      aceitarTermos: [null, [Validators.requiredTrue]]
    });

    if(this.perfilComponent) {
      this.cadastroForm.get("aceitarTermos")?.setValidators(null);
    } else {
      this.cadastroForm.get("aceitarTermos")?.setValidators([Validators.requiredTrue]);
    }

    this.cadastroForm.get("aceitarTermos")?.updateValueAndValidity();

    this.formularioService.setCadastro(this.cadastroForm);
  }

  executarAcao() {
    this.acaoClique.emit();
  }

  deslogar() {
    this.sair.emit();
  }
}