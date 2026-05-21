import { Component, inject } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss'
})
export class PerfilComponent {
  private router = inject(Router);
  private userService = inject(UserService);

  deslogar() {
    this.userService.logout();
    this.router.navigate(["/login"])
  }

  atualizar() {
    console.log("TESTE");
  }
}
