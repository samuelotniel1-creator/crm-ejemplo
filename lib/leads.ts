import { createClient } from "@/lib/supabase/server";
import type { LeadWithVendedor, Profile } from "@/lib/database.types";

export async function getLeads(): Promise<LeadWithVendedor[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*, vendedor:profiles(id, nombre, email)")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as LeadWithVendedor[];
}

export async function getLeadById(id: string): Promise<LeadWithVendedor | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*, vendedor:profiles(id, nombre, email)")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data as unknown as LeadWithVendedor | null;
}

export async function getVendedores(): Promise<Pick<Profile, "id" | "nombre" | "email">[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, nombre, email")
    .eq("rol", "vendedor")
    .order("nombre");

  if (error) throw new Error(error.message);
  return data ?? [];
}

export const ESTADO_LABELS: Record<string, string> = {
  nuevo: "Nuevo",
  contactado: "Contactado",
  calificado: "Calificado",
  propuesta: "Propuesta",
  ganado: "Ganado",
  perdido: "Perdido",
};

export const ESTADO_STYLES: Record<string, string> = {
  nuevo: "bg-neutral-100 text-neutral-700",
  contactado: "bg-blue-50 text-blue-700",
  calificado: "bg-amber-50 text-amber-700",
  propuesta: "bg-violet-50 text-violet-700",
  ganado: "bg-emerald-50 text-emerald-700",
  perdido: "bg-red-50 text-red-700",
};
