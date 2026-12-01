export function getInitials(nome: string): string {
  const parts = nome
    .trim()
    .split(/\s+/)
    .filter((p) => p.length > 2 || !["DE", "DA", "DO", "DAS", "DOS", "E"].includes(p));
  if (parts.length === 0) return "UF";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getScoreTheme(score: number): {
  bg: string;
  text: string;
  ring: string;
  bar: string;
  stroke: string;
  label: string;
} {
  if (score >= 900) {
    return {
      bg: "bg-emerald-500/15",
      text: "text-emerald-400",
      ring: "ring-emerald-500/30",
      bar: "bg-gradient-to-r from-emerald-500 to-teal-400",
      stroke: "#10b981",
      label: "Excelência",
    };
  }
  if (score >= 800) {
    return {
      bg: "bg-sky-500/15",
      text: "text-sky-400",
      ring: "ring-sky-500/30",
      bar: "bg-gradient-to-r from-sky-500 to-cyan-400",
      stroke: "#38bdf8",
      label: "Muito Alto",
    };
  }
  if (score >= 700) {
    return {
      bg: "bg-amber-500/15",
      text: "text-amber-400",
      ring: "ring-amber-500/30",
      bar: "bg-gradient-to-r from-amber-500 to-yellow-400",
      stroke: "#f59e0b",
      label: "Consolidado",
    };
  }
  return {
    bg: "bg-rose-500/15",
    text: "text-rose-400",
    ring: "ring-rose-500/30",
    bar: "bg-gradient-to-r from-rose-500 to-red-400",
    stroke: "#f43f5e",
    label: "Em Progressão",
  };
}

export function shortJornada(jornada: string): string {
  const j = jornada.toLowerCase();
  if (j.includes("exclusiva")) return "Dedicação Exclusiva";
  if (j.includes("40")) return "40h";
  if (j.includes("20")) return "20h";
  return jornada;
}

export function shortClasse(classe: string): string {
  if (classe.includes("Titular") || classe === "U") return "Titular";
  if (classe.includes("Associado") || classe === "Classe C") return "Associado";
  if (classe.includes("Adjunto") || classe === "Classe B") return "Adjunto";
  if (classe.includes("Assistente") || classe === "Classe A") return "Assistente";
  return classe;
}

export function formatTitleCase(text: string): string {
  if (!text) return "";
  const lowerWords = new Set(["de", "da", "do", "das", "dos", "e", "em", "na", "no", "para"]);
  const acronyms = new Set(["ufrn", "facisa", "felcs", "ceres", "ect", "imd", "eaj", "nei", "ebtt"]);
  return text
    .toLowerCase()
    .split(/\s+/)
    .map((word, idx) => {
      if (acronyms.has(word)) return word.toUpperCase();
      if (idx > 0 && lowerWords.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}
