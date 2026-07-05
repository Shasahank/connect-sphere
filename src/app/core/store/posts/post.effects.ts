import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as PostsActions from './posts.actions';
import { ApiService } from '../../services/api';

// ✅ ADD THESE IMPORTS
import { catchError, map, of, switchMap, withLatestFrom, debounceTime } from 'rxjs';
import { Store } from '@ngrx/store';

// ✅ ADD THESE
import * as FiltersSelectors from '../filters/filters.selectors';
import * as AuthSelectors from './../auth/auth.selector';

@Injectable()
export class PostsEffects {
  private actions$ = inject(Actions);
  private api = inject(ApiService);
  private store = inject(Store);

  // 🔥 REPLACE OLD loadPosts$ WITH THIS
  loadPosts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostsActions.loadPosts),
      switchMap(() =>
        this.api.getAllPosts().pipe(
          map((posts) => {
            console.log('ALL POSTS FROM API:', posts);
            return PostsActions.loadPostsSuccess({ posts });
          }),
          catchError(() => of(PostsActions.loadPostsFailure())),
        ),
      ),
    ),
  );

  // ✅ KEEP YOUR LIKE EFFECT (UNCHANGED)
  likePost$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PostsActions.likePost),
      switchMap((action) => {
        console.log('EFFECT: LIKE API CALL', action.postId);

        return this.api.getAllPosts().pipe(
          switchMap((posts) => {
            const post = posts.find((p) => String(p.id) === String(action.postId));

            const updatedLikes = (post?.likes || 0) + 1;

            return this.api.updatePostLike(action.postId, updatedLikes).pipe(
              map(() => {
                console.log('LIKE API SUCCESS');
                return PostsActions.likePostSuccess();
              }),
              catchError(() =>
                of(
                  PostsActions.likePostFailure({
                    postId: action.postId,
                  }),
                ),
              ),
            );
          }),
        );
      }),
    ),
  );
}
