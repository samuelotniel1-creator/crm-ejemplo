import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/database.types";

export async function requireProfile(): Promise<Profile> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, nombre, rol, created_at, updated_at")
    .eq("id", user.id)
    .single();

  if (!profile) redirect("/login");

  return profile;
}

export const ROLE_LABELS: Record<Profile["rol"], string> = {
  vendedor: "Vendedor",
  coordinador: "Coordinador",
  admin: "Admin",
};
