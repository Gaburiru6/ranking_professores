import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/[0.08] bg-[#05070b]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-300">
            Ranking dos Docentes UFRN
          </span>
          <span>·</span>
          <span>
            2.865 professores avaliados via Dados Abertos da UFRN
          </span>
        </div>
        <div className="flex items-center gap-5 font-medium text-slate-400">
          <Link href="/" className="hover:text-white transition-colors">
            Ranking Geral
          </Link>
          <Link href="/unidades" className="hover:text-white transition-colors">
            Unidades
          </Link>
          <Link href="/comparar" className="hover:text-white transition-colors">
            Comparador
          </Link>
          <Link href="/metodologia" className="hover:text-white transition-colors">
            Metodologia
          </Link>
        </div>
      </div>
    </footer>
  );
}
