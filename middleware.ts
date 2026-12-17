import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Jin routes ko protect karna hai (unke liye login/vault cookie zaroori hogi)
const PROTECTED_PATHS = ["/admin", "/dashboard", "/vault"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Cookie check (e.g. jab user /lock page se unlock ya login kare)
  const isUnlocked = request.cookies.get("vault_unlocked")?.value === "true";

  // Check karein ke user kisi protected route par ja raha hai ya nahi
  const isProtected = PROTECTED_PATHS.some((path) =>
    pathname.startsWith(path)
  );

  // Agar protected route hai aur unlock/login cookie nahi hai, to /lock par redirect karein
  if (isProtected && !isUnlocked) {
    const lockUrl = new URL("/lock", request.url);
    lockUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(lockUrl);
  }

  return NextResponse.next();
}

// Middleware sirf in routes par chale (images, css, api static files ko ignore kare)
export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/vault/:path*"],
};
