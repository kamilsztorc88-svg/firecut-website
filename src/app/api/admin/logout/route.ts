import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE } from "@/lib/security/admin-auth";
import { isSameOriginRequest } from "@/lib/security/origin-check";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ ok: false, error: "Nieprawidłowe źródło żądania." }, { status: 403 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
