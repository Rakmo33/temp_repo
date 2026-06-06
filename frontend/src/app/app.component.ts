import { Component } from '@angular/core';
import { VideoProcessorComponent } from './video-processor/video-processor.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [VideoProcessorComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'AI Video Stream Optimizer';
}
