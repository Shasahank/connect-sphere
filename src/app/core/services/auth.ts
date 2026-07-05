import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  private token = signal<string | null>(null);
  private user = signal<any>(null);

  isAuthenticated = computed(() => !!this.token());

  signup(data: any) {
    return this.http.post(`${environment.apiUrl}/users`, data);
  }

  login(credentials: { email: string; password: string }) {
    return this.http.get<any[]>(`${environment.apiUrl}/users?email=${credentials.email}`).pipe(
      map((users) => {
        const user = users.find((u) => u.password === credentials.password);

        return user ? [user] : [];
      }),
    );
  }

  setSession(user: any) {
    const fakeToken = 'jwt.fake.token.' + Date.now();

    this.token.set(fakeToken);
    this.user.set(user);
  }

  getUser() {
    return this.user();
  }

  logout() {
    this.token.set(null);
    this.user.set(null);
  }
}
