import { NextRequest, NextResponse } from "next/server";
import { createResource, listResource } from "@/lib/admin-content";
import { jsonError, requireAdmin } from "@/lib/security";

type RouteParams = {
  params: Promise<{ resource: string }>;
};

export async function GET(request: NextRequest, { params }: RouteParams) {
  if (!(await requireAdmin(request))) return jsonError("Unauthorized.", 401);

  try {
    const { resource } = await params;
    return NextResponse.json({ ok: true, items: await listResource(resource) });
  } catch {
    return jsonError("Unsupported resource.", 404);
  }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  if (!(await requireAdmin(request))) return jsonError("Unauthorized.", 401);

  try {
    const { resource } = await params;
    const body = await request.json();
    return NextResponse.json({ ok: true, item: await createResource(resource, body) });
  } catch {
    return jsonError("Could not create content item.", 422);
  }
}
