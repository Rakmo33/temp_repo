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
    const processingJob: ProcessingJob = {
      ...this.initialJob,
      id: 'demo-job-1',
      status: 'processing',
    };
    this.jobSubject.next(processingJob);

    timer(4000).pipe(
      tap(() => {
        const completedJob: ProcessingJob = {
          ...processingJob,
          status: 'completed',
          processingTime: 4,
          originalSize: 12.4,
          processedSize: 3.1,
          savings: 75,
        };
        this.jobSubject.next(completedJob);
      }),
      catchError(err => {
        this.jobSubject.next({ ...this.jobSubject.value, status: 'failed' });
        return of(null);
      })
    ).subscribe();
  }

  reset() {
    this.jobSubject.next(this.initialJob);
  }
}
