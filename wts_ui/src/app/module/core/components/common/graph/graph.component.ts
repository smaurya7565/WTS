import { Component } from '@angular/core';
import * as ChartDataLabels from 'chartjs-plugin-datalabels';
import 'chart.js';

@Component({
  selector: 'app-graph',
  templateUrl: './graph.component.html',
  styleUrls: ['./graph.component.scss']
})
export class GraphComponent {
  // name = 'Angular ' + VERSION.major;
  public yearChart = {
    plugins: [ChartDataLabels],
    datasets: [
      {
        data: [40, 45, 40, 45, 50, 45, 55],
        label: 'Latency',
        type: 'line',
        yAxisID: 'B',
        fill: false,
        borderColor: '#000000',
        backgroundColor: '#018DAE',
        pointBorderWidth: 20,
        pointHoverBorderWidth: 22,
        pointBackgroundColor: '#018DAE',
        pointBorderColor: '#018DAE',
        pointHoverBackgroundColor: '#018DAE',
        pointHoverBorderColor: '#018DAE',
        datalabels: {
          align: 'center',
          color: 'white',
          // display: 'auto',
        },
      },
      {
        data: [20, 60, 60, 50, 60, 70, 40],
        label: 'OTM',
        type: 'bar',
        backgroundColor: '#FC8D02',
        hoverBackgroundColor: '#ffa726',
        fillColor: '#000000',
        strokeColor: 'rgba(220,220,220,0.8)',
        highlightFill: 'rgba(220,220,220,0.75)',
        highlightStroke: 'rgba(220,220,220,1)',
        datalabels: {
          align: 'bottom',
          color: 'black',
        },
      },
      {
        data: [10, 30, 30, 25, 40, 55, 30],
        label: 'Shipment Database',
        type: 'bar',
        stack: 'Stack 0',
        backgroundColor: '#0FB6CB',
        hoverBackgroundColor: '#04cee7',
        fillColor: 'rgba(220,220,220,0.5)',
        strokeColor: 'rgba(220,220,220,0.8)',
        highlightFill: 'rgba(220,220,220,0.75)',
        highlightStroke: 'rgba(220,220,220,1)',
        datalabels: {
          align: 'bottom',
          color: 'black',
        },
      },
      {
        data: [10, 30, 30, 25, 20, 15, 10],
        label: 'Failed Shipment Count',
        type: 'bar',
        stack: 'Stack 0',
        backgroundColor: '#848381',
        hoverBackgroundColor: '#848381',
        fillColor: 'rgba(220,220,220,0.5)',
        strokeColor: 'rgba(220,220,220,0.8)',
        highlightFill: 'rgba(220,220,220,0.75)',
        highlightStroke: 'rgba(220,220,220,1)',
        datalabels: {
          align: 'top',
          color: 'black',
        },
      },
    ],
    labels: ['2016', '2017', '2018', '2019', '2020', '2021', '2022'],
    options: {
      responsive: true,
      tooltipTemplate: '<%= value %>',
      tooltipFillColor: 'rgba(0,0,0,0)',
      tooltipFontColor: '#444',
      tooltipEvents: [],
      tooltipCaretSize: 0,
      onAnimationComplete: function () {
        // console.log(this.datasets.barPercentage);
        // this.showTooltip(this.datasets.barPercentage, true);
      },

      // tooltips: {
      //   id: 'B',
      //   callbacks: {
      //     label: function (tooltipItem: any, data: any) {
      //       // console.log(tooltipItem);
      //       // console.log(data);
      //       let label = 'Min : ' + 2;
      //       let label2 = 'Max : ' + 40;
      //       let label3 = 'Avg : ' + 26;
      //       return [tooltipItem['value'], label, label2, label3];
      //     },
      //   },
      // },
      // onAnimationComplete: function () {
      //   // showTooltip(datasets, true);
      // },
      title: { display: true },
      showDatapoints: true,
      legend: {
        text: 'You awesome chart with average line',
        display: true,
      },
      scales: {
        yAxes: [
          {
            stacked: true,
            gridLines: {
              display: true,
              drawBorder: true,
            },
            ticks: { beginAtZero: true },
          },
          {
            id: 'B',
            type: 'linear',
            position: 'right',
            ticks: {
              max: 80,
              min: 0,
              callback: function (value: any, index: any, values: any) {
                return value + ' s';
              },
            },
          },
        ],
        xAxes: [
          {
            stacked: true,
            gridLines: { display: true },
            barPercentage: 0.9,
            categoryPercentage: 0.3,
            ticks: {
              min: 'Monday',
              max: 'Sunday',
            },
          },
        ],
      },
    },
  };
}
