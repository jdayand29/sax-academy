import createMiddleware from "next-intl/middleware";
import { createServerClient } from "@supabase/ssr";
import type { NextRequest } from "next/server";
import { routing } from "./src/i18n/routing";

const intlMiddleware = createMiddleware(routing);

/**
 * AUTH-004: además de resolver el locale (next-intl), esta capa refresca la
 * sesión de Supabase (anónima o real, ADR-004) en cada request, para que los
 * Server Components siempre encuentren una sesión vigente sin duplicar
 * lógica de auth por página. El locale se resuelve primero para no alterar
 * el comportamiento de ruteo ya existente; la sesión de Supabase se adjunta
 * sobre la misma respuesta.
 */
export default async function middleware(request: NextRequest) {
  const response = intlMiddleware(request);

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|opengraph-image|.*\\..*).*)"],
};
