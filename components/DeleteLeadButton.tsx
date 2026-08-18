import { deleteLead } from "@/app/leads/actions";

export function DeleteLeadButton({ leadId }: { leadId: string }) {
  return (
    <form action={deleteLead.bind(null, leadId)}>
      <button
        type="submit"
        className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
      >
        Eliminar
      </button>
    </form>
  );
}
