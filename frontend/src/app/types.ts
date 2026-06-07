export interface ProcessingJob {
  id: string;
  status: 'idle' | 'processing' | 'completed' | 'failed';
  originalSize: number; // in MB
  processedSize: number; // in MB
  processingTime: number; // in seconds
  savings: number; // percentage
}
