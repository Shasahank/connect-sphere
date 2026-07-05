import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpErrorResponse,
} from '@angular/common/http';

import { Store } from '@ngrx/store';
import * as AuthSelectors from './../store/auth/auth.selector';

import { take, switchMap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

// 🔥 IMPORT ERROR SERVICE
import { ErrorService } from './../services/error';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const store = inject(Store);
  const errorService = inject(ErrorService);

  return store.select(AuthSelectors.selectUser).pipe(
    take(1),
    switchMap((user) => {
      let modifiedReq = req;

      // ✅ Attach token
      if (user) {
        const fakeToken = user.email;

        modifiedReq = req.clone({
          setHeaders: {
            Authorization: `Bearer ${fakeToken}`,
          },
        });

        console.log('INTERCEPTOR TOKEN:', fakeToken);
      }

      return next(modifiedReq).pipe(
        catchError((error: HttpErrorResponse) => {
          console.log('GLOBAL ERROR CAUGHT:', error.status);

          // 🔥 CLEAN APPROACH (delegate)
          errorService.handleError(error.status, error);

          return throwError(() => error);
        }),
      );
    }),
  );
};
