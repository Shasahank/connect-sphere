import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { authReducer } from './core/store/auth/auth.reducer';
import { postsReducer } from './core/store/posts/posts.reducer';
import { PostsEffects } from './core/store/posts/post.effects';

import { UsersEffects } from './core/store/users/users.effects';
import { usersReducer } from './core/store/users/users.reducers';

import { filtersReducer } from './core/store/filters/filters.reducer';

// 🔥 IMPORT FUNCTION (NOT CLASS)
import { authInterceptor } from './core/interceptors/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    // 🔥 CORRECT WAY
    provideHttpClient(withInterceptors([authInterceptor])),

    provideStore({
      auth: authReducer,
      posts: postsReducer,
      users: usersReducer,
      filters: filtersReducer,
    }),

    provideEffects([PostsEffects, UsersEffects]),

    provideStoreDevtools({
      maxAge: 25,
    }),
  ],
};
