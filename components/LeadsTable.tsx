import Link from "next/link";
import { format } from "date-fns";
import { ESTADO_LABELS, ESTADO_STYLES } from "@/lib/leads";
import type { LeadWithVendedor } from "@/lib/database.types";

export function LeadsTable({ leads }: { leads: LeadWithVendedor[] }) {
  if (leads.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-neutral-300 p-10 text-center text-sm text-neutral-500">
        No hay leads todavía.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="min-w-full divide-y divide-neutral-200 text-sm">
        <thead className="bg-neutral-50">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-neutral-500">Nombre</th>
            <th className="px-4 py-3 text-left font-medium text-neutral-500">Empresa</th>
            <th className="px-4 py-3 text-left font-medium text-neutral-500">Contacto</th>
            <th className="px-4 py-3 text-left font-medium text-neutral-500">Estado</th>
            <th className="px-4 py-3 text-left font-medium text-neutral-500">Vendedor</th>
            <th className="px-4 py-3 text-left font-medium text-neutral-500">Creado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {leads.map((lead) => (
            <tr key={lead.id} className="hover:bg-neutral-50">
              <td className="px-4 py-3">
                <Link href={`/leads/${lead.id}`} className="font-medium text-neutral-900 hover:underline">
                  {lead.nombre}
                </Link>
              </td>
              <td className="px-4 py-3 text-neutral-600">{lead.empresa ?? "—"}</td>
              <td className="px-4 py-3 text-neutral-600">
                <div>{lead.email ?? "—"}</div>
                <div className="text-neutral-400">{lead.telefono ?? ""}</div>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${ESTADO_STYLES[lead.estado]}`}
                >
                  {ESTADO_LABELS[lead.estado]}
                </span>
              </td>
              <td className="px-4 py-3 text-neutral-600">{lead.vendedor?.nombre ?? "Sin asignar"}</td>
              <td className="px-4 py-3 text-neutral-500">{format(new Date(lead.created_at), "dd/MM/yyyy")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
