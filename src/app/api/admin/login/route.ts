import { NextRequest, NextResponse } from "next/server";
import { createSession, jsonError, rateLimit, verifyAdminPassword } from "@/lib/security";
import { loginSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const parsed = loginSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid login.", 422);

  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail || parsed.data.email.toLowerCase() !== adminEmail.toLowerCase()) {
    return jsonError("Invalid credentials.", 401);
  }

  const valid = await verifyAdminPassword(parsed.data.password);
  if (!valid) return jsonError("Invalid credentials.", 401);

  const response = NextResponse.json({ ok: true });
  response.cookies.set("best_admin_session", await createSession(parsed.data.email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });
  return response;
}
