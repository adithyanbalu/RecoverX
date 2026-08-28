"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    name: "Dashboard",
    href: "/",
    icon: "⌂",
  },
  {
    name: "Payments",
    href: "/payments",
    icon: "◈",
  },
  {
    name: "Recovery",
    href: "/recovery",
    icon: "↻",
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: "▥",
  },
  {
    name: "Audit Logs",
    href: "/audit-logs",
    icon: "≡",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-zinc-800 bg-[#080809]">
      
      {/* Logo */}
      <div className="flex h-20 items-center border-b border-zinc-800 px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 font-bold text-white">
            R
          </div>

          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white">
              RecoverX
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-zinc-500">
              Revenue Recovery
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
          Platform
        </p>

        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive
                    ? "bg-red-500/10 text-red-400"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center text-base ${
                    isActive
                      ? "text-red-400"
                      : "text-zinc-500 group-hover:text-zinc-300"
                  }`}
                >
                  {item.icon}
                </span>

                <span>{item.name}</span>

                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-red-500" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom section */}
      <div className="border-t border-zinc-800 p-3">
        <Link
          href="/settings"
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
            pathname.startsWith("/settings")
              ? "bg-red-500/10 text-red-400"
              : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
          }`}
        >
          <span className="text-base">⚙</span>
          <span>Settings</span>
        </Link>

        <div className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
          <p className="text-xs font-medium text-white">
            AI Recovery Engine
          </p>

          <div className="mt-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-xs text-zinc-500">
              Operational
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}