import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "./database.types";

/**
 * Cliente de Supabase para Server Components y Server Actions (ADR-002:
 * Server Actions son el único patrón de mutación en v1). `cookies()` es
 * async en esta versión de Next.js — ver node_modules/next/dist/docs.
 * Tipado contra el esquema real (database.types.ts).
 *
 * El `setAll` puede fallar si se llama desde un Server Component puro (que
 * no puede escribir cookies); se ignora ese error porque el middleware
 * (AUTH-004) es responsable de refrescar la sesión en ese caso.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Ignorado a propósito: ver comentario del archivo.
          }
        },
      },
    }
  );
}

/**
 * AUTH-002: garantiza que exista una sesión de usuario (anónima o real,
 * ADR-004) antes de la primera lección, sin pedir ningún dato. Si ya hay
 * una sesión (de cualquier tipo) no hace nada; si no hay ninguna, crea una
 * anónima.
 *
 * Todavía no se invoca desde ninguna pantalla: el punto de entrada real es
 * el flujo de Onboarding (FE-011), que aún no tiene wireframe aprobado. Se
 * deja lista para conectarse en cuanto esa pantalla exista, en vez de
 * decidir unilateralmente aquí en qué momento exacto de la navegación debe
 * dispararse.
 */
export async function ensureSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) return user;

  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) throw error;
  return data.user;
}
