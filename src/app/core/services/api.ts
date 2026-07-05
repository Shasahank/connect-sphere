import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

// 🔥 IMPORT CONSTANT
import { API_ENDPOINTS } from './../../shared/constants/api.constants';
import { environment } from './../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private http = inject(HttpClient);

  private baseUrl = environment.apiUrl;

  // ================= POSTS =================
  getAllPosts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}${API_ENDPOINTS.POSTS}`);
  }

  updatePostLike(postId: string, likes: number) {
    return this.http.patch(`${this.baseUrl}${API_ENDPOINTS.POSTS}/${postId}`, { likes });
  }

  // ================= USERS =================
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}${API_ENDPOINTS.USERS}`);
  }

  updateUser(user: any) {
    return this.http.patch(`${this.baseUrl}${API_ENDPOINTS.USERS}/${user.id}`, user);
  }

  // ================= MESSAGES =================

  // 🔥 GET ALL CONVERSATIONS
  getConversations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}${API_ENDPOINTS.CONVERSATIONS}`);
  }

  // 🔥 GET MESSAGES FOR A CONVERSATION
  getMessages(conversationId: number) {
    return this.http
      .get<any[]>(`${this.baseUrl}${API_ENDPOINTS.MESSAGES}`)
      .pipe(
        map((messages) =>
          messages.filter((m) => Number(m.conversationId) === Number(conversationId)),
        ),
      );
  }

  // 🔥 SEND MESSAGE
  sendMessage(message: any) {
    return this.http.post(`${this.baseUrl}${API_ENDPOINTS.MESSAGES}`, message);
  }
}
