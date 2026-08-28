package com.recoverx.backend.recovery.controller;

import com.recoverx.backend.payment.model.Payment;
import com.recoverx.backend.payment.repository.PaymentRepository;
import com.recoverx.backend.recovery.model.GuardrailResult;
import com.recoverx.backend.recovery.model.RecoveryDecision;
import com.recoverx.backend.recovery.model.RecoveryResult;
import com.recoverx.backend.recovery.service.GuardrailService;
import com.recoverx.backend.recovery.service.RecoveryExecutionService;
import com.recoverx.backend.recovery.service.RecoveryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recovery")
public class RecoveryController {

    private final PaymentRepository paymentRepository;
    private final RecoveryService recoveryService;
    private final GuardrailService guardrailService;
    private final RecoveryExecutionService recoveryExecutionService;

    public RecoveryController(
            PaymentRepository paymentRepository,
            RecoveryService recoveryService,
            GuardrailService guardrailService,
            RecoveryExecutionService recoveryExecutionService
    ) {
        this.paymentRepository = paymentRepository;
        this.recoveryService = recoveryService;
        this.guardrailService = guardrailService;
        this.recoveryExecutionService = recoveryExecutionService;
    }

    /**
     * Analyze a payment and generate a recovery decision.
     *
     * GET /api/recovery/{paymentId}
     */
    @GetMapping("/{paymentId}")
    public ResponseEntity<RecoveryDecision> analyzePayment(
            @PathVariable String paymentId
    ) {

        return paymentRepository
                .findByPaymentId(paymentId)
                .map(payment ->
                        ResponseEntity.ok(
                                recoveryService.analyze(payment)
                        )
                )
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }

    /**
     * Validate a recovery decision against guardrails.
     *
     * POST /api/recovery/{paymentId}/validate
     */
    @PostMapping("/{paymentId}/validate")
    public ResponseEntity<GuardrailResult> validateRecovery(
            @PathVariable String paymentId
    ) {

        return paymentRepository
                .findByPaymentId(paymentId)
                .map(payment -> {

                    RecoveryDecision decision =
                            recoveryService.analyze(payment);

                    GuardrailResult guardrailResult =
                            guardrailService.validate(
                                    payment,
                                    decision
                            );

                    return ResponseEntity.ok(guardrailResult);
                })
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }

    /**
     * Execute the complete recovery workflow.
     *
     * POST /api/recovery/{paymentId}/execute
     *
     * Workflow:
     *
     * Payment
     *    ↓
     * AI Recovery Decision
     *    ↓
     * Guardrail Validation
     *    ↓
     * Recovery Execution
     *    ↓
     * Audit Trail
     */
    @PostMapping("/{paymentId}/execute")
    public ResponseEntity<RecoveryResult> executeRecovery(
            @PathVariable String paymentId
    ) {

        return paymentRepository
                .findByPaymentId(paymentId)
                .map(payment -> {

                    // Step 1: Generate recovery decision
                    RecoveryDecision decision =
                            recoveryService.analyze(payment);

                    // Step 2: Validate decision
                    GuardrailResult guardrailResult =
                            guardrailService.validate(
                                    payment,
                                    decision
                            );

                    // Step 3: Execute recovery
                    RecoveryResult result =
                            recoveryExecutionService.execute(
                                    payment,
                                    decision,
                                    guardrailResult
                            );

                    return ResponseEntity.ok(result);
                })
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }
}