import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PostsState, postsAdapter } from './posts.state';

import * as UsersSelectors from '../users/users.selectors';
// feature
export const selectPostsState = createFeatureSelector<PostsState>('posts');

// adapter selectors
const { selectAll } = postsAdapter.getSelectors();

// all posts
export const selectAllPosts = createSelector(selectPostsState, selectAll);

// loading
export const selectLoading = createSelector(selectPostsState, (state) => state.loading);

// hasMore
export const selectHasMore = createSelector(selectPostsState, (state) => state.hasMore);

export const selectFeedPostsWithAuthors = createSelector(
  selectAllPosts,
  UsersSelectors.selectUserEntities,
  (posts, usersEntities) => {
    console.log('JOIN SELECTOR RUNNING'); // ✅ ADD
    console.log('USERS MAP:', usersEntities); // ✅ ADD

    return posts.map((post) => {
      const author = usersEntities[String(post.authorId)];

      console.log('POST:', post.id, 'AUTHOR:', author); // ✅ ADD

      return {
        ...post,
        author,
      };
    });
  },
);
