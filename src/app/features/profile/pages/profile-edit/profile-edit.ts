import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';

import * as AuthSelectors from '../../../../core/store/auth/auth.selector';
import * as UsersActions from '../../../../core/store/users/users.actions';

import { forbiddenHeadlineValidator } from '../../../../core/validators/headline.validator';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile-edit.html',
  styleUrl: './profile-edit.scss',
})
export class ProfileEdit implements OnInit {
  private fb = inject(FormBuilder);
  private store = inject(Store);

  // ✅ Logged-in user
  user$ = this.store.select(AuthSelectors.selectUser);

  // ✅ Keep current user snapshot
  currentUser: any;

  // ✅ Form
  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    headline: ['', Validators.required, forbiddenHeadlineValidator],
    company: [''],
  });

  ngOnInit() {
    // 🔥 Get user + prefill form
    this.user$.subscribe((user) => {
      console.log('CURRENT USER:', user);

      if (user) {
        this.currentUser = user; // ✅ store full user
        this.form.patchValue(user);
      }
    });

    // 🔥 Debug async validator
    this.form.controls.headline.statusChanges.subscribe((status) => {
      console.log('HEADLINE STATUS:', status);
    });
  }

  onSubmit() {
    if (this.form.invalid || !this.currentUser) return;

    const updatedUser = {
      ...this.currentUser, // ✅ keep email, avatar, etc.
      ...this.form.value, // ✅ overwrite edited fields
    };

    console.log('FINAL USER TO UPDATE:', updatedUser);

    this.store.dispatch(
      UsersActions.updateUser({
        user: updatedUser, // ✅ FULL USER OBJECT
      }),
    );
  }
}
