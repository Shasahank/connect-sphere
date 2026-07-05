import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../../core/services/api';
import { Store } from '@ngrx/store';
import * as AuthSelectors from './../../../../core/store/auth/auth.selector';

@Component({
  selector: 'app-profile-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-sidebar.html',
  styleUrls: ['./profile-sidebar.scss'],
})
export class ProfileSidebar implements OnInit {
  private api = inject(ApiService);
  private store = inject(Store);

  user = signal<any | null>(null);

  ngOnInit() {
    this.store.select(AuthSelectors.selectUser).subscribe((u) => {
      if (!u) return;

      // 🔥 fetch full user details
      this.api.getUsers().subscribe((users) => {
        const fullUser = users.find((usr) => String(usr.id) === String(u.id));
        this.user.set(fullUser);
      });
    });
  }
}
