"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: "⌂",
  },
  {
    name: "Payments",
    href: "/payments",
    icon: "▣",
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
    name: "AI Insights",
    href: "/ai-insights",
    icon: "✦",
  },
  {
    name: "Audit Logs",
    href: "/audit-logs",
    icon: "☷",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-zinc-800 bg-zinc-950 p-4">
      
      {/* Logo */}
      <div className="mb-8 px-3 py-4">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Recover<span className="text-red-500">X</span>
        </h1>

        <p className="mt-1 text-xs text-zinc-500">
          AI Revenue Recovery
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-red-500/10 text-red-400"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              <span className="w-5 text-center text-lg">
                {item.icon}
              </span>

              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-zinc-800 pt-4">
        <div className="rounded-lg bg-zinc-900 p-3">
          <p className="text-xs font-medium text-zinc-400">
            AI Recovery Engine
          </p>

          <div className="mt-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />

            <span className="text-xs text-green-400">
              Operational
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}