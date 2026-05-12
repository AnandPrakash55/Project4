import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from './services/user';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  title = 'Upgrad Virtual Event Management System';

  constructor(
    private readonly userService: UserService,
    private readonly router: Router,
  ) {}

  get isLoggedIn(): boolean {
    return this.userService.isLoggedIn();
  }

  get role(): string {
    return this.userService.getRole().toLowerCase();
  }

  logout(): void {
    this.userService.logout();
    this.router.navigate(['/login']);
  }
}
