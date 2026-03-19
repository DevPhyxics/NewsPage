import { Injectable, OnInit } from '@angular/core';
import { Subject } from '@microsoft/signalr';
import { CookieService } from 'ngx-cookie-service';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthCookieService {
    private name: BehaviorSubject<string> = new BehaviorSubject<string>('');
    private authenticated: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

    constructor(private cookieService: CookieService) {
        this.authenticated.next(this.cookieService.check('AuthToken'));
    }

    setName(name: string) {
        this.name.next(name);
    }

    getName(): Observable<string> {
        return this.name.asObservable();
    }

    isAuthenticated(): Observable<boolean> {
        return this.authenticated.asObservable();
    }

    setAuthenticated(auth: boolean): void {
        this.authenticated.next(auth);
    }

    logout() {
        this.cookieService.delete('AuthToken');
        this.authenticated.next(false);
    }
}
