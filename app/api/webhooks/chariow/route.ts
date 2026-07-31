import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const payload = await request.json();

  if (payload?.event !== "successful.sale" || !payload?.sale?.id) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  try {
    const saleRes = await fetch(
      `https://api.chariow.com/v1/sales/${payload.sale.id}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.CHARIOW_API_KEY}`,
        },
      }
    );

    const result = await saleRes.json();
    const sale = result.data;

    if (sale?.status === "completed") {
      console.log("Accès débloqué pour " + sale.customer.email);
    }
  } catch (error) {
    console.error("[chariow webhook] failed to fetch sale", error);
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
