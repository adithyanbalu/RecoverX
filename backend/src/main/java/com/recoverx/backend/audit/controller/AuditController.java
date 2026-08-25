package com.recoverx.backend.audit.controller;

import com.recoverx.backend.audit.model.AuditEvent;
import com.recoverx.backend.audit.service.AuditService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audit")
public class AuditController {

    private final AuditService auditService;

    public AuditController(AuditService auditService) {
        this.auditService = auditService;
    }

    @GetMapping("/{paymentId}")
    public List<AuditEvent> getAuditTrail(
            @PathVariable String paymentId
    ) {

        return auditService.getPaymentAudit(paymentId);
    }
}