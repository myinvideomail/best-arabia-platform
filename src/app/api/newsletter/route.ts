import { NextRequest, NextResponse } from "next/server";
import { SubmissionType } from "@prisma/client";
import { prisma } from "@/lib/db";
import { createSubmission } from "@/lib/submissions";
import { jsonError, rateLimit } from "@/lib/security";
import { newsletterSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const parsed = newsletterSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid newsletter signup.", 422);

  const subscriber = await prisma.newsletterSubscriber.upsert({
    where: { email: parsed.data.email },
    create: parsed.data,
    update: { consent: parsed.data.consent, source: parsed.data.source }
  });

  await createSubmission(request, SubmissionType.NEWSLETTER, {
    email: parsed.data.email,
    subject: "Newsletter signup",
    payload: parsed.data
  });

  return NextResponse.json({ ok: true, id: subscriber.id });
}
