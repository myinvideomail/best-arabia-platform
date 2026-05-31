import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { jsonError, rateLimit } from "@/lib/security";
import { subscriptionSchema } from "@/lib/validators";

const planAmounts = {
  STANDARD: 100,
  PREMIUM: 1000
};

export async function POST(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const parsed = subscriptionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError("Invalid subscription request.", 422);

  const intent = await prisma.subscriptionIntent.create({
    data: {
      ...parsed.data,
      amountUsd: planAmounts[parsed.data.plan]
    }
  });

  return NextResponse.json({
    ok: true,
    id: intent.id,
    plan: intent.plan,
    amountUsd: intent.amountUsd,
    message: "Subscription intent captured. Connect Stripe, PayPal, HyperPay, Moyasar, or a banking gateway to collect payment."
  });
}
