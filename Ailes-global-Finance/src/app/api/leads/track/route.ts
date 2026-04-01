import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => ({}));

  return NextResponse.json({
    ok: true,
    message: "Lead event tracked",
    payload,
    timestamp: new Date().toISOString(),
  });
}
