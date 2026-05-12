import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  successMessage = '';
  errorMessage = '';

  registerForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['Participant', [Validators.required]],
  });

  constructor(
    private readonly userService: UserService,
    private readonly router: Router,
  ) {}

  submit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';
    this.userService.register(this.registerForm.getRawValue() as any).subscribe({
      next: () => {
        this.successMessage = 'Registration successful. Please login.';
        this.registerForm.reset({ role: 'Participant' });
        setTimeout(() => this.router.navigate(['/login']), 800);
      },
      error: () => {
        this.errorMessage = 'Registration failed. Try a different email.';
      },
    });
  }
}
