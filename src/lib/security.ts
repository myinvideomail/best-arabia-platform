import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { env } from "@/lib/env";

const encoder = new TextEncoder();
const buckets = new Map<string, { count: number; resetAt: number }>();

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

export function getClientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function hashIp(ip: string) {
  return createHash("sha256").update(`${ip}:${env.authSecret}`).digest("hex");
}

export function rateLimit(request: NextRequest) {
  const key = hashIp(getClientIp(request));
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || current.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + env.rateWindowMs });
    return null;
  }

  current.count += 1;
  if (current.count > env.rateMax) return jsonError("Too many requests. Please wait and try again.", 429);
  return null;
}

export async function createSession(email: string) {
  return new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(encoder.encode(env.authSecret));
}

export async function readSession(request: NextRequest) {
  const token = request.cookies.get("best_admin_session")?.value;
  if (!token) return null;

  try {
    const verified = await jwtVerify(token, encoder.encode(env.authSecret));
    return verified.payload as { email?: string; role?: string };
  } catch {
    return null;
  }
}

export async function requireAdmin(request: NextRequest) {
  const session = await readSession(request);
  if (session?.role !== "admin" || !session.email) return null;
  return session;
}

export async function verifyAdminPassword(password: string) {
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (hash) return bcrypt.compare(password, hash);

  if (process.env.NODE_ENV !== "production" && process.env.ADMIN_PASSWORD) {
    return password === process.env.ADMIN_PASSWORD;
  }

  return false;
}
