import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  // 🔥 stream of notifications
  private notificationsSubject = new Subject<any>();

  notifications$ = this.notificationsSubject.asObservable();

  constructor() {
    this.startFakeNotifications();
  }

  // 🔥 simulate real-time notifications
  startFakeNotifications() {
    setInterval(() => {
      const fakeNotification = this.generateFakeNotification();

      console.log('NEW NOTIFICATION:', fakeNotification);

      this.notificationsSubject.next(fakeNotification);
    }, 5000); // every 5 sec
  }

  generateFakeNotification() {
    const users = ['John', 'Jane', 'Alex', 'Shashank'];

    const randomUser = users[Math.floor(Math.random() * users.length)];

    return {
      message: `${randomUser} liked your post`,
      time: new Date().toLocaleTimeString(),
    };
  }
}
