import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

function usernameValidator(control: any) {
  const usernamePattern = /^[A-Za-z]+$/; // Regex to only allow letters (no spaces)
  if (control.value && !usernamePattern.test(control.value)) {
    return { invalidUsername: true }; // Custom error if invalid username
  }
  return null; // No error
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup = new FormGroup({});
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, usernameValidator]],  // Email validation
      password: ['', [Validators.required, Validators.minLength(4)]],  // Password validation
      confirmPassword: ['', [Validators.required, Validators.minLength(4)]]  // Confirm password field
    }, {
      validators: this.passwordsMatchValidator  // Custom validator to check if passwords match
    });
  }

  passwordsMatchValidator(group: FormGroup): { [key: string]: boolean } | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;

    return password === confirmPassword ? null : { 'passwordsMismatch': true };
  }

  passwordsMatch(): boolean {
    return this.registerForm.get('password')?.value === this.registerForm.get('confirmPassword')?.value;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      return;
    }

    const { username, password } = this.registerForm.value;
    this.authService.logout().subscribe();

    this.authService.register({ username, password }).subscribe({
      next: (response) => {
        this.router.navigate(['/']); // Redirect to login page on successful registration
      },
      error: (error) => {
        this.errorMessage = error.details || 'Registration failed. Please try again.';
      }
    });
  }
}