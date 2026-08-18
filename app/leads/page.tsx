import Link from "next/link";
import { Plus } from "@phosphor-icons/react/dist/ssr";
import { requireProfile } from "@/lib/auth";
import { getLeads } from "@/lib/leads";
import { LeadsTable } from "@/components/LeadsTable";
import { KpiCard } from "@/components/KpiCard";

export default async function LeadsPage() {
  const profile = await requireProfile();
  const leads = await getLeads();
  const canCreate = profile.rol === "coordinador" || profile.rol === "admin";

  const ganados = leads.filter((l) => l.estado === "ganado").length;
  const sinAsignar = leads.filter((l) => !l.vendedor_id).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-neutral-900">Leads</h1>
          <p className="text-sm text-neutral-500">
            {profile.rol === "vendedor" ? "Tus leads asignados." : "Todos los leads de la empresa."}
          </p>
        </div>
        {canCreate && (
          <Link
            href="/leads/new"
            className="inline-flex items-center gap-2 rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-700"
          >
            <Plus size={16} weight="bold" />
            Nuevo lead
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard label="Total" value={leads.length} />
        <KpiCard label="Ganados" value={ganados} />
        {canCreate && <KpiCard label="Sin asignar" value={sinAsignar} />}
      </div>

      <LeadsTable leads={leads} />
    </div>
  );
}
