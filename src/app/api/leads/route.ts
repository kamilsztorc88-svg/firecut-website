import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isValidAdminSessionCookie, ADMIN_SESSION_COOKIE } from "@/lib/security/admin-auth";
import { leadStore } from "@/lib/leads/store";

export async function GET() {
  const cookieStore = await cookies();
  const sessionValue = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!isValidAdminSessionCookie(sessionValue)) {
    return NextResponse.json({ error: "Brak dostępu." }, { status: 401 });
  }

  const leads = await leadStore.list();
  return NextResponse.json({ leads });
}
