import { EntityState, createEntityAdapter } from '@ngrx/entity';

export interface Post {
  id: string;
  authorId: string;
  content: string;
  likes: number;
  createdAt: string;
}

export interface PostsState extends EntityState<Post> {
  currentPage: number;
  loading: boolean;
  hasMore: boolean;
}

// 🔥 Adapter
export const postsAdapter = createEntityAdapter<Post>({
  selectId: (post) => post.id,
  sortComparer: false,
});

// 🔥 Initial State
export const initialPostsState: PostsState = postsAdapter.getInitialState({
  currentPage: 1,
  loading: false,
  hasMore: true,
});
