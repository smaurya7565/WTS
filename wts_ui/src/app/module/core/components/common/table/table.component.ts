import { Component, Directive, EventEmitter, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';

export interface TableData {
  data: any[];
  columns: any;
  lable: any;
  condition?:Boolean
}

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent {
  @Input() data!: TableData;
  public showlable:any

  
  public filterData:any;
  public byDateWork:any;
  public workList: any[] = [];
  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  displayedColumns: Array<any> = [];
  constructor(
    private router: Router,
  ) {
   
  }

  ngOnChanges(){
    this.displayedColumns = this.data?.columns
    this.showlable = this.data?.lable
    this.dataSource = new MatTableDataSource(this.data?.data);
    this.ngAfterViewInit()
  }


  ngOnInit(){
  }


  public ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort; 
  }

  public applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  public onViewClick(id: number) {
    this.router.navigate(['admin/view-work'], { queryParams: { id } });
  }

  public onEditClick(id: number) {
    this.router.navigate(['admin/update-work'], { queryParams: { id } });
  }
  
  public submitForm(){
    let fromData = this.filterData.value
    console.log(fromData)
  }
}
