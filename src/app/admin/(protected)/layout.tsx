import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isValidAdminSessionCookie, ADMIN_SESSION_COOKIE } from "@/lib/security/admin-auth";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const sessionValue = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (!isValidAdminSessionCookie(sessionValue)) {
    redirect("/admin/login");
  }

  return <>{children}</>;
}
