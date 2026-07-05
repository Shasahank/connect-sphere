import { Component, effect, input, model, output, signal } from '@angular/core';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.html',
  styleUrl: './post-card.scss',
})
export class PostCard {
  post = input<any>();
  user = input<any>();

  likeClicked = output<void>();

  likeCount = model<number>(0);

  showComments = signal(false);

  constructor() {
    effect(() => {
      const p = this.post();
      if (p) {
        this.likeCount.set(p.likes || 0);
      }
    });
  }

  like() {
    this.likeCount.update((v) => v + 1);
    this.likeClicked.emit();
  }

  toggleComments() {
    this.showComments.update((v) => !v);
  }
}
