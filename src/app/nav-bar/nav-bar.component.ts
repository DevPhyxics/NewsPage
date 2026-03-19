import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthCookieService } from '../services/authCookie.service';
import { CommonModule } from '@angular/common';
import { Observable, takeUntil, takeWhile, tap } from 'rxjs';
import { AuthService } from '../services/auth.service';

declare var bootstrap: any;

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss'
})
export class NavBarComponent implements OnInit, OnDestroy {
  name: string = '';
  isAuthenticated: boolean = false;
  private destroyed: boolean = false;
  constructor(
    private authCookieService: AuthCookieService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.authCookieService
      .isAuthenticated()
      .pipe(
        takeWhile(() => !this.destroyed))
      .subscribe(authStatus => {
        this.isAuthenticated = authStatus;
      });

    this.authCookieService.getName()
      .pipe(
        takeWhile(() => !this.destroyed))
      .subscribe(name => {
        this.name = name;
      });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
  }

  logOut() {
    this.authService.logout()
      .subscribe();
  }

  penLogoutModal() {
    const modalElement = document.getElementById('logoutModal');
    const modalInstance = new bootstrap.Modal(modalElement);
    modalInstance.show();
  }

  confirmLogout() {
    // Logic for logout
    console.log('Logged out');
    // Call your logout function here
    this.logOut();
  }
}
