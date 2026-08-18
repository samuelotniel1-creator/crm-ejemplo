export type UserRole = "vendedor" | "coordinador" | "admin";

export type LeadStatus =
  | "nuevo"
  | "contactado"
  | "calificado"
  | "propuesta"
  | "ganado"
  | "perdido";

export interface Profile {
  id: string;
  email: string;
  nombre: string;
  rol: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Lead {
  id: string;
  nombre: string;
  empresa: string | null;
  telefono: string | null;
  email: string | null;
  fuente: string | null;
  estado: LeadStatus;
  vendedor_id: string | null;
  notas: string | null;
  comision: number;
  created_at: string;
  updated_at: string;
}

export interface LeadWithVendedor extends Lead {
  vendedor: Pick<Profile, "id" | "nombre" | "email"> | null;
}
