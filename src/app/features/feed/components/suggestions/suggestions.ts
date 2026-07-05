import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../../core/services/api';
import { Store } from '@ngrx/store';
import * as AuthSelectors from './../../../../core/store/auth/auth.selector';

@Component({
  selector: 'app-suggestions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './suggestions.html',
  styleUrls: ['./suggestions.scss'],
})
export class Suggestions implements OnInit {
  private api = inject(ApiService);
  private store = inject(Store);

  users = signal<any[]>([]);
  currentUserId: any;

  ngOnInit() {
    this.store.select(AuthSelectors.selectUser).subscribe((u) => {
      this.currentUserId = u?.id;

      this.api.getUsers().subscribe((users) => {
        // 🔥 remove logged-in user
        const filtered = users.filter((usr) => String(usr.id) !== String(this.currentUserId));

        this.users.set(filtered.slice(0, 5)); // limit
      });
    });
  }
}
