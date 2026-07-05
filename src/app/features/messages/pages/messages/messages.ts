import {
  Component,
  inject,
  OnInit,
  signal,
  ViewChild,
  ElementRef,
  AfterViewChecked,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../../core/services/api';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './messages.html',
  styleUrls: ['./messages.scss'],
})
export class Messages implements OnInit, AfterViewChecked {
  private api = inject(ApiService);

  conversations = signal<any[]>([]);
  users = signal<any[]>([]); // 🔥 NEW
  selectedConversation = signal<any | null>(null);
  messages = signal<any[]>([]);

  newMessage = signal('');

  currentUserId = 1;

  @ViewChild('scrollContainer') scrollContainer!: ElementRef;

  ngOnInit() {
    this.loadConversations();
    this.loadUsers(); // 🔥 NEW
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom() {
    try {
      this.scrollContainer.nativeElement.scrollTop =
        this.scrollContainer.nativeElement.scrollHeight;
    } catch {}
  }

  loadConversations() {
    this.api.getConversations().subscribe((data) => {
      const filtered = data.filter((c: any) => c.participantIds.includes(this.currentUserId));

      this.conversations.set(filtered);
    });
  }

  // 🔥 LOAD USERS
  loadUsers() {
    this.api.getUsers().subscribe((data) => {
      this.users.set(data);
    });
  }

  // 🔥 GET OTHER USER NAME
  getOtherUser(convo: any) {
    const participants = convo.participantIds.map((id: any) => Number(id));

    // ✅ Check if logged-in user is part of convo
    if (!participants.includes(this.currentUserId)) {
      return null; // ❌ Ignore invalid conversation
    }

    // ✅ Get other user
    const otherId = participants.find((id: number) => id !== this.currentUserId);

    return this.users().find((u) => Number(u.id) === Number(otherId));
  }

  selectConversation(convo: any) {
    this.selectedConversation.set(convo);

    const convoId = Number(convo.id);

    this.api.getMessages(convoId).subscribe((msgs) => {
      this.messages.set(msgs);
    });
  }

  sendMessage() {
    const convo = this.selectedConversation();
    const text = this.newMessage();

    if (!convo || !text.trim()) return;

    const message = {
      conversationId: Number(convo.id),
      content: text,
      createdAt: new Date().toISOString(),
      authorId: this.currentUserId,
    };

    this.messages.update((prev) => [...prev, message]);
    this.newMessage.set('');

    this.api.sendMessage(message).subscribe();
  }
}
