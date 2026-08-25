package com.recoverx.backend.recovery.service;

import com.recoverx.backend.payment.model.Payment;
import com.recoverx.backend.recovery.model.GuardrailResult;
import com.recoverx.backend.recovery.model.RecoveryAction;
import com.recoverx.backend.recovery.model.RecoveryDecision;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class GuardrailService {

    private static final int MAX_ATTEMPTS = 3;

    private static final BigDecimal MAX_AUTO_RECOVERY_AMOUNT =
            new BigDecimal("10000");

    private static final double MIN_CONFIDENCE = 0.70;

    public GuardrailResult validate(
            Payment payment,
            RecoveryDecision decision
    ) {

        List<String> checks = new ArrayList<>();

        // Check 1: Payment status
        if (!"FAILED".equalsIgnoreCase(payment.getStatus())) {

            checks.add("BLOCKED: Payment is not in FAILED state.");

            return new GuardrailResult(
                    false,
                    "Payment cannot be recovered because it is not failed.",
                    checks
            );
        }

        checks.add("PASSED: Payment is in FAILED state.");

        // Check 2: Action
        if (decision.getAction() != RecoveryAction.RETRY) {

            checks.add(
                    "BLOCKED: Only RETRY is currently allowed for automatic execution."
            );

            return new GuardrailResult(
                    false,
                    "Recommended action requires manual handling.",
                    checks
            );
        }

        checks.add("PASSED: Action is eligible for automatic recovery.");

        // Check 3: Attempt limit
        if (payment.getAttemptNumber() >= MAX_ATTEMPTS) {

            checks.add(
                    "BLOCKED: Maximum retry attempts reached."
            );

            return new GuardrailResult(
                    false,
                    "Retry limit exceeded.",
                    checks
            );
        }

        checks.add("PASSED: Retry attempt limit available.");

        // Check 4: Amount limit
        if (payment.getAmount()
                .compareTo(MAX_AUTO_RECOVERY_AMOUNT) > 0) {

            checks.add(
                    "BLOCKED: Payment exceeds automatic recovery amount limit."
            );

            return new GuardrailResult(
                    false,
                    "Payment amount requires manual review.",
                    checks
            );
        }

        checks.add("PASSED: Payment amount within automatic recovery limit.");

        // Check 5: Confidence
        if (decision.getConfidence() < MIN_CONFIDENCE) {

            checks.add(
                    "BLOCKED: AI confidence below required threshold."
            );

            return new GuardrailResult(
                    false,
                    "AI confidence is too low for automatic recovery.",
                    checks
            );
        }

        checks.add("PASSED: AI confidence threshold satisfied.");

        return new GuardrailResult(
                true,
                "All recovery guardrails passed.",
                checks
        );
    }
}