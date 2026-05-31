import { NextRequest, NextResponse } from "next/server";
import { SubmissionType } from "@prisma/client";
import { createSubmission } from "@/lib/submissions";
import { jsonError, rateLimit } from "@/lib/security";
import { productSubmissionSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const parsed = productSubmissionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid product submission.", 422);

  const data = parsed.data;
  const submission = await createSubmission(request, SubmissionType.PRODUCT, {
    name: data.name,
    email: data.email,
    company: data.company,
    subject: data.productName,
    message: data.description,
    payload: data
  });

  return NextResponse.json({ ok: true, id: submission.id });
}
