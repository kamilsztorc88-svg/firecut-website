import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, hashToken } from "@/lib/security/admin-auth";
import { verifyMagicLinkToken } from "@/lib/security/magic-link";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const verified = verifyMagicLinkToken(url.searchParams.get("t") ?? "");
  const secret = process.env.ADMIN_ACCESS_TOKEN;

  if (!verified || !secret) {
    return NextResponse.redirect(new URL("/admin/login?error=link", url.origin));
  }

  const response = NextResponse.redirect(new URL("/admin", url.origin));
  response.cookies.set(ADMIN_SESSION_COOKIE, hashToken(secret), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}
