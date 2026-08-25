package com.recoverx.backend.audit.service;

import com.recoverx.backend.audit.model.AuditEvent;
import com.recoverx.backend.audit.repository.AuditRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AuditService {

    private final AuditRepository auditRepository;

    public AuditService(AuditRepository auditRepository) {
        this.auditRepository = auditRepository;
    }

    public void record(
            String paymentId,
            String eventType,
            String message
    ) {

        AuditEvent event = new AuditEvent(
                paymentId,
                eventType,
                message,
                LocalDateTime.now()
        );

        auditRepository.save(event);
    }

    public List<AuditEvent> getPaymentAudit(
            String paymentId
    ) {

        return auditRepository
                .findByPaymentIdOrderByCreatedAtAsc(paymentId);
    }
}