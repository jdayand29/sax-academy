"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./database.types";

/**
 * Cliente de Supabase para Client Components. ADR-003: Supabase (Postgres +
 * Auth) es la plataforma de persistencia del MVP. Tipado contra el esquema
 * real (database.types.ts, generado con `supabase gen types`).
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
