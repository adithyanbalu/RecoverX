package com.recoverx.backend.recovery.controller;

import com.recoverx.backend.recovery.service.GeminiRecoveryService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ai")
public class GeminiTestController {

    private final GeminiRecoveryService geminiRecoveryService;

    public GeminiTestController(GeminiRecoveryService geminiRecoveryService) {
        this.geminiRecoveryService = geminiRecoveryService;
    }

    @GetMapping("/test")
    public String testGemini() {

        return geminiRecoveryService.analyzePayment("""
        Analyze the failed payment and decide the best recovery action.

        Return ONLY valid JSON with exactly these fields:
        {
          "action": "RETRY",
          "confidence": 0.0,
          "reason": "short explanation",
          "recommendedDelayMinutes": 30
        }

        Rules:
        - action must be one of: RETRY, WAIT, CONTACT_CUSTOMER, DO_NOT_RETRY
        - confidence must be a number between 0 and 1
        - reason must briefly explain the decision
        - recommendedDelayMinutes must be a non-negative integer
        """);
    }
}