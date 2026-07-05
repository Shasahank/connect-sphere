import { AbstractControl } from '@angular/forms';
import { of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export function forbiddenHeadlineValidator(control: AbstractControl) {
  return of(control.value).pipe(
    delay(500),
    map((value) => {
      if (value && value.includes('bad')) {
        return { forbidden: true };
      }
      return null;
    }),
  );
}
