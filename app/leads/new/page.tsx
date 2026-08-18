import { redirect } from "next/navigation";
import { requireProfile } from "@/lib/auth";
import { getVendedores } from "@/lib/leads";
import { createLead } from "@/app/leads/actions";

export default async function NewLeadPage() {
  const profile = await requireProfile();
  if (profile.rol === "vendedor") redirect("/leads");

  const vendedores = await getVendedores();

  return (
    <div className="max-w-xl">
      <h1 className="text-xl font-semibold text-neutral-900">Nuevo lead</h1>

      <form action={createLead} className="mt-6 space-y-4 rounded-lg border border-neutral-200 bg-white p-6">
        <Field label="Nombre" name="nombre" required />
        <Field label="Empresa" name="empresa" />
        <Field label="Teléfono" name="telefono" />
        <Field label="Correo" name="email" type="email" />
        <Field label="Fuente" name="fuente" placeholder="referido, sitio web, llamada fría..." />

        <div>
          <label htmlFor="vendedor_id" className="block text-sm font-medium text-neutral-700">
            Asignar a vendedor
          </label>
          <select
            id="vendedor_id"
            name="vendedor_id"
            className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
          >
            <option value="">Sin asignar</option>
            {vendedores.map((v) => (
              <option key={v.id} value={v.id}>
                {v.nombre}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
        >
          Crear lead
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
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
        required={required}
        placeholder={placeholder}
        className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
      />
    </div>
  );
}
