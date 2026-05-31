import { NextRequest } from "next/server";
import { SubmissionType } from "@prisma/client";
import { prisma } from "@/lib/db";
import { getClientIp, hashIp } from "@/lib/security";

export async function createSubmission(
  request: NextRequest,
  type: SubmissionType,
  data: {
    name?: string;
    email?: string;
    company?: string;
    phone?: string;
    subject?: string;
    message?: string;
    payload?: unknown;
  }
) {
  return prisma.submission.create({
    data: {
      type,
      name: data.name,
      email: data.email,
      company: data.company,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      payload: data.payload === undefined ? undefined : JSON.parse(JSON.stringify(data.payload)),
      ipHash: hashIp(getClientIp(request)),
      userAgent: request.headers.get("user-agent") ?? undefined
    }
  });
}
