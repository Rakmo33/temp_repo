import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ProcessingService } from '../processing.service';
import { ProcessingJob } from '../types';
import { ChartComponent } from '../chart/chart.component';

@Component({
  selector: 'app-video-processor',
  standalone: true,
  imports: [CommonModule, ChartComponent],
  templateUrl: './video-processor.component.html',
  styleUrls: ['./video-processor.component.scss']
})
export class VideoProcessorComponent implements OnInit, OnDestroy {
  @ViewChild('originalVideo') originalVideo: ElementRef<HTMLVideoElement> | undefined;
  @ViewChild('processedVideo') processedVideo: ElementRef<HTMLVideoElement> | undefined;

  job: ProcessingJob | null = null;
  chartData: { saved: number, wasted: number } = { saved: 0, wasted: 0 };
  private jobSubscription: Subscription | null = null;

  constructor(public processingService: ProcessingService) {}

  ngOnInit(): void {
    this.jobSubscription = this.processingService.job$.subscribe(job => {
      this.job = job;
      if (job.status === 'completed') {
        this.chartData = { saved: job.savings, wasted: 100 - job.savings };
      } else {
        this.chartData = { saved: 0, wasted: 0 };
      }
    });
  }

  startProcessing(): void {
    this.processingService.startProcessing();
  }

  reset(): void {
    this.processingService.reset();
  }

  ngOnDestroy(): void {
    if (this.jobSubscription) {
      this.jobSubscription.unsubscribe();
    }
  }
}
