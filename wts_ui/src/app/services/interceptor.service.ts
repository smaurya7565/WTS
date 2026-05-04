import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
  HttpResponse,
} from '@angular/common/http';

import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthService } from './auth/auth.service';

@Injectable()
export class InterceptorService implements HttpInterceptor {

  constructor(private authService: AuthService) { }

  private readonly isNotCMSdpoint = (endpoint: string): boolean => {
    const toMatch = ['uploads/user-docs'];
    return toMatch.some((str) => endpoint.includes(str))
  }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let _request = request;
    if (this.authService.getApiToken()) {
      request = request.clone({
        setHeaders: {
          'Authorization': `Bearer ${this.authService.getApiToken() || ''}`,
        },
      });
    }

    return next.handle(request).pipe(tap((event: HttpEvent<any>) => {
      if (event instanceof HttpResponse) {
        // throw new Error('Testing');
      }
      return event;
    }, error => {
      if (error instanceof HttpErrorResponse) {
        if ([401].includes(error.status)) {
          this.authService.deleteUserInfo();
          this.authService.navigateToLogin();
          return;
        }
      }
    }),
    );
  }
}
