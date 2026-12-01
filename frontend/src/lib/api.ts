import type {
  DocenteDetail,
  DocentesResponse,
  FiltersResponse,
  StatsResponse,
  UnidadeItem,
} from "@/types/docente";

const API_BASE =
  typeof window === "undefined"
    ? process.env.API_INTERNAL_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://127.0.0.1:8000"
    : "";

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Erro na API (${res.status}): ${path}`);
  }
  return res.json() as Promise<T>;
}

export function fetchStats() {
  return apiFetch<StatsResponse>("/api/stats");
}

export function fetchFilters() {
  return apiFetch<FiltersResponse>("/api/docentes/filters");
}

export function fetchDocentes(params: {
  q?: string;
  lotacao?: string;
  formacao?: string;
  jornada?: string;
  classe?: string;
  vinculo?: string;
  sort_by?: string;
  order?: string;
  page?: number;
  limit?: number;
}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== "") {
      search.set(k, String(v));
    }
  });
  return apiFetch<DocentesResponse>(`/api/docentes?${search.toString()}`);
}

export function fetchDocente(siape: string) {
  return apiFetch<DocenteDetail>(`/api/docentes/${encodeURIComponent(siape)}`);
}

export function submitAvaliacao(
  siape: string,
  payload: {
    autor: string;
    didatica: number;
    pontualidade: number;
    acessibilidade: number;
    clareza: number;
    comentario: string;
  }
) {
  return apiFetch<{ ok: boolean; nota_comunidade: number; total_avaliacoes: number }>(
    `/api/docentes/${encodeURIComponent(siape)}/avaliacoes`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );
}

export function fetchUnidades(q = "", minDocentes = 1) {
  const search = new URLSearchParams();
  if (q) search.set("q", q);
  search.set("min_docentes", String(minDocentes));
  return apiFetch<{ items: UnidadeItem[]; total: number }>(
    `/api/unidades?${search.toString()}`
  );
}
