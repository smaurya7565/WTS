import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CoreRoutingModule } from './core-routing.module';
import { CoreComponent } from './core.component';
import { LayOutComponent } from './components/lay-out/lay-out.component';
import { SideBarComponent } from './components/side-bar/side-bar.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { ComingSoonDialogComponent } from './components/common/coming-soon-dialog/coming-soon-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { TableComponent } from './components/common/table/table.component';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { GraphComponent } from './components/common/graph/graph.component';
import { NgChartsModule } from 'ng2-charts';
import { DonutComponent } from './components/common/donut/donut.component';
import { CursorPointerComponent } from './components/common/cursor-pointer/cursor-pointer.component';


@NgModule({
  declarations: [
    CoreComponent,
    LayOutComponent,
    SideBarComponent,
    NavBarComponent,
    ComingSoonDialogComponent,
    TableComponent,
    GraphComponent,
    DonutComponent,
    CursorPointerComponent

  ],
  imports: [
    CommonModule,
    CoreRoutingModule,
    MatDialogModule,
    MatTableModule,
    MatInputModule,
    MatDialogModule,
    MatButtonModule,
    MatToolbarModule,
    MatPaginatorModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatCardModule,
    MatExpansionModule,
    NgChartsModule
  ],
  exports:[
    LayOutComponent,
    SideBarComponent,
    NavBarComponent,
    TableComponent,
    GraphComponent,
    DonutComponent,
    CursorPointerComponent
  ]
})
export class CoreModule { }
