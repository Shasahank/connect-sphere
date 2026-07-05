import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-feed-filter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './feed-filter.html',
  styleUrl: './feed-filter.scss',
})
export class FeedFilter {
  search = signal('');
  showMyPostsOnly = signal(false);

  // 🔥 emit filter changes
  filterChanged = output<{
    searchQuery: string;
    showMyPostsOnly: boolean;
  }>();

  onSearchChange(value: string) {
    this.search.set(value);
    this.emitFilter();
  }

  toggleMyPosts() {
    this.showMyPostsOnly.update((v) => !v);
    this.emitFilter();
  }

  emitFilter() {
    this.filterChanged.emit({
      searchQuery: this.search(),
      showMyPostsOnly: this.showMyPostsOnly(),
    });
  }
}
