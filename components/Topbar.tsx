import { SignOutButton } from "@/components/SignOutButton";
import { RoleBadge } from "@/components/RoleBadge";
import type { Profile } from "@/lib/database.types";

export function Topbar({ profile }: { profile: Profile }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-6">
      <div />
      <div className="flex items-center gap-3">
        <RoleBadge rol={profile.rol} />
        <span className="text-sm text-neutral-700">{profile.nombre}</span>
        <SignOutButton />
      </div>
    </header>
  );
}
