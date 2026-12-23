import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isConfigured, supabaseKey, supabaseUrl } from "@/lib/supabase/env";

/** Refreshes the session and turns signed-out visitors away from /admin. */
export async function proxy(request: NextRequest) {
  const login = new URL("/auth/login", request.url);
  if (!isConfigured) return NextResponse.redirect(login);
  let response = NextResponse.next({ request });
  const db = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data } = await db.auth.getUser();
  return data.user ? response : NextResponse.redirect(login);
}

export const config = { matcher: ["/admin/:path*"] };
