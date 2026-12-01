"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Building2,
  GitCompareArrows,
  BookOpen,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Ranking Geral", icon: Award },
  { href: "/unidades", label: "Unidades (131)", icon: Building2 },
  { href: "/comparar", label: "Comparador", icon: GitCompareArrows },
  { href: "/metodologia", label: "Metodologia", icon: BookOpen },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#07090e]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-9 items-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 p-[1px] shadow-lg shadow-sky-500/10">
              <div className="flex h-full items-center rounded-[11px] bg-[#0b0f19] px-2.5 text-xs font-black tracking-tight text-white">
                <span>U</span>
                <span className="text-sky-400">F</span>
                <span>RN</span>
              </div>
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-white group-hover:text-sky-400 transition-colors">
                Ranking dos Docentes
              </span>
              <span className="block text-[11px] font-medium text-slate-400">
                Transparência &amp; Métricas Acadêmicas
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1.5">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-white/[0.10] text-white ring-1 ring-white/[0.15] shadow-sm"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 ${
                      active ? "text-sky-400" : "text-slate-500"
                    }`}
                  />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            2.865 Docentes · Dados Abertos
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden rounded-xl p-2 text-slate-300 hover:bg-white/[0.08]"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/[0.08] bg-[#0b0f19] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-white/[0.10] text-white"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 text-sky-400" />
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
