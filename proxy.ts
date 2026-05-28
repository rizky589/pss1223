import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        }
      }
    }
  );

  const { error } = await supabase.auth.getUser();
  if (error && isInvalidRefreshTokenError(error.message)) {
    request.cookies.getAll().forEach((cookie) => {
      if (isSupabaseAuthCookie(cookie.name)) {
        request.cookies.delete(cookie.name);
        response.cookies.set(cookie.name, "", { maxAge: 0, path: "/" });
      }
    });
  }

  return response;
}

function isInvalidRefreshTokenError(message: string) {
  return message.toLowerCase().includes("invalid refresh token");
}

function isSupabaseAuthCookie(name: string) {
  return /^sb-.+-auth-token(?:\.\d+)?$/.test(name) || /^sb-.+-code-verifier$/.test(name);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"]
};
