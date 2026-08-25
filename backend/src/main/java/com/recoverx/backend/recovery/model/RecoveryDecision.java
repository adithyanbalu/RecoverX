package com.recoverx.backend.recovery.model;

public class RecoveryDecision {

    private RecoveryAction action;

    private double confidence;

    private String reason;

    private int recommendedDelayMinutes;

    public RecoveryDecision() {
    }

    public RecoveryDecision(
            RecoveryAction action,
            double confidence,
            String reason,
            int recommendedDelayMinutes
    ) {
        this.action = action;
        this.confidence = confidence;
        this.reason = reason;
        this.recommendedDelayMinutes = recommendedDelayMinutes;
    }

    public RecoveryAction getAction() {
        return action;
    }

    public void setAction(RecoveryAction action) {
        this.action = action;
    }

    public double getConfidence() {
        return confidence;
    }

    public void setConfidence(double confidence) {
        this.confidence = confidence;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public int getRecommendedDelayMinutes() {
        return recommendedDelayMinutes;
    }

    public void setRecommendedDelayMinutes(int recommendedDelayMinutes) {
        this.recommendedDelayMinutes = recommendedDelayMinutes;
    }
}