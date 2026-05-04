import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComingSoonDialogComponent } from './coming-soon-dialog.component';

describe('ComingSoonDialogComponent', () => {
  let component: ComingSoonDialogComponent;
  let fixture: ComponentFixture<ComingSoonDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ComingSoonDialogComponent]
    });
    fixture = TestBed.createComponent(ComingSoonDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
