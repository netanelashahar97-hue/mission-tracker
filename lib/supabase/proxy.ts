import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Runs on every request (see proxy.ts matcher). Two jobs only:
 *  1. Keep the Supabase session cookie fresh (refresh token rotation).
 *  2. Bootstrap an anonymous session on a visitor's very first request,
 *     so by the time a Server Component renders, `auth.getUser()` already
 *     resolves — no client-side flash of "logged out".
 *
 * Deliberately does NOT decide where to redirect (onboarding vs today) —
 * Next.js's own guidance is to keep Proxy minimal and push routing
 * decisions into Server Components/layouts instead.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  // With Fluid compute, never put this client in a module-level variable —
  // always create a new one per request.
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
          Object.entries(headers).forEach(([key, value]) =>
            supabaseResponse.headers.set(key, value)
          );
        },
      },
    }
  );

  // Do not run code between createServerClient and this call — a mistake
  // here can make session bugs very hard to track down.
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims) {
    // No valid session yet — this is a brand-new visitor. Create an
    // anonymous user so every page render downstream has a user to work
    // with. Fails loudly-but-safely if Anonymous Sign-ins isn't enabled
    // yet on the Supabase project (Dashboard → Authentication → Sign In /
    // Providers) — the request still proceeds, just unauthenticated.
    const { error } = await supabase.auth.signInAnonymously();
    if (error) {
      console.error("[proxy] signInAnonymously failed:", error.message);
    }
  }

  // Prevent CDN/ISR from ever caching a response that carries a
  // Set-Cookie for one user's session and serving it to another.
  supabaseResponse.headers.set("Cache-Control", "private, no-store");

  // IMPORTANT: must return supabaseResponse as-is (or a response built
  // from it) — see @supabase/ssr docs on why.
  return supabaseResponse;
}
