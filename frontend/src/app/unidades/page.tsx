import { fetchUnidades } from "@/lib/api";
import { UnidadesClient } from "@/components/UnidadesClient";

export const dynamic = "force-dynamic";

export default async function UnidadesPage() {
  const res = await fetchUnidades("", 1);
  return <UnidadesClient initialItems={res.items} />;
}
