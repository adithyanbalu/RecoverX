import Link from "next/link";

export default function Home() {
  const metrics = [
    {
      label: "Revenue Recovered",
      value: "$48,290",
      change: "+12.5%",
      description: "vs. previous period",
    },
    {
      label: "Failed Payments",
      value: "1,284",
      change: "+8.2%",
      description: "this month",
    },
    {
      label: "Recovery Rate",
      value: "76.4%",
      change: "+4.6%",
      description: "vs. previous period",
    },
    {
      label: "Pending Recovery",
      value: "$12,840",
      change: "142",
      description: "payments awaiting action",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050505] px-8 py-8">
      {/* Dashboard Header */}
      <header className="flex items-start justify-between">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-red-400">
            Revenue Intelligence
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Monitor failed payments and AI-powered recovery activity.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-green-500" />

          <span className="text-xs font-medium text-zinc-300">
            AI Engine Operational
          </span>
        </div>
      </header>

      {/* KPI Metrics */}
      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-5 transition hover:border-zinc-700"
          >
            <p className="text-sm text-zinc-500">{metric.label}</p>

            <div className="mt-3 flex items-end justify-between">
              <p className="text-2xl font-semibold tracking-tight text-white">
                {metric.value}
              </p>

              <span className="text-xs font-medium text-green-400">
                {metric.change}
              </span>
            </div>

            <p className="mt-2 text-xs text-zinc-600">
              {metric.description}
            </p>
          </div>
        ))}
      </section>

      {/* AI Recovery Overview */}
      <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Latest Recovery Decision */}
        <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6 lg:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-red-400">
                AI Recovery Engine
              </p>

              <h2 className="mt-2 text-xl font-semibold text-white">
                Latest Recovery Decision
              </h2>
            </div>

            <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
              High Confidence
            </span>
          </div>

          <div className="mt-6 rounded-lg border border-zinc-800 bg-[#080809] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500">Payment</p>

                <p className="mt-1 font-mono text-sm text-white">
                  pay_demo_failure
                </p>
              </div>

              <div className="rounded-lg bg-red-500/10 px-4 py-2">
                <p className="text-xs uppercase tracking-wider text-red-400">
                  Recommended Action
                </p>

                <p className="mt-1 text-lg font-semibold text-red-400">
                  RETRY
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-zinc-800 pt-5">
              <p className="text-xs uppercase tracking-wider text-zinc-500">
                AI Reasoning
              </p>

              <p className="mt-2 text-sm leading-6 text-zinc-300">
                Transient network failure or soft decline detected; temporary
                delay recommended before retrying.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500">Confidence</p>

                <p className="mt-1 text-sm font-medium text-white">
                  85%
                </p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">
                  Recommended Delay
                </p>

                <p className="mt-1 text-sm font-medium text-white">
                  15 minutes
                </p>
              </div>

              <button className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600">
                Execute Recovery
              </button>
            </div>
          </div>
        </div>

        {/* Recovery Status */}
        <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Recovery Status
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            System Activity
          </h2>

          <div className="mt-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">
                AI decisions
              </span>

              <span className="text-sm font-medium text-white">
                342
              </span>
            </div>

            <div className="h-px bg-zinc-800" />

            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">
                Successful recoveries
              </span>

              <span className="text-sm font-medium text-green-400">
                261
              </span>
            </div>

            <div className="h-px bg-zinc-800" />

            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">
                Recovery pending
              </span>

              <span className="text-sm font-medium text-yellow-400">
                81
              </span>
            </div>

            <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-900/40 p-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500" />

                <span className="text-xs font-medium text-zinc-300">
                  Gemini decision engine online
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Payment Activity */}
      <section className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0f]">
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              Payment Operations
            </p>

            <h2 className="mt-2 text-xl font-semibold text-white">
              Recent Payment Activity
            </h2>
          </div>

          <button className="rounded-lg border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-900 hover:text-white">
            View all payments
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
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
                  Time
                </th>
              </tr>
            </thead>

            <tbody>
              {/* Payment 1 */}
              <tr className="border-b border-zinc-800/70 transition hover:bg-zinc-900/40">
                <td className="px-6 py-4">
                  <Link
                    href="/payments/pay_demo_failure"
                    className="font-mono text-sm text-white transition hover:text-red-400"
                  >
                    pay_demo_failure
                  </Link>
                </td>

                <td className="px-6 py-4 text-sm text-zinc-300">
                  Alex Johnson
                </td>

                <td className="px-6 py-4 text-sm font-medium text-white">
                  $249.00
                </td>

                <td className="px-6 py-4">
                  <span className="text-sm text-zinc-400">
                    Network failure
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    Failed
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-red-400">
                    Retry
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-zinc-500">
                  2 min ago
                </td>
              </tr>

              {/* Payment 2 */}
              <tr className="border-b border-zinc-800/70 transition hover:bg-zinc-900/40">
                <td className="px-6 py-4">
                  <Link
                    href="/payments/pay_demo_002"
                    className="font-mono text-sm text-white transition hover:text-red-400"
                  >
                    pay_demo_002
                  </Link>
                </td>

                <td className="px-6 py-4 text-sm text-zinc-300">
                  Sarah Williams
                </td>

                <td className="px-6 py-4 text-sm font-medium text-white">
                  $89.50
                </td>

                <td className="px-6 py-4">
                  <span className="text-sm text-zinc-400">
                    Insufficient funds
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-yellow-500/10 px-2.5 py-1 text-xs font-medium text-yellow-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />
                    Pending
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-yellow-400">
                    Contact
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-zinc-500">
                  18 min ago
                </td>
              </tr>

              {/* Payment 3 */}
              <tr className="border-b border-zinc-800/70 transition hover:bg-zinc-900/40">
                <td className="px-6 py-4">
                  <Link
                    href="/payments/pay_demo_001"
                    className="font-mono text-sm text-white transition hover:text-red-400"
                  >
                    pay_demo_001
                  </Link>
                </td>

                <td className="px-6 py-4 text-sm text-zinc-300">
                  Michael Chen
                </td>

                <td className="px-6 py-4 text-sm font-medium text-white">
                  $420.00
                </td>

                <td className="px-6 py-4">
                  <span className="text-sm text-zinc-400">
                    Card declined
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                    Recovered
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-green-400">
                    Retry successful
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-zinc-500">
                  42 min ago
                </td>
              </tr>

              {/* Payment 4 */}
              <tr className="transition hover:bg-zinc-900/40">
                <td className="px-6 py-4">
                  <Link
                    href="/payments/pay_demo_003"
                    className="font-mono text-sm text-white transition hover:text-red-400"
                  >
                    pay_demo_003
                  </Link>
                </td>

                <td className="px-6 py-4 text-sm text-zinc-300">
                  Emma Davis
                </td>

                <td className="px-6 py-4 text-sm font-medium text-white">
                  $175.00
                </td>

                <td className="px-6 py-4">
                  <span className="text-sm text-zinc-400">
                    Timeout
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    Failed
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-red-400">
                    Retry
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-zinc-500">
                  1 hr ago
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}