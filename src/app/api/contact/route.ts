import { NextRequest, NextResponse } from "next/server";
import { SubmissionType } from "@prisma/client";
import { contactSchema } from "@/lib/validators";
import { createSubmission } from "@/lib/submissions";
import { jsonError, rateLimit } from "@/lib/security";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid contact submission.", 422);

  const data = parsed.data;
  const submission = await createSubmission(request, SubmissionType.CONTACT, {
    name: data.name,
    email: data.email,
    company: data.company,
    phone: data.phone,
    subject: data.inquiryType,
    message: data.message,
    payload: data
  });

  return NextResponse.json({ ok: true, id: submission.id });
}
