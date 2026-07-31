import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

export const runtime = "nodejs";

function isValidSignature(rawBody: string, signature: string | null) {
  const secret = process.env.CHARIOW_WEBHOOK_SECRET;
  if (!signature || !secret) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  const expectedBuffer = Buffer.from(expected);
  const signatureBuffer = Buffer.from(signature);

  if (expectedBuffer.length !== signatureBuffer.length) return false;

  return crypto.timingSafeEqual(expectedBuffer, signatureBuffer);
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-chariow-signature");

  if (!isValidSignature(rawBody, signature)) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }

  const payload = JSON.parse(rawBody);
  const event = payload.event;

  switch (event) {
    case "successful.sale":
      console.log(
        "[chariow pulse] successful.sale",
        payload.sale?.id,
        payload.customer?.email
      );
      break;
    case "abandoned.sale":
      console.log("[chariow pulse] abandoned.sale", payload.sale?.id);
      break;
    case "failed.sale":
      console.log("[chariow pulse] failed.sale", payload.sale?.id);
      break;
    case "license.activated":
    case "license.expired":
    case "license.issued":
    case "license.revoked":
      console.log(`[chariow pulse] ${event}`, payload.license?.id);
      break;
    case "affiliate.joined":
      console.log("[chariow pulse] affiliate.joined", payload.affiliate?.id);
      break;
    default:
      console.log("[chariow pulse] unhandled event", event);
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
