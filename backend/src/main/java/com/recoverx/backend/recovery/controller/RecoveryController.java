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

    @GetMapping("/{paymentId}")
    public ResponseEntity<RecoveryDecision> analyzePayment(
            @PathVariable String paymentId
    ) {

        return paymentRepository
                .findAll()
                .stream()
                .filter(payment ->
                        payment.getPaymentId().equals(paymentId)
                )
                .findFirst()
                .map(payment ->
                        ResponseEntity.ok(
                                recoveryService.analyze(payment)
                        )
                )
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }

    @PostMapping("/{paymentId}/validate")
    public ResponseEntity<GuardrailResult> validateRecovery(
            @PathVariable String paymentId
    ) {

        return paymentRepository
                .findAll()
                .stream()
                .filter(payment ->
                        payment.getPaymentId().equals(paymentId)
                )
                .findFirst()
                .map(payment -> {

                    RecoveryDecision decision =
                            recoveryService.analyze(payment);

                    GuardrailResult result =
                            guardrailService.validate(
                                    payment,
                                    decision
                            );

                    return ResponseEntity.ok(result);
                })
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }

    @PostMapping("/{paymentId}/execute")
    public ResponseEntity<RecoveryResult> executeRecovery(
            @PathVariable String paymentId
    ) {

        return paymentRepository
                .findAll()
                .stream()
                .filter(payment ->
                        payment.getPaymentId().equals(paymentId)
                )
                .findFirst()
                .map(payment -> {

                    // 1. Generate decision
                    RecoveryDecision decision =
                            recoveryService.analyze(payment);

                    // 2. Check guardrails
                    GuardrailResult guardrailResult =
                            guardrailService.validate(
                                    payment,
                                    decision
                            );

                    // 3. Execute only if allowed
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