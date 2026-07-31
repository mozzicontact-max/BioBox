import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const payload = await request.json();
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
