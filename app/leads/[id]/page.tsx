import { notFound } from "next/navigation";
import { requireProfile } from "@/lib/auth";
import { getLeadById, getVendedores } from "@/lib/leads";
import { LeadForm } from "@/components/LeadForm";
import { AssignVendedorSelect } from "@/components/AssignVendedorSelect";
import { ComisionEditor } from "@/components/ComisionEditor";
import { DeleteLeadButton } from "@/components/DeleteLeadButton";

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = await requireProfile();
  const lead = await getLeadById(id);

  if (!lead) notFound();

  const canManage = profile.rol === "coordinador" || profile.rol === "admin";
  const canEditComision = profile.rol === "admin";
  const vendedores = canManage ? await getVendedores() : [];

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-neutral-900">{lead.nombre}</h1>
        {canManage && <DeleteLeadButton leadId={lead.id} />}
      </div>

      <LeadForm lead={lead} />

      {canManage && (
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="text-sm font-medium text-neutral-700">Vendedor asignado</h2>
          <div className="mt-2">
            <AssignVendedorSelect leadId={lead.id} currentVendedorId={lead.vendedor_id} vendedores={vendedores} />
          </div>
        </div>
      )}

      {canEditComision && (
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="text-sm font-medium text-neutral-700">Comisión</h2>
          <div className="mt-2">
            <ComisionEditor leadId={lead.id} comision={lead.comision} />
          </div>
        </div>
      )}
    </div>
  );
}
