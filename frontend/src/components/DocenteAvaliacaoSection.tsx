"use client";

import { useState } from "react";
import { Star, Send, MessageSquare } from "lucide-react";
import type { Avaliacao } from "@/types/docente";
import { submitAvaliacao } from "@/lib/api";

interface Props {
  siape: string;
  initialAvaliacoes: Avaliacao[];
  initialNotaComunidade: number;
  initialTotalAvaliacoes: number;
  initialMedias: {
    didatica: number;
    pontualidade: number;
    acessibilidade: number;
    clareza: number;
  } | null;
}

function StarPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-semibold text-slate-300">{label}</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className="p-0.5 transition-transform hover:scale-110"
            aria-label={`${label}: ${n} estrelas`}
          >
            <Star
              className={`h-5 w-5 ${
                n <= value
                  ? "fill-amber-400 text-amber-400"
                  : "text-slate-700"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function DocenteAvaliacaoSection({
  siape,
  initialAvaliacoes,
  initialNotaComunidade,
  initialTotalAvaliacoes,
  initialMedias,
}: Props) {
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>(initialAvaliacoes);
  const [notaComunidade, setNotaComunidade] = useState(initialNotaComunidade);
  const [totalAvaliacoes, setTotalAvaliacoes] = useState(initialTotalAvaliacoes);
  const [medias, setMedias] = useState(initialMedias);

  const [autor, setAutor] = useState("");
  const [didatica, setDidatica] = useState(5);
  const [pontualidade, setPontualidade] = useState(5);
  const [acessibilidade, setAcessibilidade] = useState(5);
  const [clareza, setClareza] = useState(5);
  const [comentario, setComentario] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await submitAvaliacao(siape, {
        autor: autor.trim() || "Estudante UFRN",
        didatica,
        pontualidade,
        acessibilidade,
        clareza,
        comentario: comentario.trim(),
      });
      const newItem: Avaliacao = {
        id: Date.now(),
        autor: autor.trim() || "Estudante UFRN",
        didatica,
        pontualidade,
        acessibilidade,
        clareza,
        comentario: comentario.trim(),
        created_at: new Date().toISOString(),
      };
      const updated = [newItem, ...avaliacoes];
      setAvaliacoes(updated);
      setNotaComunidade(res.nota_comunidade);
      setTotalAvaliacoes(res.total_avaliacoes);

      const count = updated.length;
      setMedias({
        didatica: +(updated.reduce((a, b) => a + b.didatica, 0) / count).toFixed(2),
        pontualidade: +(updated.reduce((a, b) => a + b.pontualidade, 0) / count).toFixed(2),
        acessibilidade: +(updated.reduce((a, b) => a + b.acessibilidade, 0) / count).toFixed(2),
        clareza: +(updated.reduce((a, b) => a + b.clareza, 0) / count).toFixed(2),
      });

      setAutor("");
      setComentario("");
      setFeedback("Avaliação registrada com sucesso!");
    } catch {
      setFeedback("Erro ao enviar avaliação. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0d121d] p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-sky-400" />
                Avaliação da Comunidade Discente
              </h2>
              <p className="text-xs text-slate-400">
                Experiência relatada por estudantes nas disciplinas ministradas
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              <span className="text-xl font-extrabold tabular-nums text-amber-300">
                {totalAvaliacoes > 0 ? notaComunidade.toFixed(1) : "—"}
              </span>
              <span className="text-xs text-amber-200/80">
                ({totalAvaliacoes} {totalAvaliacoes === 1 ? "voto" : "votos"})
              </span>
            </div>
          </div>

          {medias ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Didática", val: medias.didatica },
                { label: "Pontualidade", val: medias.pontualidade },
                { label: "Acessibilidade", val: medias.acessibilidade },
                { label: "Clareza", val: medias.clareza },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 text-center"
                >
                  <span className="block text-xs font-medium text-slate-400">
                    {m.label}
                  </span>
                  <span className="mt-1 block text-lg font-extrabold tabular-nums text-white">
                    {m.val.toFixed(1)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-400">
              Ainda não há avaliações discentes para este professor. Seja o
              primeiro a avaliar no painel ao lado.
            </p>
          )}
        </div>

        {avaliacoes.length > 0 && (
          <div className="space-y-3">
            {avaliacoes.map((av) => {
              const avg = (
                (av.didatica + av.pontualidade + av.acessibilidade + av.clareza) /
                4
              ).toFixed(1);
              return (
                <div
                  key={av.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#0d121d] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">
                      {av.autor}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-400/15 px-2 py-0.5 text-xs font-bold text-amber-300">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {avg}
                    </span>
                  </div>
                  {av.comentario && (
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {av.comentario}
                    </p>
                  )}
                  <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] text-slate-500">
                    <span>Didática: {av.didatica}/5</span>
                    <span>•</span>
                    <span>Pontualidade: {av.pontualidade}/5</span>
                    <span>•</span>
                    <span>Acessibilidade: {av.acessibilidade}/5</span>
                    <span>•</span>
                    <span>Clareza: {av.clareza}/5</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="lg:col-span-5">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/[0.08] bg-[#0d121d] p-6 shadow-xl space-y-4"
        >
          <h3 className="text-base font-bold text-white">
            Avaliar este Docente
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-400">
              Seu nome ou curso (opcional)
            </label>
            <input
              type="text"
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              placeholder="Ex.: Estudante de Engenharia"
              maxLength={60}
              className="w-full rounded-xl border border-white/[0.12] bg-[#131a29] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div className="space-y-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
            <StarPicker label="Didática" value={didatica} onChange={setDidatica} />
            <StarPicker
              label="Pontualidade"
              value={pontualidade}
              onChange={setPontualidade}
            />
            <StarPicker
              label="Acessibilidade"
              value={acessibilidade}
              onChange={setAcessibilidade}
            />
            <StarPicker
              label="Clareza na Avaliação"
              value={clareza}
              onChange={setClareza}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-400">
              Comentário (opcional)
            </label>
            <textarea
              rows={3}
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Compartilhe como são as aulas e avaliações..."
              maxLength={600}
              className="w-full rounded-xl border border-white/[0.12] bg-[#131a29] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          {feedback && (
            <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300">
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            {submitting ? "Publicando..." : "Publicar Avaliação"}
          </button>
        </form>
      </div>
    </div>
  );
}
