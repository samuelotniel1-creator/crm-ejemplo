import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

if (!url || !secretKey) {
  throw new Error(
    "Faltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SECRET_KEY en .env.local",
  );
}

const supabase = createClient(url, secretKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const USERS = [
  { email: "vendedor@example.com", password: "Vendedor123!", nombre: "Ana Ramírez", rol: "vendedor" },
  { email: "coordinador@example.com", password: "Coordinador123!", nombre: "Luis Fernández", rol: "coordinador" },
  { email: "admin@example.com", password: "Admin123!", nombre: "María Torres", rol: "admin" },
] as const;

async function upsertUser(u: (typeof USERS)[number]) {
  const { data: existing } = await supabase.auth.admin.listUsers();
  const found = existing.users.find((x) => x.email === u.email);
  if (found) return found.id;

  const { data, error } = await supabase.auth.admin.createUser({
    email: u.email,
    password: u.password,
    email_confirm: true,
    user_metadata: { nombre: u.nombre, rol: u.rol },
  });
  if (error) throw error;
  return data.user.id;
}

async function main() {
  const ids: Record<string, string> = {};
  for (const u of USERS) {
    ids[u.rol] = await upsertUser(u);
    console.log(`Usuario listo: ${u.email} (${u.rol})`);
  }

  const { count } = await supabase.from("leads").select("*", { count: "exact", head: true });
  if (count && count > 0) {
    console.log(`Ya existen ${count} leads, se omite el seed de leads.`);
    return;
  }

  const leads = [
    { nombre: "Carlos Méndez", empresa: "Ferretería El Sol", telefono: "+52 55 1234 5678", email: "carlos@elsol.mx", fuente: "referido", estado: "nuevo", vendedor_id: ids.vendedor, comision: 0 },
    { nombre: "Sofía Vargas", empresa: "Panadería La Espiga", telefono: "+52 55 2345 6789", email: "sofia@laespiga.mx", fuente: "sitio web", estado: "contactado", vendedor_id: ids.vendedor, comision: 5 },
    { nombre: "Jorge Peña", empresa: "Distribuidora Andina", telefono: "+52 55 3456 7890", email: "jorge@andina.mx", fuente: "llamada fría", estado: "calificado", vendedor_id: ids.vendedor, comision: 8 },
    { nombre: "Lucía Herrera", empresa: "Textiles del Norte", telefono: "+52 55 4567 8901", email: "lucia@textilesnorte.mx", fuente: "feria comercial", estado: "propuesta", vendedor_id: ids.vendedor, comision: 10 },
    { nombre: "Diego Salazar", empresa: "Café Origen", telefono: "+52 55 5678 9012", email: "diego@cafeorigen.mx", fuente: "referido", estado: "ganado", vendedor_id: ids.vendedor, comision: 12 },
    { nombre: "Valentina Ríos", empresa: "Muebles Cedro", telefono: "+52 55 6789 0123", email: "valentina@cedro.mx", fuente: "sitio web", estado: "perdido", vendedor_id: ids.vendedor, comision: 0 },
    { nombre: "Mateo Rojas", empresa: "Autopartes Rojas", telefono: "+52 55 7890 1234", email: "mateo@autopartesrojas.mx", fuente: "redes sociales", estado: "nuevo", vendedor_id: null, comision: 0 },
    { nombre: "Camila Ortiz", empresa: "Boutique Luna", telefono: "+52 55 8901 2345", email: "camila@boutiqueluna.mx", fuente: "referido", estado: "nuevo", vendedor_id: null, comision: 0 },
    { nombre: "Andrés Castro", empresa: "Constructora del Valle", telefono: "+52 55 9012 3456", email: "andres@delvalle.mx", fuente: "llamada fría", estado: "contactado", vendedor_id: null, comision: 0 },
    { nombre: "Isabela Guzmán", empresa: "Papelería Central", telefono: "+52 55 0123 4567", email: "isabela@papeleriacentral.mx", fuente: "sitio web", estado: "calificado", vendedor_id: null, comision: 0 },
  ];

  const { error } = await supabase.from("leads").insert(leads);
  if (error) throw error;

  console.log(`Seed completo: ${leads.length} leads creados.`);
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
