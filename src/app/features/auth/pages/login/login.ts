import { Component, inject } from '@angular/core';
import { AuthService } from '../../../../core/services/auth';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';

import * as AuthActions from './../../../../core/store/auth/auth.actions';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  public router = inject(Router);

  private store = inject(Store);

  errorMessage = '';

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    this.authService
      .login({
        email: email!,
        password: password!,
      })
      .subscribe({
        next: (res) => {
          if (res.length > 0) {
            const user = res[0];

            const token = 'jwt.fake.token.' + Date.now();

            this.store.dispatch(AuthActions.loginSuccess({ user, token }));

            this.authService.setSession(user);
            this.router.navigate(['/feed']);
          } else {
            this.errorMessage = 'Invalid email or password';
          }
        },
        error: () => {
          this.errorMessage = 'Something went wrong';
        },
      });
  }
}
