import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { tap } from 'rxjs';
import { UserService } from './user.service';

interface AuthResnse {
  access_token: string
}

@Injectable({
  providedIn: 'root'
})
export class AutenticacaoService {
  private httpClient = inject(HttpClient);
  private userService = inject(UserService);

  private url = environment.apiUrl;

  autenticar(email: string, senha: string) {
    return this.httpClient.post<AuthResnse>(this.url+"/auth/login",
      { email, senha },
      { observe: "response" }
    ).pipe(
      tap((response) => {
        const authToken = response.body?.access_token || "";
        this.userService.salvarToken(authToken);
      })
    );
  }
}
