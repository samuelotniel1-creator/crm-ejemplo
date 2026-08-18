import { ROLE_LABELS } from "@/lib/auth";
import type { UserRole } from "@/lib/database.types";

const ROLE_STYLES: Record<UserRole, string> = {
  vendedor: "bg-blue-50 text-blue-700 ring-blue-600/20",
  coordinador: "bg-amber-50 text-amber-700 ring-amber-600/20",
  admin: "bg-purple-50 text-purple-700 ring-purple-600/20",
};

export function RoleBadge({ rol }: { rol: UserRole }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${ROLE_STYLES[rol]}`}
    >
      {ROLE_LABELS[rol]}
    </span>
  );
}
