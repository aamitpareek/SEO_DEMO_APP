import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, Observable, of, throwError } from 'rxjs';
import { Auth } from '../auth';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
   const authService = inject(Auth);

  req = req.clone({
    setHeaders: {
      'Cache-Control':  'no-cache, no-store, must-revalidate, post-check=0, pre-check=0 public, max-age=300',
      'Pragma': 'no-store, no-cache',
      'Expires': '0',
      Authorization: `Bearer ${authService.getToken()}`,
    },
  });

  return next(req).pipe(
    catchError(err => handleError(err, authService.getToken(), authService))
  );
};


function handleError(
err: HttpErrorResponse, p0: string | null, authService: Auth): Observable<any> {
  if (err.status === 401 || err.status === 403) {
    // navigate / delete cookies or perform other actions
    
    // authService.onLogonOut();
    authService.authState.next(false);

    // Handling the error without rethrowing it
    return of(err.message); // Or use EMPTY if no value needs to be returned
  }

  return throwError(err); // Allow other errors to propagate
}