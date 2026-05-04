import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { ChartType, Chart } from 'chart.js';

@Component({
  selector: 'app-donut',
  templateUrl: './donut.component.html',
  styleUrls: ['./donut.component.scss']
})
export class DonutComponent {
  chart: any;
  @ViewChild('dChart', { static: false }) dChart!: ElementRef;
  @Input() jsonArray: any = [];
  @Input() chartLabels: any = [];
  @Input() cutOut: number = 75;
  @Input() backgroundColors: any =[];

  ngOnChanges(){
    if (this.chart) {
      this.chart.data.datasets[0].data = this.jsonArray;
      this.chart.data.labels = this.chartLabels;
      this.chart.update();
    }
  }

  ngAfterViewInit() {
    let cvs: any;
    cvs = this.dChart.nativeElement;
    this.chart = new Chart(cvs, {
      type: 'doughnut',
      data: {
        labels: this.chartLabels,
        datasets: [
          {
            data: this.jsonArray,
            backgroundColor: this.backgroundColors,
            // fill: false,
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            enabled: true,
          }
        },
        cutout: this.cutOut,
        layout: {
          padding: {
            left: 10,
            right: 10,
            top: 0,
            bottom: 25,
          },
        },
      },
    });
  }
}
