import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedFilter } from './feed-filter';

describe('FeedFilter', () => {
  let component: FeedFilter;
  let fixture: ComponentFixture<FeedFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeedFilter],
    }).compileComponents();

    fixture = TestBed.createComponent(FeedFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
