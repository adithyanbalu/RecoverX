package com.recoverx.backend.config;

import com.recoverx.backend.payment.model.Payment;
import com.recoverx.backend.payment.repository.PaymentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedPayments(PaymentRepository repository) {

        return args -> {

            // Payment 1 - Network timeout
            Payment payment1 = new Payment();

            payment1.setPaymentId("pay_demo_001");
            payment1.setCustomerId("cust_001");
            payment1.setAmount(new BigDecimal("4999.00"));
            payment1.setCurrency("INR");
            payment1.setStatus("FAILED");
            payment1.setFailureCode("NETWORK_TIMEOUT");
            payment1.setFailureReason("Network timeout during payment processing");
            payment1.setAttemptNumber(1);
            payment1.setPreviousSuccessfulPayments(8);
            payment1.setPreviousFailedPayments(1);
            payment1.setCreatedAt(LocalDateTime.now());

            repository.save(payment1);


            // Payment 2 - Insufficient funds
            Payment payment2 = new Payment();

            payment2.setPaymentId("pay_demo_002");
            payment2.setCustomerId("cust_002");
            payment2.setAmount(new BigDecimal("2499.00"));
            payment2.setCurrency("INR");
            payment2.setStatus("FAILED");
            payment2.setFailureCode("INSUFFICIENT_FUNDS");
            payment2.setFailureReason("Customer account has insufficient funds");
            payment2.setAttemptNumber(1);
            payment2.setPreviousSuccessfulPayments(4);
            payment2.setPreviousFailedPayments(2);
            payment2.setCreatedAt(LocalDateTime.now());

            repository.save(payment2);


            // Payment 3 - Simulated execution failure
            Payment payment3 = new Payment();

            payment3.setPaymentId("pay_demo_failure");
            payment3.setCustomerId("cust_failure");
            payment3.setAmount(new BigDecimal("6999.00"));
            payment3.setCurrency("INR");
            payment3.setStatus("FAILED");
            payment3.setFailureCode("SIMULATE_EXECUTION_FAILURE");
            payment3.setFailureReason(
                    "Payment gateway temporarily unavailable"
            );
            payment3.setAttemptNumber(1);
            payment3.setPreviousSuccessfulPayments(6);
            payment3.setPreviousFailedPayments(1);
            payment3.setCreatedAt(LocalDateTime.now());

            repository.save(payment3);

            System.out.println("=================================");
            System.out.println("RecoverX demo payments seeded.");
            System.out.println("pay_demo_001");
            System.out.println("pay_demo_002");
            System.out.println("pay_demo_failure");
            System.out.println("=================================");
        };
    }
}