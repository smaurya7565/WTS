import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ComingSoonDialogComponent } from 'src/app/module/core/components/common/coming-soon-dialog/coming-soon-dialog.component';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  constructor(private dialog: MatDialog) {}

  openComingSoonDialog(): void {
    this.dialog.open(ComingSoonDialogComponent, {
      width: '400px', // Adjust the width as needed
    });
  }
}
