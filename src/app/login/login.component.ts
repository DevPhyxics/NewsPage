import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthCookieService } from '../services/authCookie.service';

function usernameValidator(control: any) {
  const usernamePattern = /^[A-Za-z]+$/; // Regex to only allow letters (no spaces)
  if (control.value && !usernamePattern.test(control.value)) {
    return { invalidUsername: true }; // Custom error if invalid username
  }
  return null; // No error
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup = new FormGroup({});
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private cookieManager: AuthCookieService
  ) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, usernameValidator]],  // Email validation
      password: ['', [Validators.required]]  // Password validation
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }

    this.authService.logout().subscribe();

    const { username, password } = this.loginForm.value;

    this.authService.login({ username, password }).subscribe({
      next: (response) => {
        this.router.navigate(['/']);  // Redirect to dashboard or home page on successful login
      },
      error: (error) => {
        console.log(error)
        this.errorMessage = error.details || 'Login failed. Please check your credentials.';
      }
    });
  }
}