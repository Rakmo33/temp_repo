package com.protopilot.app.controller;

import com.protopilot.app.model.ProcessingJob;
import org.springframework.web.bind.annotation.*;

import java.util.Timer;
import java.util.TimerTask;
import java.util.UUID;

@RestController
@RequestMapping("/api/processing-jobs")
public class ProcessingJobController {

    private ProcessingJob currentJob;
    private Timer processingTimer;

    private ProcessingJob getInitialJob() {
        ProcessingJob job = new ProcessingJob();
        job.setId("");
        job.setStatus("idle");
        job.setOriginalSize(0);
        job.setProcessedSize(0);
        job.setProcessingTime(0);
        job.setSavings(0);
        return job;
    }

    public ProcessingJobController() {
        this.currentJob = getInitialJob();
        this.processingTimer = new Timer();
    }

    @PostMapping
    public ProcessingJob startProcessing() {
        if (this.currentJob.getStatus().equals("processing")) {
            return this.currentJob; // Already processing
        }

        this.currentJob.setId("job_" + UUID.randomUUID().toString());
        this.currentJob.setStatus("processing");

        processingTimer.schedule(new TimerTask() {
            @Override
            public void run() {
                double originalSize = 120; // MB
                double processedSize = 25; // MB
                double savings = 100 - (processedSize / originalSize) * 100;

                currentJob.setStatus("completed");
                currentJob.setOriginalSize(originalSize);
                currentJob.setProcessedSize(processedSize);
                currentJob.setProcessingTime(2.1);
                currentJob.setSavings(Math.round(savings * 10.0) / 10.0);
            }
        }, 2000);

        return this.currentJob;
    }

    @GetMapping
    public ProcessingJob getJob() {
        return this.currentJob;
    }

    @DeleteMapping
    public void reset() {
        if (processingTimer != null) {
            processingTimer.cancel();
        }
        this.currentJob = getInitialJob();
        this.processingTimer = new Timer();
    }
}
