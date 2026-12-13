import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { adminGetCarta } from "@/lib/letters/service";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  try {
    const { id } = await params;
    const data = await adminGetCarta(id);
    if (!data) return NextResponse.json({ error: "No encontrada." }, { status: 404 });
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
