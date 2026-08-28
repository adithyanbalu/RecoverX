"use client";

import { useEffect, useState } from "react";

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

type RecoveryResult = {
  success?: boolean;
  paymentId?: string;
  action?: string;
  message?: string;
  recoveredAmount?: number;
  retryable?: boolean;
};

type AuditEvent = {
  id: number;
  paymentId: string;
  eventType: string;
  message: string;
  createdAt: string;
};

export default function PaymentDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [paymentId, setPaymentId] = useState<string | null>(null);

  const [payment, setPayment] = useState<Payment | null>(null);
  const [decision, setDecision] =
    useState<RecoveryDecision | null>(null);

  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [decisionLoading, setDecisionLoading] = useState(true);
  const [auditLoading, setAuditLoading] = useState(true);

  const [paymentError, setPaymentError] =
    useState<string | null>(null);

  const [decisionError, setDecisionError] =
    useState<string | null>(null);

  const [auditError, setAuditError] =
    useState<string | null>(null);

  const [isExecuting, setIsExecuting] = useState(false);

  const [recoveryMessage, setRecoveryMessage] =
    useState<string | null>(null);

  const [recoveryFailed, setRecoveryFailed] =
    useState(false);

  const [recoveryResult, setRecoveryResult] =
    useState<RecoveryResult | null>(null);

  const [isRecovered, setIsRecovered] = useState(false);

  /*
   * Resolve route parameter.
   */
  useEffect(() => {
    params.then((value) => {
      setPaymentId(value.id);
    });
  }, [params]);

  /*
   * Fetch payment.
   */
  useEffect(() => {
    if (!paymentId) {
      return;
    }

    const fetchPayment = async () => {
      setIsLoading(true);
      setPaymentError(null);

      try {
        const response = await fetch(
          `http://localhost:8080/api/payments/${paymentId}`
        );

        if (response.status === 404) {
          setPayment(null);
          setPaymentError("Payment not found.");
          return;
        }

        if (!response.ok) {
          throw new Error(
            `Payment API returned ${response.status}`
          );
        }

        const data: Payment = await response.json();

        setPayment(data);

        if (
          data.status &&
          data.status.toUpperCase() === "RECOVERED"
        ) {
          setIsRecovered(true);
        }
      } catch (error) {
        console.error("Payment fetch error:", error);

        setPayment(null);

        setPaymentError(
          "Unable to load payment. Make sure the RecoverX backend is running."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchPayment();
  }, [paymentId]);

  /*
   * Fetch real recovery decision.
   */
  useEffect(() => {
    if (!paymentId) {
      return;
    }

    const fetchDecision = async () => {
      setDecisionLoading(true);
      setDecisionError(null);

      try {
        const response = await fetch(
          `http://localhost:8080/api/recovery/${paymentId}`
        );

        if (!response.ok) {
          throw new Error(
            `Recovery API returned ${response.status}`
          );
        }

        const data: RecoveryDecision =
          await response.json();

        console.log(
          "RecoverX Recovery Decision:",
          data
        );

        setDecision(data);
      } catch (error) {
        console.error(
          "Recovery decision error:",
          error
        );

        setDecision(null);

        setDecisionError(
          "Unable to load AI recovery decision."
        );
      } finally {
        setDecisionLoading(false);
      }
    };

    fetchDecision();
  }, [paymentId]);

  /*
   * Fetch audit timeline.
   */
  useEffect(() => {
    if (!paymentId) {
      return;
    }

    const fetchAudit = async () => {
      setAuditLoading(true);
      setAuditError(null);

      try {
        const response = await fetch(
          `http://localhost:8080/api/audit/${paymentId}`
        );

        if (!response.ok) {
          throw new Error(
            `Audit API returned ${response.status}`
          );
        }

        const data: AuditEvent[] =
          await response.json();

        setAuditEvents(data);
      } catch (error) {
        console.error(
          "Audit fetch error:",
          error
        );

        setAuditEvents([]);

        setAuditError(
          "Unable to load recovery activity."
        );
      } finally {
        setAuditLoading(false);
      }
    };

    fetchAudit();
  }, [paymentId]);

  /*
   * Refresh audit timeline.
   */
  const refreshAudit = async () => {
    if (!paymentId) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/audit/${paymentId}`
      );

      if (response.ok) {
        const data: AuditEvent[] =
          await response.json();

        setAuditEvents(data);
      }
    } catch (error) {
      console.error(
        "Audit refresh error:",
        error
      );
    }
  };

  /*
   * Execute recovery.
   */
  const executeRecovery = async () => {
    if (!payment) {
      return;
    }

    setIsExecuting(true);
    setRecoveryMessage(null);
    setRecoveryFailed(false);
    setRecoveryResult(null);

    try {
      const response = await fetch(
        `http://localhost:8080/api/recovery/${payment.paymentId}/execute`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          `Recovery API returned ${response.status}`
        );
      }

      const result: RecoveryResult =
        await response.json();

      console.log(
        "RecoverX Recovery Result:",
        result
      );

      setRecoveryResult(result);

      if (result.success) {
        setIsRecovered(true);
        setRecoveryFailed(false);

        setRecoveryMessage(
          result.message ||
            "Payment recovery completed successfully."
        );
      } else {
        setRecoveryFailed(true);

        setRecoveryMessage(
          result.message ||
            "Recovery could not be completed."
        );
      }

      await refreshAudit();
    } catch (error) {
      console.error(
        "Recovery execution error:",
        error
      );

      setRecoveryFailed(true);

      setRecoveryMessage(
        "Unable to execute recovery. Make sure the RecoverX backend is running."
      );
    } finally {
      setIsExecuting(false);
    }
  };

  /*
   * Loading state.
   */
  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#050505] px-8 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-red-400">
              Payment Operations
            </p>

            <h1 className="mt-3 text-2xl font-semibold text-white">
              Loading Payment...
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Fetching payment information from RecoverX backend.
            </p>
          </div>
        </div>
      </main>
    );
  }

  /*
   * Payment not found.
   */
  if (!payment) {
    return (
      <main className="min-h-screen bg-[#050505] px-8 py-10">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-red-400">
              Payment Operations
            </p>

            <h1 className="mt-3 text-2xl font-semibold text-white">
              Payment Not Found
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              {paymentError ||
                "No payment exists with this ID."}
            </p>

            {paymentId && (
              <p className="mt-3 font-mono text-sm text-zinc-300">
                {paymentId}
              </p>
            )}
          </div>
        </div>
      </main>
    );
  }

  const statusIsRecovered =
    isRecovered ||
    payment.status.toUpperCase() === "RECOVERED";

  const formattedAmount =
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: payment.currency || "INR",
    }).format(payment.amount);

  const createdAt =
    new Date(payment.createdAt).toLocaleString(
      "en-IN",
      {
        dateStyle: "medium",
        timeStyle: "short",
      }
    );

  const formatEventType = (
    eventType: string
  ) => {
    return eventType
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(
        /\b\w/g,
        (char) => char.toUpperCase()
      );
  };

  const getEventDotClass = (
    eventType: string
  ) => {
    switch (eventType) {
      case "RECOVERY_SUCCESS":
        return "bg-green-500";

      case "RECOVERY_FAILED":
      case "GUARDRAIL_BLOCKED":
      case "EXECUTION_BLOCKED":
        return "bg-yellow-500";

      case "AI_DECISION":
        return "bg-purple-500";

      case "GUARDRAIL_APPROVED":
        return "bg-blue-500";

      case "RECOVERY_EXECUTED":
        return "bg-green-500";

      default:
        return "bg-red-500";
    }
  };

  const actionLabel =
    decision?.action || "Loading...";

  const confidence =
    decision
      ? Math.round(decision.confidence * 100)
      : 0;

  const delayMinutes =
    decision?.recommendedDelayMinutes ?? 0;

  const delayLabel =
    delayMinutes === 0
      ? "Immediate"
      : delayMinutes < 60
      ? `${delayMinutes} minutes`
      : `${delayMinutes / 60} hour${
          delayMinutes / 60 === 1 ? "" : "s"
        }`;

  return (
    <main className="min-h-screen bg-[#050505] px-8 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <header className="mb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-red-400">
            Payment Operations
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Payment Details
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Review payment information and AI-powered recovery intelligence.
          </p>
        </header>

        {/* Payment Overview */}

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Payment Information */}

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6 lg:col-span-2">

            <div className="flex items-start justify-between">

              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                  Payment ID
                </p>

                <p className="mt-3 font-mono text-lg text-white">
                  {payment.paymentId}
                </p>
              </div>

              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                  statusIsRecovered
                    ? "bg-green-500/10 text-green-400"
                    : "bg-red-500/10 text-red-400"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    statusIsRecovered
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                />

                {statusIsRecovered
                  ? "Recovered"
                  : payment.status}
              </span>

            </div>

            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">

              <div>
                <p className="text-xs text-zinc-500">
                  Amount
                </p>

                <p className="mt-2 text-xl font-semibold text-white">
                  {formattedAmount}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">
                  Customer
                </p>

                <p className="mt-2 text-sm font-medium text-zinc-200">
                  {payment.customerId}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">
                  Failure Code
                </p>

                <p className="mt-2 font-mono text-sm text-zinc-300">
                  {payment.failureCode || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">
                  Failure Reason
                </p>

                <p className="mt-2 text-sm font-medium text-red-400">
                  {payment.failureReason || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">
                  Attempt Number
                </p>

                <p className="mt-2 text-sm text-zinc-300">
                  {payment.attemptNumber}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">
                  Created
                </p>

                <p className="mt-2 text-sm text-zinc-300">
                  {createdAt}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">
                  Previous Successful Payments
                </p>

                <p className="mt-2 text-sm font-medium text-green-400">
                  {payment.previousSuccessfulPayments}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">
                  Previous Failed Payments
                </p>

                <p className="mt-2 text-sm font-medium text-red-400">
                  {payment.previousFailedPayments}
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">
                  Current Recovery Status
                </p>

                <p
                  className={`mt-2 text-sm font-medium ${
                    statusIsRecovered
                      ? "text-green-400"
                      : "text-yellow-400"
                  }`}
                >
                  {statusIsRecovered
                    ? "Recovered"
                    : "Awaiting recovery action"}
                </p>
              </div>

            </div>
          </div>

          {/* Recovery Status */}

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              Recovery Status
            </p>

            <h2
              className={`mt-3 text-2xl font-semibold ${
                statusIsRecovered
                  ? "text-green-400"
                  : isExecuting
                  ? "text-red-400"
                  : "text-yellow-400"
              }`}
            >
              {statusIsRecovered
                ? "Recovered"
                : isExecuting
                ? "Executing..."
                : "Pending"}
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              {statusIsRecovered
                ? "This payment has been successfully recovered."
                : "This payment is awaiting recovery action."}
            </p>

            {!statusIsRecovered &&
              decision &&
              decision.action === "RETRY" && (
                <button
                  onClick={executeRecovery}
                  disabled={isExecuting}
                  className="mt-6 w-full rounded-lg bg-red-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isExecuting
                    ? "Executing Recovery..."
                    : "Execute Recovery"}
                </button>
              )}

            {!statusIsRecovered &&
              decision &&
              decision.action !== "RETRY" && (
                <div className="mt-6 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-yellow-500">
                    Manual Action Required
                  </p>

                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {decision.action === "SEND_REMINDER"
                      ? "RecoverX recommends contacting the customer before attempting another payment."
                      : decision.action === "MANUAL_REVIEW"
                      ? "This payment requires manual review before recovery."
                      : "RecoverX has decided that no automatic recovery should be performed."}
                  </p>
                </div>
              )}

            {statusIsRecovered && (
              <div className="mt-6 rounded-lg border border-green-500/20 bg-green-500/10 p-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" />

                  <span className="text-sm font-medium text-green-400">
                    Recovery successful
                  </span>
                </div>
              </div>
            )}

          </div>
        </section>

        {/* AI Recovery Engine */}

        <section className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

          <div className="flex items-start justify-between">

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-red-400">
                AI Recovery Engine
              </p>

              <h2 className="mt-2 text-xl font-semibold text-white">
                Recovery Decision
              </h2>
            </div>

            {decision && (
              <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                {confidence}% Confidence
              </span>
            )}

          </div>

          {decisionLoading && (
            <div className="mt-6 rounded-lg border border-zinc-800 bg-[#080809] p-6">
              <p className="text-sm text-zinc-500">
                Loading AI recovery decision...
              </p>
            </div>
          )}

          {!decisionLoading && decisionError && (
            <div className="mt-6 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-6">
              <p className="text-sm text-yellow-400">
                {decisionError}
              </p>
            </div>
          )}

          {!decisionLoading &&
            !decisionError &&
            decision && (
              <div className="mt-6 rounded-lg border border-zinc-800 bg-[#080809] p-6">

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-500">
                      Recommended Action
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-red-400">
                      {actionLabel}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-500">
                      Recommended Delay
                    </p>

                    <p className="mt-2 text-lg font-medium text-white">
                      {delayLabel}
                    </p>
                  </div>

                </div>

                <div className="mt-7 border-t border-zinc-800 pt-6">

                  <p className="text-xs uppercase tracking-wider text-zinc-500">
                    AI Reasoning
                  </p>

                  <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-300">
                    {decision.reason}
                  </p>

                </div>

                <div className="mt-7 grid grid-cols-1 gap-6 border-t border-zinc-800 pt-6 sm:grid-cols-3">

                  <div>
                    <p className="text-xs text-zinc-500">
                      AI Confidence
                    </p>

                    <p className="mt-2 text-sm font-medium text-white">
                      {confidence}%
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-zinc-500">
                      Suggested Action
                    </p>

                    <p className="mt-2 text-sm font-medium text-red-400">
                      {actionLabel}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-zinc-500">
                      Recovery Strategy
                    </p>

                    <p className="mt-2 text-sm font-medium text-white">
                      Policy Optimized
                    </p>
                  </div>

                </div>

              </div>
            )}

        </section>

        {/* Recovery Result */}

        {recoveryMessage && (
          <section className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

            <div className="flex items-start gap-4">

              <div
                className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  recoveryFailed
                    ? "bg-yellow-500/10"
                    : "bg-green-500/10"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    recoveryFailed
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                />
              </div>

              <div className="flex-1">

                <p
                  className={`text-sm font-semibold ${
                    recoveryFailed
                      ? "text-yellow-400"
                      : "text-green-400"
                  }`}
                >
                  {recoveryFailed
                    ? "Recovery attempt completed safely"
                    : "Recovery completed successfully"}
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {recoveryMessage}
                </p>

                {recoveryResult && (
                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">

                    <div>
                      <p className="text-xs text-zinc-500">
                        Action
                      </p>

                      <p className="mt-1 text-sm font-medium text-white">
                        {recoveryResult.action ||
                          actionLabel}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-zinc-500">
                        Recovered Amount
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
                          Number(
                            recoveryResult.recoveredAmount ||
                              0
                          )
                        )}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-zinc-500">
                        Retryable
                      </p>

                      <p
                        className={`mt-1 text-sm font-medium ${
                          recoveryResult.retryable
                            ? "text-yellow-400"
                            : "text-zinc-300"
                        }`}
                      >
                        {recoveryResult.retryable
                          ? "Yes"
                          : "No"}
                      </p>
                    </div>

                  </div>
                )}

              </div>
            </div>

          </section>
        )}

        {/* Audit Timeline */}

        <section className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Recovery Timeline
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            Payment Recovery Activity
          </h2>

          {auditLoading && (
            <div className="mt-7 rounded-lg border border-zinc-800 bg-[#080809] p-5">
              <p className="text-sm text-zinc-500">
                Loading recovery activity...
              </p>
            </div>
          )}

          {!auditLoading && auditError && (
            <div className="mt-7 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-5">
              <p className="text-sm text-yellow-400">
                {auditError}
              </p>
            </div>
          )}

          {!auditLoading &&
            !auditError &&
            auditEvents.length === 0 && (
              <div className="mt-7 rounded-lg border border-zinc-800 bg-[#080809] p-5">
                <p className="text-sm text-zinc-500">
                  No recovery activity recorded yet.
                </p>
              </div>
            )}

          {!auditLoading &&
            !auditError &&
            auditEvents.length > 0 && (
              <div className="mt-7 space-y-6">

                {auditEvents.map(
                  (event, index) => {

                    const isLast =
                      index ===
                      auditEvents.length - 1;

                    const eventTime =
                      new Date(
                        event.createdAt
                      ).toLocaleString(
                        "en-IN",
                        {
                          dateStyle: "medium",
                          timeStyle: "short",
                        }
                      );

                    return (
                      <div
                        key={event.id}
                        className="flex gap-4"
                      >

                        <div className="flex flex-col items-center">

                          <span
                            className={`h-3 w-3 rounded-full ${getEventDotClass(
                              event.eventType
                            )}`}
                          />

                          {!isLast && (
                            <span className="mt-2 h-full w-px bg-zinc-800" />
                          )}

                        </div>

                        <div className="pb-4">

                          <p className="text-sm font-medium text-white">
                            {formatEventType(
                              event.eventType
                            )}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-zinc-500">
                            {event.message}
                          </p>

                          <p className="mt-1 text-xs text-zinc-600">
                            {eventTime}
                          </p>

                        </div>

                      </div>
                    );
                  }
                )}

              </div>
            )}

        </section>

      </div>
    </main>
  );
}