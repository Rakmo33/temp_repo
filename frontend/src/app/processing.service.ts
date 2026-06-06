import { Injectable } from '@angular/core';
import { BehaviorSubject, of, timer } from 'rxjs';
import { switchMap, tap, catchError } from 'rxjs/operators';
import { ProcessingJob } from './types';

@Injectable({
  providedIn: 'root'
})
export class ProcessingService {

  private readonly initialJob: ProcessingJob = {
    id: '',
    status: 'idle',
    originalSize: 0,
    processedSize: 0,
    processingTime: 0,
    savings: 0
  };

  private jobSubject = new BehaviorSubject<ProcessingJob>(this.initialJob);
  public job$ = this.jobSubject.asObservable();

  constructor() { }

  startProcessing() {
    const jobId = `job_${Date.now()}`;
    this.jobSubject.next({ ...this.initialJob, id: jobId, status: 'processing' });

    // Simulate a processing pipeline
    timer(2000).pipe(
      tap(() => {
        // Simulate completion
        const originalSize = 120; // MB
        const processedSize = 25; // MB
        const savings = 100 - (processedSize / originalSize) * 100;
        this.jobSubject.next({
          id: jobId,
          status: 'completed',
          originalSize: originalSize,
          processedSize: processedSize,
          processingTime: 2.1, // seconds
          savings: parseFloat(savings.toFixed(1))
        });
      }),
      catchError(err => {
        this.jobSubject.next({ ...this.jobSubject.value, status: 'failed' });
        return of(null);
      })
    ).subscribe();

    return this.job$;
  }

  reset() {
    this.jobSubject.next(this.initialJob);
  }
}
