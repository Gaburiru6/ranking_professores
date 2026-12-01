import { RankingDashboard } from "@/components/RankingDashboard";
import { fetchDocentes, fetchFilters, fetchStats } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [stats, filters, ranking] = await Promise.all([
    fetchStats(),
    fetchFilters(),
    fetchDocentes({
      page: 1,
      limit: 50,
      sort_by: "nota_objetiva",
      order: "desc",
    }),
  ]);

  return (
    <RankingDashboard
      initialStats={stats}
      initialFilters={filters}
      initialRanking={ranking}
      topThree={ranking.items.slice(0, 3)}
    />
  );
}
