import { NextResponse } from "next/server";
import { uploadCartaPhoto } from "@/lib/letters/photos";
import { getClientIp, rateLimit, rateLimitResponse } from "@/lib/rate-limit";

function getToken(request: Request) {
  const auth = request.headers.get("authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) return auth.slice(7).trim();
  return null;
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const ip = getClientIp(request);
    const rl = rateLimit({ key: `photos:upload:${ip}`, limit: 60, windowMs: 10 * 60 * 1000 });
    if (!rl.ok) return rateLimitResponse(rl.resetAt);
    const { id } = await params;
    const token = getToken(request);
    if (!token) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

    const form = await request.formData();
    const file = form.get("file");
    const pie = String(form.get("pie") || "");
    const orden = Number(form.get("orden") || 0);
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Falta el archivo." }, { status: 400 });
    }
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "El archivo debe ser una imagen." }, { status: 400 });
    }
    if (file.size > 8 * 1024 * 1024) {
      return NextResponse.json({ error: "La imagen es demasiado grande (máx. 8 MB)." }, { status: 400 });
    }

    const foto = await uploadCartaPhoto({
      cartaId: id,
      editToken: token,
      file,
      pie,
      orden,
    });

    return NextResponse.json({ foto }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al subir la foto.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
