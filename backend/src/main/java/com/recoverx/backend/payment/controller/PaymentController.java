package com.recoverx.backend.payment.controller;

import com.recoverx.backend.payment.model.Payment;
import com.recoverx.backend.payment.repository.PaymentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentRepository paymentRepository;

    public PaymentController(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    @GetMapping
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    @GetMapping("/{paymentId}")
    public ResponseEntity<Payment> getPaymentByPaymentId(
            @PathVariable String paymentId
    ) {

        return paymentRepository
                .findAll()
                .stream()
                .filter(payment ->
                        payment.getPaymentId().equals(paymentId)
                )
                .findFirst()
                .map(ResponseEntity::ok)
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }
}