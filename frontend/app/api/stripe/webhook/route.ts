import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.text();
  return NextResponse.json(
    {
      ok: true,
      message: "Stripe webhook placeholder. Add signature verification before production.",
      bodyLength: body.length
    },
    { status: 200 }
  );
}
