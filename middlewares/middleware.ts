import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/lib/session";

// Protect all dashboard pages (including subpaths) and login page
export const config = {
  matcher: ["/dashboard/:path*", "/login"], // Protect /dashboard/* routes
};

export default async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;

  // Check if route is protected (dashboard)
  const isProtectedRoute = path.startsWith("/dashboard");
  const isLoginPage = path === "/login";

  // Get the session cookie
  const cookie = req.cookies.get("session")?.value;

  // Decrypt the JWT to get session data
  const session = await decrypt(cookie);

  // 1️⃣ If user tries to access dashboard without a valid session → redirect to login
  if (isProtectedRoute && !session?.userId) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 2️⃣ If user is logged in and tries to access login page → redirect to dashboard
  if (isLoginPage && session?.userId) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // 3️⃣ Otherwise allow access
  return NextResponse.next();
}
