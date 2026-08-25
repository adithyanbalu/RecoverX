package com.recoverx.backend.payment.repository;

import com.recoverx.backend.payment.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
}