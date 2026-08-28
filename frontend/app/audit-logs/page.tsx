"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Payment = {
  paymentId: string;
  customerId: string;
  amount: number;
  currency: string;
  status: string;
};

type AuditEvent = {
  id: number;
  paymentId: string;
  eventType: string;
  message: string;
  createdAt: string;
};

export default function AuditLogsPage() {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAuditLogs = async () => {
      try {
        /*
         * First get all payments.
         */
        const paymentsResponse = await fetch(
          "http://localhost:8080/api/payments"
        );

        if (!paymentsResponse.ok) {
          throw new Error(
            "Unable to load payments"
          );
        }

        const payments: Payment[] =
          await paymentsResponse.json();

        /*
         * Then fetch audit events for every payment.
         */
        const auditResults =
          await Promise.all(
            payments.map(async (payment) => {
              try {
                const response =
                  await fetch(
                    `http://localhost:8080/api/audit/${payment.paymentId}`
                  );

                if (!response.ok) {
                  return [];
                }

                return (await response.json()) as AuditEvent[];
              } catch {
                return [];
              }
            })
          );

        const allEvents =
          auditResults.flat();

        /*
         * Newest events first.
         */
        allEvents.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );

        setEvents(allEvents);
      } catch (err) {
        console.error(err);

        setError(
          "Unable to load audit logs. Make sure the RecoverX backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    loadAuditLogs();
  }, []);

  const formatEventType = (
    eventType: string
  ) => {
    return eventType
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );
  };

  const getDotClass = (
    eventType: string
  ) => {
    if (
      eventType === "RECOVERY_SUCCESS"
    ) {
      return "bg-green-500";
    }

    if (
      eventType === "RECOVERY_FAILED" ||
      eventType === "GUARDRAIL_BLOCKED"
    ) {
      return "bg-yellow-500";
    }

    if (
      eventType === "AI_DECISION"
    ) {
      return "bg-purple-500";
    }

    if (
      eventType === "GUARDRAIL_APPROVED"
    ) {
      return "bg-blue-500";
    }

    return "bg-red-500";
  };

  return (
    <main className="min-h-screen bg-[#050505] px-8 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <header className="mb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-red-400">
            System Transparency
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Audit Logs
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Complete recovery activity and system decision history.
          </p>
        </header>

        {/* Summary */}

        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Total Events
            </p>

            <p className="mt-3 text-3xl font-semibold text-white">
              {events.length}
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Recorded system events
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Recovery Events
            </p>

            <p className="mt-3 text-3xl font-semibold text-red-400">
              {
                events.filter((event) =>
                  event.eventType.startsWith(
                    "RECOVERY"
                  )
                ).length
              }
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Recovery execution activity
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              AI Decisions
            </p>

            <p className="mt-3 text-3xl font-semibold text-purple-400">
              {
                events.filter(
                  (event) =>
                    event.eventType ===
                    "AI_DECISION"
                ).length
              }
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              AI recovery recommendations
            </p>
          </div>

        </section>

        {/* Audit Timeline */}

        <section className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                Activity Stream
              </p>

              <h2 className="mt-2 text-xl font-semibold text-white">
                Recovery Audit Trail
              </h2>
            </div>

            <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
              Live Data
            </span>

          </div>

          {/* Loading */}

          {loading && (
            <div className="mt-7 rounded-lg border border-zinc-800 bg-[#080809] p-6">
              <p className="text-sm text-zinc-500">
                Loading audit activity...
              </p>
            </div>
          )}

          {/* Error */}

          {!loading && error && (
            <div className="mt-7 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-6">
              <p className="text-sm text-yellow-400">
                {error}
              </p>
            </div>
          )}

          {/* Empty */}

          {!loading &&
            !error &&
            events.length === 0 && (
              <div className="mt-7 rounded-lg border border-zinc-800 bg-[#080809] p-6">
                <p className="text-sm text-zinc-500">
                  No audit events have been recorded yet.
                </p>
              </div>
            )}

          {/* Events */}

          {!loading &&
            !error &&
            events.length > 0 && (
              <div className="mt-8">

                {events.map(
                  (event, index) => {

                    const isLast =
                      index ===
                      events.length - 1;

                    const eventTime =
                      new Date(
                        event.createdAt
                      ).toLocaleString(
                        "en-IN",
                        {
                          dateStyle:
                            "medium",
                          timeStyle:
                            "short",
                        }
                      );

                    return (
                      <div
                        key={`${event.id}-${event.paymentId}`}
                        className="flex gap-5"
                      >

                        {/* Timeline */}

                        <div className="flex flex-col items-center">

                          <span
                            className={`mt-1 h-3 w-3 shrink-0 rounded-full ${getDotClass(
                              event.eventType
                            )}`}
                          />

                          {!isLast && (
                            <span className="mt-2 h-full min-h-16 w-px bg-zinc-800" />
                          )}

                        </div>

                        {/* Event */}

                        <div className="flex-1 pb-8">

                          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">

                            <div>

                              <p className="text-sm font-medium text-white">
                                {formatEventType(
                                  event.eventType
                                )}
                              </p>

                              <Link
                                href={`/payments/${event.paymentId}`}
                                className="mt-1 inline-block font-mono text-xs text-red-400 hover:text-red-300"
                              >
                                {event.paymentId}
                              </Link>

                            </div>

                            <p className="text-xs text-zinc-600">
                              {eventTime}
                            </p>

                          </div>

                          <div className="mt-3 rounded-lg border border-zinc-800 bg-[#080809] p-4">

                            <p className="text-sm leading-6 text-zinc-400">
                              {event.message}
                            </p>

                          </div>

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