# CRM Leads

CRM interno para dar seguimiento a leads, con tres roles:

- **vendedor**: ve y actualiza únicamente los leads que tiene asignados.
- **coordinador**: ve y actualiza todos los leads, y puede asignarlos a un vendedor.
- **admin**: además de lo anterior, puede definir/editar la comisión de cada lead.

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Supabase (Postgres, Auth, Row Level Security).

## Configuración

1. Copia `.env.example` a `.env.local` y completa con los datos de tu proyecto de Supabase (Project Settings → API):

   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
   SUPABASE_SECRET_KEY=
   ```

   La `SUPABASE_SECRET_KEY` solo se usa en `scripts/seed.ts` (nunca se expone al navegador).

2. Corre las migraciones SQL en el SQL Editor de Supabase, en orden:
   - `supabase/migrations/0001_init.sql`
   - `supabase/migrations/0002_rls_policies.sql`

3. Instala dependencias y siembra datos de ejemplo (3 usuarios, uno por rol, y 10 leads):

   ```bash
   npm install
   npm run seed
   ```

   Usuarios de ejemplo creados por el seed:
   - `vendedor@example.com` / `Vendedor123!`
   - `coordinador@example.com` / `Coordinador123!`
   - `admin@example.com` / `Admin123!`

   Cambia estas contraseñas antes de usar el proyecto en producción.

4. Levanta el servidor de desarrollo:

   ```bash
   npm run dev
   ```

## Seguridad

La autorización real vive en Postgres (Row Level Security + triggers en `supabase/migrations/0002_rls_policies.sql`), no solo en la interfaz. Aunque alguien manipule una petición desde el cliente, la base de datos rechaza cambios fuera de lo permitido para su rol.

## Despliegue en Vercel

1. Conecta el repositorio de GitHub en Vercel.
2. En Project Settings → Environment Variables, agrega las mismas tres variables de `.env.local`.
3. Deploy. El seed (`npm run seed`) se corre una sola vez, localmente o desde tu máquina apuntando al proyecto de Supabase de producción — no forma parte del build de Vercel.
