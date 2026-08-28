"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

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

export default function HomePage() {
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
          throw new Error("Unable to fetch payments");
        }

        const data: Payment[] = await response.json();

        setPayments(data);
      } catch (err) {
        console.error(err);

        setError(
          "Unable to connect to RecoverX backend."
        );
      } finally {
        setLoading(false);
      }
    };

    loadPayments();
  }, []);

  const stats = useMemo(() => {
    const total = payments.length;

    const failed = payments.filter(
      (payment) =>
        payment.status.toUpperCase() === "FAILED"
    ).length;

    const recovered = payments.filter(
      (payment) =>
        payment.status.toUpperCase() === "RECOVERED"
    ).length;

    const atRisk = payments
      .filter(
        (payment) =>
          payment.status.toUpperCase() === "FAILED"
      )
      .reduce(
        (sum, payment) =>
          sum + Number(payment.amount || 0),
        0
      );

    const recoveredAmount = payments
      .filter(
        (payment) =>
          payment.status.toUpperCase() === "RECOVERED"
      )
      .reduce(
        (sum, payment) =>
          sum + Number(payment.amount || 0),
        0
      );

    const recoveryRate =
      total > 0
        ? Math.round((recovered / total) * 100)
        : 0;

    return {
      total,
      failed,
      recovered,
      atRisk,
      recoveredAmount,
      recoveryRate,
    };
  }, [payments]);

  const formatCurrency = (
    amount: number,
    currency = "INR"
  ) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  const getFailureLabel = (
    code?: string
  ) => {
    if (!code) return "Unknown";

    return code
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(
        /\b\w/g,
        (char) => char.toUpperCase()
      );
  };

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Top bar */}

        <header className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Recovery Engine Online
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Revenue Recovery
              <span className="text-red-400">.</span>
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
              Monitor failed payments, understand recovery
              opportunities, and let AI determine the safest
              next action.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/payments"
              className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
            >
              View Payments
            </Link>

            <Link
              href="/recovery"
              className="rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-500/10 transition hover:bg-red-600"
            >
              Recovery Center
            </Link>
          </div>
        </header>

        {/* Hero metric */}

        <section className="relative mb-6 overflow-hidden rounded-2xl border border-zinc-800 bg-[#0c0c0e]">

          <div className="recoverx-grid absolute inset-0 opacity-40" />

          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-red-500/10 blur-3xl" />

          <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_0.6fr]">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Revenue at Risk
              </p>

              <div className="mt-4 flex items-end gap-4">
                <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  {loading
                    ? "—"
                    : formatCurrency(
                        stats.atRisk
                      )}
                </h2>

                {!loading && stats.atRisk > 0 && (
                  <span className="mb-1 rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-400">
                    Requires attention
                  </span>
                )}
              </div>

              <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-500">
                Failed transactions currently represent
                recoverable revenue. RecoverX analyzes each
                failure before recommending an action.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/recovery"
                  className="rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold transition hover:bg-red-600"
                >
                  Analyze Recovery
                </Link>

                <Link
                  href="/analytics"
                  className="rounded-lg border border-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-900"
                >
                  View Analytics →
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-end">

              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-red-500/20 bg-red-500/[0.03]">

                <div className="absolute inset-3 rounded-full border border-zinc-800" />

                <div className="text-center">
                  <p className="text-4xl font-semibold text-red-400">
                    {loading
                      ? "—"
                      : `${stats.recoveryRate}%`}
                  </p>

                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                    Recovery Rate
                  </p>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* KPI cards */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <MetricCard
            label="Total Payments"
            value={
              loading
                ? "—"
                : stats.total.toString()
            }
            description="Transactions monitored"
            icon="◈"
          />

          <MetricCard
            label="Failed Payments"
            value={
              loading
                ? "—"
                : stats.failed.toString()
            }
            description="Need recovery analysis"
            icon="!"
            danger
          />

          <MetricCard
            label="Recovered"
            value={
              loading
                ? "—"
                : stats.recovered.toString()
            }
            description="Successfully recovered"
            icon="✓"
            success
          />

          <MetricCard
            label="Recovered Revenue"
            value={
              loading
                ? "—"
                : formatCurrency(
                    stats.recoveredAmount
                  )
            }
            description="Revenue saved"
            icon="₹"
            success
          />

        </section>

        {/* Main content */}

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">

          {/* Recent payments */}

          <div className="recoverx-card overflow-hidden">

            <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-5">

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Live Operations
                </p>

                <h2 className="mt-1 text-lg font-semibold text-white">
                  Recent Payment Activity
                </h2>
              </div>

              <Link
                href="/payments"
                className="text-xs font-medium text-red-400 transition hover:text-red-300"
              >
                View all →
              </Link>

            </div>

            {error && (
              <div className="m-6 rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                <p className="text-sm text-red-400">
                  {error}
                </p>
              </div>
            )}

            {loading ? (
              <div className="space-y-3 p-6">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-16 animate-pulse rounded-lg bg-zinc-900"
                  />
                ))}
              </div>
            ) : payments.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm text-zinc-500">
                  No payment activity available.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-zinc-800/80">

                {payments
                  .slice(0, 5)
                  .map((payment) => {

                    const recovered =
                      payment.status.toUpperCase() ===
                      "RECOVERED";

                    return (
                      <Link
                        key={payment.id}
                        href={`/payments/${payment.paymentId}`}
                        className="group flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-white/[0.02]"
                      >

                        <div className="flex min-w-0 items-center gap-4">

                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                              recovered
                                ? "bg-green-500/10 text-green-400"
                                : "bg-red-500/10 text-red-400"
                            }`}
                          >
                            {recovered
                              ? "✓"
                              : "!"}
                          </div>

                          <div className="min-w-0">

                            <p className="truncate font-mono text-sm text-zinc-200">
                              {payment.paymentId}
                            </p>

                            <p className="mt-1 truncate text-xs text-zinc-600">
                              {getFailureLabel(
                                payment.failureCode
                              )}{" "}
                              ·{" "}
                              {formatDate(
                                payment.createdAt
                              )}
                            </p>

                          </div>

                        </div>

                        <div className="text-right">

                          <p className="text-sm font-semibold text-white">
                            {formatCurrency(
                              Number(
                                payment.amount
                              ),
                              payment.currency
                            )}
                          </p>

                          <p
                            className={`mt-1 text-[10px] font-semibold uppercase tracking-wider ${
                              recovered
                                ? "text-green-400"
                                : "text-red-400"
                            }`}
                          >
                            {recovered
                              ? "Recovered"
                              : "Failed"}
                          </p>

                        </div>

                      </Link>
                    );
                  })}

              </div>
            )}

          </div>

          {/* AI engine */}

          <div className="recoverx-card relative overflow-hidden p-6">

            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="relative">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-purple-400">
                    Intelligence
                  </p>

                  <h2 className="mt-1 text-lg font-semibold">
                    AI Recovery Engine
                  </h2>
                </div>

                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                  ✦
                </span>

              </div>

              <div className="mt-6 rounded-xl border border-zinc-800 bg-black/30 p-5">

                <div className="flex items-center gap-3">

                  <span className="h-2 w-2 rounded-full bg-green-500" />

                  <span className="text-xs font-medium text-green-400">
                    Operational
                  </span>

                </div>

                <p className="mt-4 text-sm leading-6 text-zinc-400">
                  RecoverX evaluates payment failures,
                  retry capacity and recovery risk before
                  recommending the next action.
                </p>

              </div>

              <div className="mt-5 space-y-3">

                <InsightRow
                  label="Decision Engine"
                  value="Active"
                />

                <InsightRow
                  label="Guardrails"
                  value="Enforced"
                />

                <InsightRow
                  label="Audit Trail"
                  value="Recording"
                />

              </div>

              <Link
                href="/recovery"
                className="mt-6 block w-full rounded-lg border border-zinc-800 py-2.5 text-center text-sm font-medium text-zinc-300 transition hover:border-purple-500/30 hover:bg-purple-500/5 hover:text-white"
              >
                Open Recovery Engine
              </Link>

            </div>

          </div>

        </section>

        {/* Bottom intelligence section */}

        <section className="mt-6 grid gap-6 md:grid-cols-3">

          <QuickAction
            href="/analytics"
            eyebrow="Performance"
            title="Recovery Analytics"
            description="Track recovery rate, revenue impact and payment trends."
            icon="↗"
          />

          <QuickAction
            href="/audit-logs"
            eyebrow="Compliance"
            title="Audit Trail"
            description="Review every recovery decision and execution event."
            icon="≡"
          />

          <QuickAction
            href="/settings"
            eyebrow="Configuration"
            title="System Settings"
            description="Review RecoverX operational configuration."
            icon="⚙"
          />

        </section>

        {/* Footer */}

        <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-zinc-900 py-6 text-xs text-zinc-600 sm:flex-row">
          <p>
            RecoverX · AI-powered revenue recovery platform
          </p>

          <p>
            Test Mode · Recovery Engine v1.0
          </p>
        </footer>

      </div>
    </main>
  );
}

function MetricCard({
  label,
  value,
  description,
  icon,
  danger,
  success,
}: {
  label: string;
  value: string;
  description: string;
  icon: string;
  danger?: boolean;
  success?: boolean;
}) {
  return (
    <div className="recoverx-card p-5">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-500">
            {label}
          </p>

          <p
            className={`mt-3 text-2xl font-semibold tracking-tight ${
              danger
                ? "text-red-400"
                : success
                ? "text-green-400"
                : "text-white"
            }`}
          >
            {value}
          </p>
        </div>

        <span
          className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm ${
            danger
              ? "bg-red-500/10 text-red-400"
              : success
              ? "bg-green-500/10 text-green-400"
              : "bg-zinc-800 text-zinc-400"
          }`}
        >
          {icon}
        </span>

      </div>

      <p className="mt-3 text-xs text-zinc-600">
        {description}
      </p>

    </div>
  );
}

function InsightRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-900 pb-3 last:border-0 last:pb-0">

      <span className="text-xs text-zinc-500">
        {label}
      </span>

      <span className="text-xs font-medium text-zinc-300">
        {value}
      </span>

    </div>
  );
}

function QuickAction({
  href,
  eyebrow,
  title,
  description,
  icon,
}: {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <Link
      href={href}
      className="recoverx-card group p-5 transition hover:-translate-y-0.5"
    >

      <div className="flex items-start justify-between">

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-600">
            {eyebrow}
          </p>

          <h3 className="mt-2 text-base font-semibold text-white">
            {title}
          </h3>
        </div>

        <span className="text-lg text-zinc-600 transition group-hover:text-red-400">
          {icon}
        </span>

      </div>

      <p className="mt-3 text-xs leading-5 text-zinc-600">
        {description}
      </p>

    </Link>
  );
}