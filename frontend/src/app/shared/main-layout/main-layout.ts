import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  private readonly authService = inject(AuthService);

  readonly currentYear = new Date().getFullYear();
  readonly accountName = this.authService.accountName;

  login(): void {
    this.authService.login();
  }

  logout(): void {
    this.authService.logout();
  }
}
