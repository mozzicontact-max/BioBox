import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { email, firstName, lastName, phoneNumber, phoneCountryCode } =
    await request.json();

  const origin = new URL(request.url).origin;
  const customerIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  const chariowRes = await fetch("https://api.chariow.com/v1/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.CHARIOW_API_KEY}`,
    },
    body: JSON.stringify({
      product_id: process.env.CHARIOW_PRODUCT_ID,
      email,
      first_name: firstName,
      last_name: lastName,
      phone: {
        number: phoneNumber,
        country_code: phoneCountryCode,
      },
      redirect_url: `${origin}/?paid=1`,
      ...(customerIp && { customer_ip: customerIp }),
    }),
  });

  const rawBody = await chariowRes.text();
  let result: { data?: unknown; message?: string } = {};
  try {
    result = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    return NextResponse.json(
      { message: "Réponse invalide de Chariow" },
      { status: chariowRes.status || 502 }
    );
  }

  if (!chariowRes.ok) {
    return NextResponse.json(result, { status: chariowRes.status });
  }

  return NextResponse.json(result.data, { status: chariowRes.status });
}
