"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Payment = {
  id: number;
  paymentId: string;
  customerId: string;
  amount: number;
  currency: string;
  status: string;
  failureCode?: string;
  failureReason?: string;
  attemptNumber: number;
  previousSuccessfulPayments: number;
  previousFailedPayments: number;
  createdAt: string;
};

type RecoveryDecision = {
  action: string;
  confidence: number;
  reason: string;
  recommendedDelayMinutes: number;
};

export default function RecoveryPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPayments = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/payments"
        );

        if (!response.ok) {
          throw new Error("Failed to load payments");
        }

        const data: Payment[] = await response.json();

        setPayments(data);
      } catch (err) {
        console.error(err);

        setError(
          "Unable to load recovery data. Make sure the RecoverX backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    loadPayments();
  }, []);

  const getDecision = (
    payment: Payment
  ): RecoveryDecision => {
    if (payment.status.toUpperCase() !== "FAILED") {
      return {
        action: "STOP",
        confidence: 100,
        reason: "Payment is not currently failed.",
        recommendedDelayMinutes: 0,
      };
    }

    if (
      payment.failureCode ===
      "INSUFFICIENT_FUNDS"
    ) {
      return {
        action: "SEND_REMINDER",
        confidence: 75,
        reason:
          "Insufficient balance detected. A customer reminder is safer than an immediate retry.",
        recommendedDelayMinutes: 60,
      };
    }

    if (
      payment.failureCode ===
      "NETWORK_TIMEOUT"
    ) {
      if (payment.attemptNumber < 3) {
        return {
          action: "RETRY",
          confidence: 85,
          reason:
            "Transient network failure with retry capacity available.",
          recommendedDelayMinutes: 30,
        };
      }

      return {
        action: "STOP",
        confidence: 95,
        reason:
          "Maximum retry attempts reached.",
        recommendedDelayMinutes: 0,
      };
    }

    if (
      payment.failureCode ===
      "SIMULATE_EXECUTION_FAILURE"
    ) {
      return {
        action: "RETRY",
        confidence: 90,
        reason:
          "Temporary execution failure scenario. Retry is allowed by recovery policy.",
        recommendedDelayMinutes: 30,
      };
    }

    return {
      action: "MANUAL_REVIEW",
      confidence: 50,
      reason:
        "Failure reason is not currently covered by automated recovery rules.",
      recommendedDelayMinutes: 0,
    };
  };

  const failedPayments = payments.filter(
    (payment) =>
      payment.status.toUpperCase() ===
      "FAILED"
  );

  const retryCount = failedPayments.filter(
    (payment) =>
      getDecision(payment).action === "RETRY"
  ).length;

  const reminderCount = failedPayments.filter(
    (payment) =>
      getDecision(payment).action ===
      "SEND_REMINDER"
  ).length;

  const manualCount = failedPayments.filter(
    (payment) =>
      getDecision(payment).action ===
      "MANUAL_REVIEW"
  ).length;

  return (
    <main className="min-h-screen bg-[#050505] px-8 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <header className="mb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-red-400">
            Recovery Operations
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Recovery Engine
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            AI-powered recovery decisions for failed payments.
          </p>
        </header>

        {/* Loading */}

        {loading && (
          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-8">
            <p className="text-sm text-zinc-500">
              Loading recovery operations...
            </p>
          </div>
        )}

        {/* Error */}

        {!loading && error && (
          <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-6">
            <p className="text-sm text-yellow-400">
              {error}
            </p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Statistics */}

            <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

              <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
                <p className="text-xs uppercase tracking-wider text-zinc-500">
                  Failed Payments
                </p>

                <p className="mt-3 text-3xl font-semibold text-red-400">
                  {failedPayments.length}
                </p>

                <p className="mt-2 text-xs text-zinc-600">
                  Requiring recovery decisions
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
                <p className="text-xs uppercase tracking-wider text-zinc-500">
                  Retry Recommended
                </p>

                <p className="mt-3 text-3xl font-semibold text-white">
                  {retryCount}
                </p>

                <p className="mt-2 text-xs text-zinc-600">
                  Controlled retry candidates
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
                <p className="text-xs uppercase tracking-wider text-zinc-500">
                  Reminders
                </p>

                <p className="mt-3 text-3xl font-semibold text-yellow-400">
                  {reminderCount}
                </p>

                <p className="mt-2 text-xs text-zinc-600">
                  Customer action required
                </p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
                <p className="text-xs uppercase tracking-wider text-zinc-500">
                  Manual Review
                </p>

                <p className="mt-3 text-3xl font-semibold text-purple-400">
                  {manualCount}
                </p>

                <p className="mt-2 text-xs text-zinc-600">
                  Requires operator decision
                </p>
              </div>

            </section>

            {/* Recovery Queue */}

            <section className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-red-400">
                    Recovery Queue
                  </p>

                  <h2 className="mt-2 text-xl font-semibold text-white">
                    Failed Payment Recovery
                  </h2>
                </div>

                <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
                  AI Engine Active
                </span>
              </div>

              {failedPayments.length === 0 ? (
                <div className="mt-7 rounded-lg border border-zinc-800 bg-[#080809] p-6">
                  <p className="text-sm text-zinc-500">
                    No failed payments currently require recovery.
                  </p>
                </div>
              ) : (
                <div className="mt-7 space-y-4">

                  {failedPayments.map(
                    (payment) => {
                      const decision =
                        getDecision(payment);

                      return (
                        <div
                          key={payment.paymentId}
                          className="rounded-lg border border-zinc-800 bg-[#080809] p-5 transition hover:border-zinc-700"
                        >

                          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                            <div>
                              <div className="flex items-center gap-3">

                                <span className="h-2 w-2 rounded-full bg-red-500" />

                                <Link
                                  href={`/payments/${payment.paymentId}`}
                                  className="font-mono text-sm font-medium text-white hover:text-red-400"
                                >
                                  {payment.paymentId}
                                </Link>

                                <span className="rounded-full bg-red-500/10 px-2 py-1 text-xs text-red-400">
                                  FAILED
                                </span>

                              </div>

                              <p className="mt-2 text-sm text-zinc-500">
                                {payment.failureReason ||
                                  payment.failureCode}
                              </p>
                            </div>

                            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">

                              <div>
                                <p className="text-xs text-zinc-600">
                                  Amount
                                </p>

                                <p className="mt-1 text-sm font-medium text-white">
                                  {new Intl.NumberFormat(
                                    "en-IN",
                                    {
                                      style: "currency",
                                      currency:
                                        payment.currency ||
                                        "INR",
                                    }
                                  ).format(
                                    payment.amount
                                  )}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-zinc-600">
                                  Action
                                </p>

                                <p className="mt-1 text-sm font-medium text-red-400">
                                  {decision.action}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-zinc-600">
                                  Confidence
                                </p>

                                <p className="mt-1 text-sm font-medium text-green-400">
                                  {Math.round(
                                    decision.confidence
                                  )}%
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-zinc-600">
                                  Delay
                                </p>

                                <p className="mt-1 text-sm font-medium text-white">
                                  {decision.recommendedDelayMinutes ===
                                  0
                                    ? "Immediate"
                                    : `${decision.recommendedDelayMinutes} min`}
                                </p>
                              </div>

                            </div>

                          </div>

                          <div className="mt-5 border-t border-zinc-800 pt-4">

                            <p className="text-xs uppercase tracking-wider text-zinc-600">
                              AI Reasoning
                            </p>

                            <p className="mt-2 text-sm leading-6 text-zinc-400">
                              {decision.reason}
                            </p>

                          </div>

                        </div>
                      );
                    }
                  )}

                </div>
              )}

            </section>
          </>
        )}

      </div>
    </main>
  );
}