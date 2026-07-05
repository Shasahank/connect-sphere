import { createReducer, on } from '@ngrx/store';
import { initialPostsState, postsAdapter } from './posts.state';
import * as PostsActions from './posts.actions';

export const postsReducer = createReducer(
  initialPostsState,

  on(PostsActions.loadPosts, (state) => ({
    ...state,
    loading: true,
  })),

  on(PostsActions.loadPostsSuccess, (state, { posts }) =>
    postsAdapter.setAll(posts, {
      ...state,
      loading: false,
      hasMore: false, // 🔥 no backend pagination
    }),
  ),

  on(PostsActions.loadPostsFailure, (state) => ({
    ...state,
    loading: false,
  })),

  // 🔥 OPTIMISTIC UPDATE
  on(PostsActions.likePost, (state, { postId }) => {
    const post = state.entities[postId];

    if (!post) return state;

    return postsAdapter.updateOne(
      {
        id: postId,
        changes: { likes: (post.likes || 0) + 1 },
      },
      state,
    );
  }),

  // ❌ ROLLBACK (if API fails)
  on(PostsActions.likePostFailure, (state, { postId }) => {
    const post = state.entities[postId];

    if (!post) return state;

    return postsAdapter.updateOne(
      {
        id: postId,
        changes: { likes: (post.likes || 1) - 1 },
      },
      state,
    );
  }),
);
