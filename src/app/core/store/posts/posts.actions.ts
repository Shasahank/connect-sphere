import { createAction, props } from '@ngrx/store';
import { Post } from './posts.state';

// Load posts
export const loadPosts = createAction('[Posts] Load Posts');

export const loadPostsSuccess = createAction(
  '[Posts] Load Posts Success',
  props<{ posts: Post[] }>(),
);

export const loadPostsFailure = createAction('[Posts] Load Posts Failure');


export const likePost = createAction('[Posts] Like Post', props<{ postId: string }>());

export const likePostSuccess = createAction('[Posts] Like Post Success');

export const likePostFailure = createAction(
  '[Posts] Like Post Failure',
  props<{ postId: string }>(),
);
