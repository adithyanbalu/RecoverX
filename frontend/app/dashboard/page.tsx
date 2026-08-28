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

export default function DashboardPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPayments = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/payments"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch payments");
        }

        const data: Payment[] = await response.json();
        setPayments(data);
      } catch (error) {
        console.error("Dashboard payment error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPayments();
  }, []);

  const totalPayments = payments.length;

  const failedPayments = payments.filter(
    (payment) =>
      payment.status.toUpperCase() === "FAILED"
  ).length;

  const recoveredPayments = payments.filter(
    (payment) =>
      payment.status.toUpperCase() === "RECOVERED"
  ).length;

  const failedAmount = payments
    .filter(
      (payment) =>
        payment.status.toUpperCase() === "FAILED"
    )
    .reduce(
      (total, payment) =>
        total + Number(payment.amount),
      0
    );

  const recoveredAmount = payments
    .filter(
      (payment) =>
        payment.status.toUpperCase() === "RECOVERED"
    )
    .reduce(
      (total, payment) =>
        total + Number(payment.amount),
      0
    );

  const formatCurrency = (
    amount: number,
    currency = "INR"
  ) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <main className="min-h-screen bg-[#050505] px-6 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-red-400">
                Revenue Recovery Platform
              </p>

              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                Operations Dashboard
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
                Monitor failed payments, AI recovery decisions,
                and revenue recovery activity from one place.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-xs font-medium text-green-400">
                AI Recovery Engine Operational
              </span>
            </div>
          </div>
        </header>

        {/* KPI Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-5 transition hover:border-zinc-700">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Total Payments
            </p>

            <p className="mt-3 text-3xl font-semibold text-white">
              {loading ? "—" : totalPayments}
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Payments monitored by RecoverX
            </p>
          </div>

          <div className="rounded-xl border border-red-500/20 bg-[#0d0d0f] p-5 transition hover:border-red-500/30">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Failed Payments
            </p>

            <p className="mt-3 text-3xl font-semibold text-red-400">
              {loading ? "—" : failedPayments}
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Requiring recovery decisions
            </p>
          </div>

          <div className="rounded-xl border border-green-500/20 bg-[#0d0d0f] p-5 transition hover:border-green-500/30">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Recovered Payments
            </p>

            <p className="mt-3 text-3xl font-semibold text-green-400">
              {loading ? "—" : recoveredPayments}
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Successfully recovered
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-5 transition hover:border-zinc-700">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Revenue at Risk
            </p>

            <p className="mt-3 text-2xl font-semibold text-white">
              {loading
                ? "—"
                : formatCurrency(failedAmount)}
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Failed payment value
            </p>
          </div>

        </section>

        {/* Main Content */}
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Payment Activity */}
          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] lg:col-span-2">

            <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                  Payment Activity
                </p>

                <h2 className="mt-1 text-lg font-semibold text-white">
                  Recent Payments
                </h2>
              </div>

              <Link
                href="/payments"
                className="text-xs font-medium text-red-400 transition hover:text-red-300"
              >
                View all →
              </Link>
            </div>

            <div className="divide-y divide-zinc-800">

              {loading && (
                <div className="px-6 py-10 text-center text-sm text-zinc-500">
                  Loading payment activity...
                </div>
              )}

              {!loading && payments.length === 0 && (
                <div className="px-6 py-10 text-center text-sm text-zinc-500">
                  No payments available.
                </div>
              )}

              {!loading &&
                payments.slice(0, 5).map((payment) => (
                  <Link
                    key={payment.id}
                    href={`/payments/${payment.paymentId}`}
                    className="flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-zinc-900/50"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-mono text-sm text-white">
                        {payment.paymentId}
                      </p>

                      <p className="mt-1 text-xs text-zinc-600">
                        {payment.failureCode ||
                          "Payment processed"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-medium text-zinc-200">
                        {formatCurrency(
                          Number(payment.amount),
                          payment.currency
                        )}
                      </p>

                      <span
                        className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          payment.status.toUpperCase() ===
                          "RECOVERED"
                            ? "bg-green-500/10 text-green-400"
                            : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        {payment.status}
                      </span>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

          {/* Recovery Intelligence */}
          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

            <p className="text-xs font-medium uppercase tracking-widest text-red-400">
              Recovery Intelligence
            </p>

            <h2 className="mt-2 text-lg font-semibold text-white">
              AI Recovery Engine
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              RecoverX analyzes payment failures and selects
              the safest recovery strategy.
            </p>

            <div className="mt-6 space-y-3">

              <div className="rounded-lg border border-zinc-800 bg-[#080809] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    Automatic Decisions
                  </span>

                  <span className="text-sm font-semibold text-green-400">
                    Active
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-zinc-800 bg-[#080809] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    Guardrails
                  </span>

                  <span className="text-sm font-semibold text-green-400">
                    Enabled
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-zinc-800 bg-[#080809] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-500">
                    Audit Trail
                  </span>

                  <span className="text-sm font-semibold text-green-400">
                    Enabled
                  </span>
                </div>
              </div>

            </div>

            <Link
              href="/recovery"
              className="mt-6 block rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-center text-sm font-medium text-red-400 transition hover:bg-red-500/10"
            >
              Open Recovery Engine
            </Link>
          </div>

        </section>

        {/* Revenue Summary */}
        <section className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Revenue Overview
            </p>

            <div className="mt-6 flex items-end justify-between">
              <div>
                <p className="text-xs text-zinc-600">
                  Successfully recovered
                </p>

                <p className="mt-2 text-2xl font-semibold text-green-400">
                  {loading
                    ? "—"
                    : formatCurrency(recoveredAmount)}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-zinc-600">
                  At risk
                </p>

                <p className="mt-2 text-lg font-semibold text-red-400">
                  {loading
                    ? "—"
                    : formatCurrency(failedAmount)}
                </p>
              </div>
            </div>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-green-500 transition-all"
                style={{
                  width:
                    failedAmount + recoveredAmount > 0
                      ? `${
                          (recoveredAmount /
                            (failedAmount +
                              recoveredAmount)) *
                          100
                        }%`
                      : "0%",
                }}
              />
            </div>

            <p className="mt-3 text-xs text-zinc-600">
              Recovery performance based on current payment data.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Platform Controls
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">

              <Link
                href="/analytics"
                className="rounded-lg border border-zinc-800 bg-[#080809] p-4 transition hover:border-zinc-700"
              >
                <p className="text-sm font-medium text-white">
                  Analytics
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Recovery metrics
                </p>
              </Link>

              <Link
                href="/audit-logs"
                className="rounded-lg border border-zinc-800 bg-[#080809] p-4 transition hover:border-zinc-700"
              >
                <p className="text-sm font-medium text-white">
                  Audit Logs
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  System activity
                </p>
              </Link>

              <Link
                href="/payments"
                className="rounded-lg border border-zinc-800 bg-[#080809] p-4 transition hover:border-zinc-700"
              >
                <p className="text-sm font-medium text-white">
                  Payments
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Payment operations
                </p>
              </Link>

              <Link
                href="/settings"
                className="rounded-lg border border-zinc-800 bg-[#080809] p-4 transition hover:border-zinc-700"
              >
                <p className="text-sm font-medium text-white">
                  Settings
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Platform configuration
                </p>
              </Link>

            </div>
          </div>

        </section>

      </div>
    </main>
  );
}