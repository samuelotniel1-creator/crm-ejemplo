"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { LeadStatus } from "@/lib/database.types";

function friendlyError(message: string): string {
  if (message.includes("Un vendedor no puede") || message.includes("Un coordinador no puede")) {
    return message;
  }
  if (message.includes("row-level security") || message.includes("permission denied")) {
    return "No tienes permiso para realizar esta acción.";
  }
  return message;
}

export async function createLead(formData: FormData) {
  const supabase = await createClient();
  const vendedorId = formData.get("vendedor_id") as string;

  const { error } = await supabase.from("leads").insert({
    nombre: formData.get("nombre") as string,
    empresa: (formData.get("empresa") as string) || null,
    telefono: (formData.get("telefono") as string) || null,
    email: (formData.get("email") as string) || null,
    fuente: (formData.get("fuente") as string) || null,
    vendedor_id: vendedorId || null,
  });

  if (error) throw new Error(friendlyError(error.message));

  revalidatePath("/leads");
  redirect("/leads");
}

export async function updateLeadDetails(id: string, formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("leads")
    .update({
      nombre: formData.get("nombre") as string,
      empresa: (formData.get("empresa") as string) || null,
      telefono: (formData.get("telefono") as string) || null,
      email: (formData.get("email") as string) || null,
      fuente: (formData.get("fuente") as string) || null,
      estado: formData.get("estado") as LeadStatus,
      notas: (formData.get("notas") as string) || null,
    })
    .eq("id", id);

  if (error) throw new Error(friendlyError(error.message));

  revalidatePath(`/leads/${id}`);
  revalidatePath("/leads");
}

export async function assignVendedor(id: string, formData: FormData) {
  const supabase = await createClient();
  const vendedorId = formData.get("vendedor_id") as string;

  const { error } = await supabase
    .from("leads")
    .update({ vendedor_id: vendedorId || null })
    .eq("id", id);

  if (error) throw new Error(friendlyError(error.message));

  revalidatePath(`/leads/${id}`);
  revalidatePath("/leads");
}

export async function updateComision(id: string, formData: FormData) {
  const supabase = await createClient();
  const comision = Number(formData.get("comision"));

  const { error } = await supabase.from("leads").update({ comision }).eq("id", id);

  if (error) throw new Error(friendlyError(error.message));

  revalidatePath(`/leads/${id}`);
  revalidatePath("/leads");
}

export async function deleteLead(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("leads").delete().eq("id", id);

  if (error) throw new Error(friendlyError(error.message));

  revalidatePath("/leads");
  redirect("/leads");
}
