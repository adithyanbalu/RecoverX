export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-8 py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-red-400">
            System Configuration
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-white">
            Settings
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Configure RecoverX recovery and platform preferences.
          </p>
        </header>

        <section className="rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
          <p className="text-xs uppercase tracking-widest text-red-400">
            Recovery Engine
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            Recovery Configuration
          </h2>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#080809] p-5">
              <div>
                <p className="text-sm font-medium text-white">
                  Automatic Recovery
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  Allow eligible recovery actions to be executed automatically.
                </p>
              </div>

              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                Enabled
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#080809] p-5">
              <div>
                <p className="text-sm font-medium text-white">
                  Recovery Notifications
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  Receive notifications for recovery activity.
                </p>
              </div>

              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                Enabled
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#080809] p-5">
              <div>
                <p className="text-sm font-medium text-white">
                  High-Risk Protection
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  Block unsafe recovery decisions through guardrails.
                </p>
              </div>

              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                Enabled
              </span>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
          <p className="text-xs uppercase tracking-widest text-purple-400">
            AI Configuration
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            AI Recovery Engine
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-lg border border-zinc-800 bg-[#080809] p-5">
              <p className="text-xs text-zinc-500">
                Provider
              </p>

              <p className="mt-2 text-sm font-semibold text-white">
                Google Gemini
              </p>

              <p className="mt-1 text-xs text-green-400">
                Connected
              </p>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-[#080809] p-5">
              <p className="text-xs text-zinc-500">
                Minimum Confidence
              </p>

              <p className="mt-2 text-xl font-semibold text-white">
                70%
              </p>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-[#080809] p-5">
              <p className="text-xs text-zinc-500">
                Maximum Retries
              </p>

              <p className="mt-2 text-xl font-semibold text-white">
                3
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d0f] p-6">
          <p className="text-xs uppercase tracking-widest text-yellow-400">
            Safety Controls
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            Guardrails
          </h2>

          <div className="mt-6 space-y-3">
            {[
              "Payment must be in FAILED state",
              "Maximum retry attempts enforced",
              "Unsafe actions blocked",
              "Audit logging enabled",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#080809] p-4"
              >
                <span className="text-sm text-zinc-300">
                  {item}
                </span>

                <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                  Enabled
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}