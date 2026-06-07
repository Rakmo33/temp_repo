import { Component, Input, ElementRef, ViewChild, AfterViewInit, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';
import { Chart, registerables } from 'chart.js/auto';

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [],
  template: '<canvas #canvas></canvas>',
  styles: [':host { display: block; width: 100%; height: 100%; }']
})
export class ChartComponent implements AfterViewInit, OnDestroy, OnChanges {
  @Input() data: { saved: number, wasted: number } = { saved: 0, wasted: 0 };
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;

  private chart: Chart | null = null;

  constructor() {
    Chart.register(...registerables);
  }

  ngAfterViewInit(): void {
    if (this.data.saved > 0 || this.data.wasted > 0) {
        this.createChart();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.chart) {
        if (this.data.saved > 0 || this.data.wasted > 0) {
            if (this.chart) {
                this.updateChart();
            } else {
                this.createChart();
            }
        } else {
            this.destroyChart();
        }
    } else if (changes['data'] && !this.chart && (this.data.saved > 0 || this.data.wasted > 0)) {
        this.createChart();
    }
  }

  private createChart(): void {
    if (!this.canvas || this.chart) return;

    const context = this.canvas.nativeElement.getContext('2d');
    if (!context) return;

    const chartData = {
      labels: ['Bandwidth Saved', 'Original Overhead'],
      datasets: [{
        data: [this.data.saved, this.data.wasted],
        backgroundColor: ['#0f9b8e', '#2a3b57'],
        hoverBackgroundColor: ['#0d8276', '#3c5073'],
        borderColor: '#1f2a40',
        borderWidth: 4,
        borderRadius: 4,
      }]
    };

    this.chart = new Chart(context, {
      type: 'doughnut',
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            enabled: true,
            backgroundColor: '#1a1a2e',
            titleFont: { size: 14, family: 'Poppins' },
            bodyFont: { size: 12, family: 'Lato' },
            padding: 10,
            cornerRadius: 5,
          }
        }
      }
    });
  }

  private updateChart(): void {
    if (this.chart) {
      this.chart.data.datasets[0].data = [this.data.saved, this.data.wasted];
      this.chart.update();
    }
  }

  private destroyChart(): void {
      if(this.chart) {
          this.chart.destroy();
          this.chart = null;
      }
  }

  ngOnDestroy(): void {
    this.destroyChart();
  }
}
