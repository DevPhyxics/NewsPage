import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { LoginComponent } from '../login/login.component';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const BASE_URL = 'http://localhost:5243/api/';

@Injectable()
export class HttpInterceptorService implements HttpInterceptor {

  constructor(private router: Router,
    private authService: AuthService
  ) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const modifiedUrl = BASE_URL + req.url;
    const modifiedReq = req.clone({
      url: modifiedUrl,
      setHeaders: {
        "Content-Type": "application/json",
        "Authorization": 'Bearer ' + this.authService.getAuthToken(),
      }
    });

    return next.handle(modifiedReq).pipe(
      map((event: HttpEvent<any>) => {
        if (event instanceof HttpResponse) {
          const apiResult = event.body;

          if (apiResult && typeof apiResult.isSuccess !== 'undefined') {
            return event.clone({ body: apiResult.data });
          }
        }
        return event;
      }),
      catchError((httpErrorResponse) => {

        if (httpErrorResponse.status === 401) {
          this.authService.logout();
          this.router.navigate(['/login']);
        }

        const parsedError = httpErrorResponse.error.error;
        return throwError(() => parsedError);
      })
    );
  }
}
