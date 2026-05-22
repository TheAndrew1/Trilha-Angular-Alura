import { Component, inject } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { Router } from '@angular/router';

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
