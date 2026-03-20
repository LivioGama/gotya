import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { attempt1, attempt2 } = await req.json();

  if (attempt1 === attempt2) {
    return NextResponse.json({ success: true });
  }
  return NextResponse.json({ success: false });
}
