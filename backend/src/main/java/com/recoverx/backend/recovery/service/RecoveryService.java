package com.recoverx.backend.recovery.service;

import com.recoverx.backend.payment.model.Payment;
import com.recoverx.backend.recovery.model.RecoveryAction;
import com.recoverx.backend.recovery.model.RecoveryDecision;
import org.springframework.stereotype.Service;

@Service
public class RecoveryService {

    public RecoveryDecision analyze(Payment payment) {

        // Check whether the payment is actually failed
        if (!"FAILED".equalsIgnoreCase(payment.getStatus())) {

            return new RecoveryDecision(
                    RecoveryAction.STOP,
                    1.0,
                    "Payment is not currently failed.",
                    0
            );
        }

        String failureCode = payment.getFailureCode();

        // ---------------------------------------------
        // SIMULATED EXECUTION FAILURE
        // ---------------------------------------------
        // Used to demonstrate graceful failure handling.
        if ("SIMULATE_EXECUTION_FAILURE"
                .equalsIgnoreCase(failureCode)) {

            return new RecoveryDecision(
                    RecoveryAction.RETRY,
                    0.90,
                    "Temporary execution failure scenario. "
                            + "Retry is allowed by recovery policy.",
                    30
            );
        }

        // ---------------------------------------------
        // NETWORK TIMEOUT
        // ---------------------------------------------
        if ("NETWORK_TIMEOUT".equalsIgnoreCase(failureCode)) {

            // Retry only if we still have attempts available
            if (payment.getAttemptNumber() < 3) {

                return new RecoveryDecision(
                        RecoveryAction.RETRY,
                        0.85,
                        "Transient network failure with retry capacity available.",
                        30
                );
            }

            // Maximum retry attempts reached
            return new RecoveryDecision(
                    RecoveryAction.STOP,
                    0.95,
                    "Maximum retry attempts reached.",
                    0
            );
        }

        // ---------------------------------------------
        // INSUFFICIENT FUNDS
        // ---------------------------------------------
        if ("INSUFFICIENT_FUNDS".equalsIgnoreCase(failureCode)) {

            return new RecoveryDecision(
                    RecoveryAction.SEND_REMINDER,
                    0.75,
                    "Insufficient balance detected. "
                            + "A customer reminder is safer than an immediate retry.",
                    60
            );
        }

        // ---------------------------------------------
        // UNKNOWN FAILURE
        // ---------------------------------------------
        return new RecoveryDecision(
                RecoveryAction.MANUAL_REVIEW,
                0.50,
                "Failure reason is not currently covered "
                        + "by automated recovery rules.",
                0
        );
    }
}