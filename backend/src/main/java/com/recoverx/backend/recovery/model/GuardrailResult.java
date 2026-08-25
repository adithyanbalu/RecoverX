package com.recoverx.backend.recovery.model;

import java.util.List;

public class GuardrailResult {

    private boolean allowed;

    private String reason;

    private List<String> checks;

    public GuardrailResult() {
    }

    public GuardrailResult(
            boolean allowed,
            String reason,
            List<String> checks
    ) {
        this.allowed = allowed;
        this.reason = reason;
        this.checks = checks;
    }

    public boolean isAllowed() {
        return allowed;
    }

    public void setAllowed(boolean allowed) {
        this.allowed = allowed;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public List<String> getChecks() {
        return checks;
    }

    public void setChecks(List<String> checks) {
        this.checks = checks;
    }
}