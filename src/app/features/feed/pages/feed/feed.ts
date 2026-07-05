import {
  Component,
  inject,
  signal,
  AfterViewInit,
  ViewChild,
  ElementRef,
  OnDestroy,
} from '@angular/core';
import { PostCard } from '../../components/post-card/post-card';
import { ProfileSidebar } from '../../components/profile-sidebar/profile-sidebar';
import { Suggestions } from '../../components/suggestions/suggestions';

// NgRx
import { Store } from '@ngrx/store';
import * as PostsActions from '../../../../core/store/posts/posts.actions';
import * as PostsSelectors from '../../../../core/store/posts/posts.selectors';
import * as UsersActions from '../../../../core/store/users/users.actions';
import * as FiltersActions from '../../../../core/store/filters/filters.actions';
import * as FiltersSelectors from '../../../../core/store/filters/filters.selectors';
import * as AuthSelectors from './../../../../core/store/auth/auth.selector';

// RxJS
import { combineLatest } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { FeedFilter } from '../../components/feed-filter/feed-filter';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [PostCard, ProfileSidebar, Suggestions, FeedFilter],
  templateUrl: './feed.html',
  styleUrls: ['./feed.scss'],
})
export class Feed implements AfterViewInit, OnDestroy {
  private store = inject(Store);

  allPosts: any[] = [];
  visiblePosts = signal<any[]>([]);

  currentPage = 1;
  limit = 3;

  // ✅ IMPORTANT: USING JOINED DATA (post + user)
  posts$ = this.store.select(PostsSelectors.selectFeedPostsWithAuthors);
  filters$ = this.store.select(FiltersSelectors.selectFilters);
  user$ = this.store.select(AuthSelectors.selectUser);

  isLoadingMore = false;

  @ViewChild('sentinel') sentinel!: ElementRef;
  private observer!: IntersectionObserver;

  constructor() {
    // 🔥 LOAD DATA
    this.store.dispatch(PostsActions.loadPosts());
    this.store.dispatch(UsersActions.loadUsers());

    // 🔥 PURE FRONTEND FILTERING
    combineLatest([this.posts$, this.filters$, this.user$])
      .pipe(
        debounceTime(300),
        distinctUntilChanged((prev, curr) => {
          const prevFilters = prev[1];
          const currFilters = curr[1];

          return (
            prevFilters.searchQuery === currFilters.searchQuery &&
            prevFilters.showMyPostsOnly === currFilters.showMyPostsOnly
          );
        }),
      )
      .subscribe(([posts, filters, user]) => {
        console.log('REACTIVE FLOW:', { posts, filters, user });

        let filteredPosts = posts;

        // 🔍 SEARCH FILTER
        if (filters.searchQuery) {
          filteredPosts = filteredPosts.filter((p) =>
            p.content.toLowerCase().includes(filters.searchQuery.toLowerCase()),
          );
        }

        // 👤 MY POSTS FILTER (FRONTEND ONLY)
        if (filters.showMyPostsOnly && user) {
          filteredPosts = filteredPosts.filter((p) => String(p.authorId) === String(user.id));
        }

        console.log('FINAL FILTERED POSTS:', filteredPosts);

        // 🔥 RESET PAGINATION
        this.currentPage = 1;
        this.allPosts = filteredPosts;

        const end = this.currentPage * this.limit;
        this.visiblePosts.set(filteredPosts.slice(0, end));
      });
  }

  ngAfterViewInit() {
    this.setupObserver();
  }

  setupObserver() {
    this.observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        this.loadMore();
      }
    });

    if (this.sentinel) {
      this.observer.observe(this.sentinel.nativeElement);
    }
  }

  loadMore() {
    if (this.isLoadingMore || this.allPosts.length === 0) return;

    this.isLoadingMore = true;
    this.currentPage++;

    const start = (this.currentPage - 1) * this.limit;
    const end = this.currentPage * this.limit;

    const nextChunk = this.allPosts.slice(start, end);

    if (nextChunk.length > 0) {
      this.visiblePosts.update((prev) => [...prev, ...nextChunk]);
    }

    this.isLoadingMore = false;
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  onLike(postId: string) {
    this.store.dispatch(PostsActions.likePost({ postId }));
  }

  onFilterChange(filter: any) {
    console.log('DISPATCH FILTER:', filter);

    this.store.dispatch(
      FiltersActions.setFilters({
        searchQuery: filter.searchQuery,
        showMyPostsOnly: filter.showMyPostsOnly,
      }),
    );
  }
}
