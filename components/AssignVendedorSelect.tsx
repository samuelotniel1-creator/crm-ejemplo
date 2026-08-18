import { assignVendedor } from "@/app/leads/actions";
import type { Profile } from "@/lib/database.types";

export function AssignVendedorSelect({
  leadId,
  currentVendedorId,
  vendedores,
}: {
  leadId: string;
  currentVendedorId: string | null;
  vendedores: Pick<Profile, "id" | "nombre" | "email">[];
}) {
  return (
    <form action={assignVendedor.bind(null, leadId)} className="flex items-center gap-2">
      <select
        name="vendedor_id"
        defaultValue={currentVendedorId ?? ""}
        className="rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
      >
        <option value="">Sin asignar</option>
        {vendedores.map((v) => (
          <option key={v.id} value={v.id}>
            {v.nombre}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="rounded-md border border-neutral-300 px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
      >
        Asignar
      </button>
    </form>
  );
}
