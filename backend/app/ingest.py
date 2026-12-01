from __future__ import annotations

import collections
import csv
from pathlib import Path

from .database import CSV_PATH, get_connection, init_db
from .scoring import compute_score

SCORING_VERSION = 2


def ingest_csv(csv_path: Path = CSV_PATH, force: bool = False) -> int:
    init_db()
    conn = get_connection()
    try:
        conn.execute(
            "CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)"
        )
        ver_row = conn.execute(
            "SELECT value FROM meta WHERE key = 'scoring_version'"
        ).fetchone()
        current_ver = int(ver_row[0]) if ver_row else 0

        existing = conn.execute("SELECT COUNT(*) FROM docentes").fetchone()[0]
        if existing > 0 and not force and current_ver == SCORING_VERSION:
            return existing

        if not csv_path.exists():
            raise FileNotFoundError(f"Arquivo CSV não encontrado: {csv_path}")

        raw_rows: list[dict[str, str]] = []
        seen_siape: set[str] = set()
        unit_counts: collections.Counter[str] = collections.Counter()

        with csv_path.open("r", encoding="utf-8") as f:
            reader = csv.DictReader(f, delimiter=";")
            for row in reader:
                siape = (row.get("siape") or "").strip()
                if not siape or siape in seen_siape:
                    continue
                seen_siape.add(siape)
                lotacao = (row.get("lotacao") or "").strip()
                unit_counts[lotacao] += 1
                raw_rows.append(row)

        # Preservar avaliações existentes ao recalcular scores
        existing_ratings: dict[str, tuple[float, int]] = {}
        for r in conn.execute(
            "SELECT siape, nota_comunidade, total_avaliacoes FROM docentes WHERE total_avaliacoes > 0"
        ).fetchall():
            existing_ratings[r["siape"]] = (r["nota_comunidade"], r["total_avaliacoes"])

        records: list[tuple] = []
        for row in raw_rows:
            siape = (row.get("siape") or "").strip()
            lotacao = (row.get("lotacao") or "").strip()
            score = compute_score(row, unit_size=unit_counts[lotacao])
            nota_com, total_av = existing_ratings.get(siape, (0.0, 0))
            records.append(
                (
                    siape,
                    (row.get("nome") or "").strip(),
                    (row.get("sexo") or "").strip(),
                    (row.get("formacao") or "").strip(),
                    (row.get("tipo_jornada_trabalho") or "").strip(),
                    (row.get("vinculo") or "").strip(),
                    (row.get("categoria") or "").strip(),
                    (row.get("classe_funcional") or "").strip(),
                    (row.get("id_unidade_lotacao") or "").strip(),
                    lotacao,
                    score["admissao_iso"],
                    score["anos_ufrn"],
                    score["nota_objetiva"],
                    score["pts_titulacao"],
                    score["pts_classe"],
                    score["pts_regime"],
                    score["pts_vinculo"],
                    score["pts_experiencia"],
                    nota_com,
                    total_av,
                )
            )

        records.sort(key=lambda r: (-r[12], -r[11], r[1]))

        conn.execute("DELETE FROM docentes")

        ranked_records = [(*rec, idx + 1) for idx, rec in enumerate(records)]

        conn.executemany(
            """
            INSERT OR REPLACE INTO docentes (
                siape, nome, sexo, formacao, tipo_jornada_trabalho,
                vinculo, categoria, classe_funcional, id_unidade_lotacao,
                lotacao, admissao, anos_ufrn, nota_objetiva,
                pts_titulacao, pts_classe, pts_regime, pts_vinculo, pts_experiencia,
                nota_comunidade, total_avaliacoes, rank_geral
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            ranked_records,
        )
        conn.execute(
            "INSERT OR REPLACE INTO meta (key, value) VALUES ('scoring_version', ?)",
            (str(SCORING_VERSION),),
        )
        conn.commit()
        return len(ranked_records)
    finally:
        conn.close()


if __name__ == "__main__":
    count = ingest_csv(force=True)
    print(f"Ingestão concluída: {count} docentes carregados (v{SCORING_VERSION}).")
