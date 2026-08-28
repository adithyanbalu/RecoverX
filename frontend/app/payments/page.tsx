"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Payment = {
  id: number;
  paymentId: string;
  customerId: string;
  amount: number;
  currency: string;
  status: string;
  failureCode: string | null;
  failureReason: string | null;
  attemptNumber: number;
  previousSuccessfulPayments: number;
  previousFailedPayments: number;
  createdAt: string;
};

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "http://localhost:8080/api/payments"
        );

        if (!response.ok) {
          throw new Error(
            `Failed to fetch payments (${response.status})`
          );
        }

        const data: Payment[] = await response.json();

        setPayments(data);
      } catch (err) {
        console.error("Payments API error:", err);

        setError(
          "Unable to load payments. Make sure the RecoverX backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const formatAmount = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatTime = (createdAt: string) => {
    const date = new Date(createdAt);

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const failedCount = payments.filter(
    (payment) => payment.status === "FAILED"
  ).length;

  const recoveredCount = payments.filter(
    (payment) => payment.status === "RECOVERED"
  ).length;

  const pendingCount = payments.filter(
    (payment) =>
      payment.status === "PENDING" ||
      payment.status === "RECOVERY_PENDING"
  ).length;

  return (
    <main className="min-h-screen bg-[#050505] px-8 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header>
          <p className="text-xs font-medium uppercase tracking-widest text-red-400">
            Payment Operations
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Payments
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Monitor payment failures and recovery activity across your business.
          </p>
        </header>

        {/* Summary Cards */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-5">
            <p className="text-sm text-zinc-500">
              Total Payments
            </p>

            <p className="mt-3 text-2xl font-semibold text-white">
              {loading ? "—" : payments.length}
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-5">
            <p className="text-sm text-zinc-500">
              Failed
            </p>

            <p className="mt-3 text-2xl font-semibold text-red-400">
              {loading ? "—" : failedCount}
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-5">
            <p className="text-sm text-zinc-500">
              Pending Recovery
            </p>

            <p className="mt-3 text-2xl font-semibold text-yellow-400">
              {loading ? "—" : pendingCount}
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-5">
            <p className="text-sm text-zinc-500">
              Recovered
            </p>

            <p className="mt-3 text-2xl font-semibold text-green-400">
              {loading ? "—" : recoveredCount}
            </p>
          </div>

        </section>

        {/* Payments Table */}
        <section className="mt-6 overflow-hidden rounded-xl border border-zinc-800 bg-[#0d0d0f]">

          {/* Table Header */}
          <div className="border-b border-zinc-800 px-6 py-5">
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              Transaction Monitor
            </p>

            <h2 className="mt-2 text-xl font-semibold text-white">
              Payment Activity
            </h2>
          </div>

          {/* Loading */}
          {loading && (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-zinc-700 border-t-red-500" />

              <p className="mt-4 text-sm text-zinc-500">
                Loading payments...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="px-6 py-12 text-center">

              <p className="text-sm font-medium text-red-400">
                Unable to load payments
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                {error}
              </p>

            </div>
          )}

          {/* Empty State */}
          {!loading && !error && payments.length === 0 && (
            <div className="px-6 py-12 text-center">

              <p className="text-sm font-medium text-white">
                No payments found
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                There are currently no payment records in the database.
              </p>

            </div>
          )}

          {/* Table */}
          {!loading && !error && payments.length > 0 && (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[1000px] text-left">

                <thead>
                  <tr className="border-b border-zinc-800">

                    <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Payment
                    </th>

                    <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Customer
                    </th>

                    <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Amount
                    </th>

                    <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Failure Reason
                    </th>

                    <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Recovery
                    </th>

                    <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Created
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {payments.map((payment) => (

                    <tr
                      key={payment.paymentId}
                      className="border-b border-zinc-800/70 transition hover:bg-zinc-900/50"
                    >

                      {/* Payment */}
                      <td className="px-6 py-5">

                        <Link
                          href={`/payments/${payment.paymentId}`}
                          className="group block"
                        >

                          <p className="font-mono text-sm text-white transition group-hover:text-red-400">
                            {payment.paymentId}
                          </p>

                          <p className="mt-1 text-xs text-zinc-600">
                            View payment details →
                          </p>

                        </Link>

                      </td>

                      {/* Customer */}
                      <td className="px-6 py-5">

                        <p className="text-sm text-zinc-300">
                          {payment.customerId}
                        </p>

                      </td>

                      {/* Amount */}
                      <td className="px-6 py-5">

                        <p className="text-sm font-medium text-white">
                          {formatAmount(
                            payment.amount,
                            payment.currency
                          )}
                        </p>

                      </td>

                      {/* Failure Reason */}
                      <td className="px-6 py-5">

                        <div>
                          <p className="text-sm text-zinc-400">
                            {payment.failureReason || "—"}
                          </p>

                          {payment.failureCode && (
                            <p className="mt-1 font-mono text-xs text-zinc-600">
                              {payment.failureCode}
                            </p>
                          )}
                        </div>

                      </td>

                      {/* Status */}
                      <td className="px-6 py-5">

                        {payment.status === "FAILED" && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-400">

                            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />

                            Failed

                          </span>
                        )}

                        {payment.status === "PENDING" && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-yellow-500/10 px-2.5 py-1 text-xs font-medium text-yellow-400">

                            <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />

                            Pending

                          </span>
                        )}

                        {payment.status === "RECOVERY_PENDING" && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-yellow-500/10 px-2.5 py-1 text-xs font-medium text-yellow-400">

                            <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />

                            Recovery Pending

                          </span>
                        )}

                        {payment.status === "RECOVERED" && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400">

                            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />

                            Recovered

                          </span>
                        )}

                        {![
                          "FAILED",
                          "PENDING",
                          "RECOVERY_PENDING",
                          "RECOVERED",
                        ].includes(payment.status) && (
                          <span className="inline-flex items-center gap-2 rounded-full bg-zinc-500/10 px-2.5 py-1 text-xs font-medium text-zinc-400">
                            {payment.status}
                          </span>
                        )}

                      </td>

                      {/* Recovery */}
                      <td className="px-6 py-5">

                        {payment.status === "FAILED" && (
                          <Link
                            href={`/payments/${payment.paymentId}`}
                            className="text-sm font-medium text-red-400 transition hover:text-red-300"
                          >
                            Analyze →
                          </Link>
                        )}

                        {payment.status === "RECOVERED" && (
                          <span className="text-sm font-medium text-green-400">
                            Recovered
                          </span>
                        )}

                        {(payment.status === "PENDING" ||
                          payment.status === "RECOVERY_PENDING") && (
                          <Link
                            href={`/payments/${payment.paymentId}`}
                            className="text-sm font-medium text-yellow-400 transition hover:text-yellow-300"
                          >
                            Review →
                          </Link>
                        )}

                      </td>

                      {/* Created */}
                      <td className="px-6 py-5">

                        <p className="text-sm text-zinc-500">
                          {formatTime(payment.createdAt)}
                        </p>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>
          )}

        </section>

      </div>
    </main>
  );
}