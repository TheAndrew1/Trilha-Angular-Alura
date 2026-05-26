import { inject, Injectable } from '@angular/core';
import { TokenService } from './token.service';
import { BehaviorSubject } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { PessoaUsuaria } from '../../core/types/type';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private tokenService = inject(TokenService);

  private userSubject = new BehaviorSubject<PessoaUsuaria | null>(null);

  constructor() {
    if(this.tokenService.possuiToken()) {
      this.decodificarJwt();
    }
  }

  decodificarJwt() {
    const token = this.tokenService.retornarToken();
    const user = jwtDecode(token) as PessoaUsuaria;
    this.userSubject.next(user);
  }

  retornarUser() {
    return this.userSubject.asObservable();
  }

  salvarToken(token: string) {
    this.tokenService.salvarToken(token);
    this.decodificarJwt();
  }

  logout() {
    this.tokenService.excluirToken();
    this.userSubject.next(null);

  }

  estaLogado() {
    return this.tokenService.possuiToken();
  }
}
