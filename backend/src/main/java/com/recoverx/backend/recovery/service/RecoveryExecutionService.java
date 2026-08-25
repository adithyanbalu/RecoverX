package com.recoverx.backend.recovery.service;

import com.recoverx.backend.audit.service.AuditService;
import com.recoverx.backend.payment.model.Payment;
import com.recoverx.backend.recovery.model.GuardrailResult;
import com.recoverx.backend.recovery.model.RecoveryAction;
import com.recoverx.backend.recovery.model.RecoveryDecision;
import com.recoverx.backend.recovery.model.RecoveryResult;
import org.springframework.stereotype.Service;

@Service
public class RecoveryExecutionService {

    private final AuditService auditService;

    public RecoveryExecutionService(
            AuditService auditService
    ) {
        this.auditService = auditService;
    }

    public RecoveryResult execute(
            Payment payment,
            RecoveryDecision decision,
            GuardrailResult guardrailResult
    ) {

        String paymentId = payment.getPaymentId();

        auditService.record(
                paymentId,
                "RECOVERY_REQUESTED",
                "Recovery execution requested."
        );

        auditService.record(
                paymentId,
                "AI_DECISION",
                "Recommendation: "
                        + decision.getAction()
                        + ", confidence: "
                        + decision.getConfidence()
        );

        /*
         * GUARDRAIL CHECK
         */

        if (!guardrailResult.isAllowed()) {

            auditService.record(
                    paymentId,
                    "GUARDRAIL_BLOCKED",
                    guardrailResult.getReason()
            );

            return new RecoveryResult(
                    false,
                    paymentId,
                    decision.getAction(),
                    "Recovery blocked by guardrails.",
                    0,
                    false
            );
        }

        auditService.record(
                paymentId,
                "GUARDRAIL_APPROVED",
                guardrailResult.getReason()
        );

        /*
         * ACTION CHECK
         */

        if (decision.getAction() != RecoveryAction.RETRY) {

            auditService.record(
                    paymentId,
                    "EXECUTION_BLOCKED",
                    "Action cannot be automatically executed."
            );

            return new RecoveryResult(
                    false,
                    paymentId,
                    decision.getAction(),
                    "Automatic execution not supported for this action.",
                    0,
                    false
            );
        }

        /*
         * SIMULATED EXTERNAL FAILURE
         *
         * This simulates what could happen when the
         * Razorpay Test Mode API is temporarily unavailable.
         */

        if ("SIMULATE_EXECUTION_FAILURE"
                .equalsIgnoreCase(payment.getFailureCode())) {

            auditService.record(
                    paymentId,
                    "RECOVERY_FAILED",
                    "External payment execution failed temporarily."
            );

            auditService.record(
                    paymentId,
                    "RECOVERY_FALLBACK",
                    "Recovery stopped safely. Payment will not be retried immediately."
            );

            return new RecoveryResult(
                    false,
                    paymentId,
                    RecoveryAction.RETRY,
                    "Recovery failed safely. No additional payment attempt was made.",
                    0,
                    true
            );
        }

        /*
         * SUCCESSFUL TEST-MODE EXECUTION
         */

        double recoveredAmount =
                payment.getAmount().doubleValue();

        auditService.record(
                paymentId,
                "RECOVERY_EXECUTED",
                "Test-mode recovery executed."
        );

        auditService.record(
                paymentId,
                "RECOVERY_SUCCESS",
                "Successfully recovered ₹"
                        + recoveredAmount
        );

        return new RecoveryResult(
                true,
                paymentId,
                RecoveryAction.RETRY,
                "Test-mode recovery executed successfully.",
                recoveredAmount,
                false
        );
    }
}