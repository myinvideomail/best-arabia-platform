import { NextRequest, NextResponse } from "next/server";
import { SubmissionType } from "@prisma/client";
import { createSubmission } from "@/lib/submissions";
import { jsonError, rateLimit } from "@/lib/security";
import { logisticsSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const parsed = logisticsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid logistics request.", 422);

  const data = parsed.data;
  const submission = await createSubmission(request, SubmissionType.LOGISTICS, {
    name: data.name,
    email: data.email,
    company: data.company,
    subject: `${data.origin} to ${data.destination}`,
    message: data.message,
    payload: data
  });

  return NextResponse.json({ ok: true, id: submission.id });
}
