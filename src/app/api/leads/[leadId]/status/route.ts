import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { isValidAdminSessionCookie, ADMIN_SESSION_COOKIE } from "@/lib/security/admin-auth";
import { isSameOriginRequest } from "@/lib/security/origin-check";
import { leadStore } from "@/lib/leads/store";
import { LeadStatusEnum } from "@/types/lead";

const BodySchema = z.object({ status: LeadStatusEnum });

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ leadId: string }> },
) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Nieprawidłowe źródło żądania." }, { status: 403 });
  }

  const cookieStore = await cookies();
  const sessionValue = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!isValidAdminSessionCookie(sessionValue)) {
    return NextResponse.json({ error: "Brak dostępu." }, { status: 401 });
  }

  const { leadId } = await params;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe dane." }, { status: 400 });
  }

  const parsed = BodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Nieprawidłowy status." }, { status: 422 });
  }

  try {
    const lead = await leadStore.updateStatus(leadId, parsed.data.status);
    return NextResponse.json({ lead });
  } catch {
    return NextResponse.json({ error: "Nie znaleziono zgłoszenia." }, { status: 404 });
  }
}
