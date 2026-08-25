package com.recoverx.backend.recovery.model;

public class RecoveryResult {

    private boolean success;

    private String paymentId;

    private RecoveryAction action;

    private String message;

    private double recoveredAmount;

    private boolean retryable;

    public RecoveryResult() {
    }

    public RecoveryResult(
            boolean success,
            String paymentId,
            RecoveryAction action,
            String message,
            double recoveredAmount,
            boolean retryable
    ) {
        this.success = success;
        this.paymentId = paymentId;
        this.action = action;
        this.message = message;
        this.recoveredAmount = recoveredAmount;
        this.retryable = retryable;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getPaymentId() {
        return paymentId;
    }

    public void setPaymentId(String paymentId) {
        this.paymentId = paymentId;
    }

    public RecoveryAction getAction() {
        return action;
    }

    public void setAction(RecoveryAction action) {
        this.action = action;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public double getRecoveredAmount() {
        return recoveredAmount;
    }

    public void setRecoveredAmount(double recoveredAmount) {
        this.recoveredAmount = recoveredAmount;
    }

    public boolean isRetryable() {
        return retryable;
    }

    public void setRetryable(boolean retryable) {
        this.retryable = retryable;
    }
}