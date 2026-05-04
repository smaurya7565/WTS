import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CursorPointerComponent } from './cursor-pointer.component';

describe('CursorPointerComponent', () => {
  let component: CursorPointerComponent;
  let fixture: ComponentFixture<CursorPointerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CursorPointerComponent]
    });
    fixture = TestBed.createComponent(CursorPointerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
