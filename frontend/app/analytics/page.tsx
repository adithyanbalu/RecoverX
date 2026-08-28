"use client";

export default function AnalyticsPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-8 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-400">
            Recovery Intelligence
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Recovery Analytics
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Monitor recovery performance, recovered revenue, and AI decisions.
          </p>
        </header>

        {/* KPI Cards */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Recovery Rate
            </p>

            <p className="mt-3 text-3xl font-semibold text-green-400">
              76.4%
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Overall recovery performance
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Revenue Recovered
            </p>

            <p className="mt-3 text-3xl font-semibold text-white">
              ₹48,290
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Successfully recovered
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              AI Decisions
            </p>

            <p className="mt-3 text-3xl font-semibold text-purple-400">
              342
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Decisions generated
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
            <p className="text-xs uppercase tracking-wider text-zinc-500">
              Pending Recovery
            </p>

            <p className="mt-3 text-3xl font-semibold text-yellow-400">
              ₹12,840
            </p>

            <p className="mt-2 text-xs text-zinc-600">
              Awaiting recovery action
            </p>
          </div>

        </section>

        {/* Recovery Performance */}
        <section className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-blue-400">
                Performance
              </p>

              <h2 className="mt-2 text-xl font-semibold text-white">
                Recovery Performance
              </h2>
            </div>

            <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
              AI Engine Operational
            </span>
          </div>

          {/* Simple bar visualization */}
          <div className="mt-8 space-y-6">

            <div>
              <div className="mb-2 flex justify-between">
                <span className="text-sm text-zinc-400">
                  Successful Recoveries
                </span>

                <span className="text-sm font-medium text-green-400">
                  76.4%
                </span>
              </div>

              <div className="h-2 rounded-full bg-zinc-800">
                <div
                  className="h-2 rounded-full bg-green-500"
                  style={{ width: "76.4%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between">
                <span className="text-sm text-zinc-400">
                  Recovery Pending
                </span>

                <span className="text-sm font-medium text-yellow-400">
                  23.6%
                </span>
              </div>

              <div className="h-2 rounded-full bg-zinc-800">
                <div
                  className="h-2 rounded-full bg-yellow-500"
                  style={{ width: "23.6%" }}
                />
              </div>
            </div>

          </div>
        </section>

        {/* AI Decision Distribution */}
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">

          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

            <p className="text-xs font-medium uppercase tracking-widest text-purple-400">
              AI Intelligence
            </p>

            <h2 className="mt-2 text-xl font-semibold text-white">
              AI Decision Distribution
            </h2>

            <div className="mt-7 space-y-5">

              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">
                  RETRY
                </span>

                <span className="font-medium text-red-400">
                  58%
                </span>
              </div>

              <div className="h-2 rounded-full bg-zinc-800">
                <div
                  className="h-2 rounded-full bg-red-500"
                  style={{ width: "58%" }}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">
                  SEND REMINDER
                </span>

                <span className="font-medium text-yellow-400">
                  24%
                </span>
              </div>

              <div className="h-2 rounded-full bg-zinc-800">
                <div
                  className="h-2 rounded-full bg-yellow-500"
                  style={{ width: "24%" }}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">
                  MANUAL REVIEW
                </span>

                <span className="font-medium text-purple-400">
                  12%
                </span>
              </div>

              <div className="h-2 rounded-full bg-zinc-800">
                <div
                  className="h-2 rounded-full bg-purple-500"
                  style={{ width: "12%" }}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">
                  STOP
                </span>

                <span className="font-medium text-zinc-400">
                  6%
                </span>
              </div>

              <div className="h-2 rounded-full bg-zinc-800">
                <div
                  className="h-2 rounded-full bg-zinc-500"
                  style={{ width: "6%" }}
                />
              </div>

            </div>
          </div>

          {/* Recovery Summary */}
          <div className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">

            <p className="text-xs font-medium uppercase tracking-widest text-green-400">
              Recovery Summary
            </p>

            <h2 className="mt-2 text-xl font-semibold text-white">
              Current Performance
            </h2>

            <div className="mt-7 space-y-6">

              <div className="flex items-center justify-between border-b border-zinc-800 pb-5">
                <span className="text-sm text-zinc-500">
                  Total recovery attempts
                </span>

                <span className="text-sm font-medium text-white">
                  342
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-zinc-800 pb-5">
                <span className="text-sm text-zinc-500">
                  Successful recoveries
                </span>

                <span className="text-sm font-medium text-green-400">
                  261
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-zinc-800 pb-5">
                <span className="text-sm text-zinc-500">
                  Recovery pending
                </span>

                <span className="text-sm font-medium text-yellow-400">
                  81
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-500">
                  AI engine status
                </span>

                <span className="text-sm font-medium text-green-400">
                  Operational
                </span>
              </div>

            </div>
          </div>

        </section>

      </div>
    </main>
  );
}