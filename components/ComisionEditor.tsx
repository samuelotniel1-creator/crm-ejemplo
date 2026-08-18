import { updateComision } from "@/app/leads/actions";

export function ComisionEditor({ leadId, comision }: { leadId: string; comision: number }) {
  return (
    <form action={updateComision.bind(null, leadId)} className="flex items-center gap-2">
      <input
        type="number"
        name="comision"
        min={0}
        max={100}
        step="0.01"
        defaultValue={comision}
        className="w-24 rounded-md border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
      />
      <span className="text-sm text-neutral-500">%</span>
      <button
        type="submit"
        className="rounded-md border border-neutral-300 px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
      >
        Guardar
      </button>
    </form>
  );
}
