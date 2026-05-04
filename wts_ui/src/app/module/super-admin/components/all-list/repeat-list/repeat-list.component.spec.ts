import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepeatListComponent } from './repeat-list.component';

describe('RepeatListComponent', () => {
  let component: RepeatListComponent;
  let fixture: ComponentFixture<RepeatListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RepeatListComponent]
    });
    fixture = TestBed.createComponent(RepeatListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
