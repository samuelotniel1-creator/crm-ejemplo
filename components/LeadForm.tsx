import { updateLeadDetails } from "@/app/leads/actions";
import { ESTADO_LABELS } from "@/lib/leads";
import type { Lead } from "@/lib/database.types";

export function LeadForm({ lead }: { lead: Lead }) {
  return (
    <form
      action={updateLeadDetails.bind(null, lead.id)}
      className="space-y-4 rounded-lg border border-neutral-200 bg-white p-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Nombre" name="nombre" defaultValue={lead.nombre} required />
        <Field label="Empresa" name="empresa" defaultValue={lead.empresa ?? ""} />
        <Field label="Teléfono" name="telefono" defaultValue={lead.telefono ?? ""} />
        <Field label="Correo" name="email" type="email" defaultValue={lead.email ?? ""} />
        <Field label="Fuente" name="fuente" defaultValue={lead.fuente ?? ""} />

        <div>
          <label htmlFor="estado" className="block text-sm font-medium text-neutral-700">
            Estado
          </label>
          <select
            id="estado"
            name="estado"
            defaultValue={lead.estado}
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
          >
            {Object.entries(ESTADO_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="notas" className="block text-sm font-medium text-neutral-700">
          Notas
        </label>
        <textarea
          id="notas"
          name="notas"
          rows={4}
          defaultValue={lead.notas ?? ""}
          className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
        />
      </div>

      <button
        type="submit"
        className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
      >
        Guardar cambios
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-neutral-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
      />
    </div>
  );
}
