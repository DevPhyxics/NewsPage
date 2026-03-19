import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthCookieService } from './authCookie.service';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    private authToken: string = '';
    constructor(private http: HttpClient, private cookieService: AuthCookieService, private router: Router) { }

    getAuthToken() {
        return this.authToken;
    }

    register(userData: { username: string; password: string }): Observable<any> {
        return this.http.post(`auth/register`, userData, { withCredentials: true }).pipe(
            tap((result: any) => {
                this.cookieService.setName(userData.username);
                this.cookieService.setAuthenticated(true)
                this.authToken = result.token;
            })
        );
    }

    login(credentials: { username: string; password: string }): Observable<any> {
        return this.http.post(`auth/login`, credentials, { withCredentials: true })
            .pipe(
                tap((result: any) => {

                    this.cookieService.setName(credentials.username);
                    this.cookieService.setAuthenticated(true)
                    this.authToken = result.token;
                })
            );
    }

    logout() {
        return this.http.post(`auth/logout`, { withCredentials: true })
            .pipe(
                tap(() => {
                    this.cookieService.logout();
                    this.router.navigate(['/']);
                    this.authToken = '';
                })
            );
    }
}