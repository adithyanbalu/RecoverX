package com.recoverx.backend.audit.repository;

import com.recoverx.backend.audit.model.AuditEvent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditRepository
        extends JpaRepository<AuditEvent, Long> {

    List<AuditEvent> findByPaymentIdOrderByCreatedAtAsc(
            String paymentId
    );
}