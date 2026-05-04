import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InCompleteComponent } from './in-complete.component';

describe('InCompleteComponent', () => {
  let component: InCompleteComponent;
  let fixture: ComponentFixture<InCompleteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InCompleteComponent]
    });
    fixture = TestBed.createComponent(InCompleteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
