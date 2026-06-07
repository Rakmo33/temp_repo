package com.protopilot.app.model;

public class ProcessingJob {

    private String id;
    private String status;
    private double originalSize;
    private double processedSize;
    private double processingTime;
    private double savings;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public double getOriginalSize() {
        return originalSize;
    }

    public void setOriginalSize(double originalSize) {
        this.originalSize = originalSize;
    }

    public double getProcessedSize() {
        return processedSize;
    }

    public void setProcessedSize(double processedSize) {
        this.processedSize = processedSize;
    }

    public double getProcessingTime() {
        return processingTime;
    }

    public void setProcessingTime(double processingTime) {
        this.processingTime = processingTime;
    }

    public double getSavings() {
        return savings;
    }

    public void setSavings(double savings) {
        this.savings = savings;
    }
}
