import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../autenticacao/services/user.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  private userService = inject(UserService);
  private router = inject(Router);

  user = this.userService.retornarUser();

  logout() {
    this.userService.logout();
    this.router.navigate(["/login"]);
  }
}
