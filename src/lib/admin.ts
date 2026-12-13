export function requireAdmin(request: Request): Response | null {
  const secret = process.env.ADMIN_SECRET?.trim();
  if (!secret) {
    return new Response(JSON.stringify({ error: "ADMIN_SECRET no está configurado." }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }
  const provided = request.headers.get("x-admin-secret")?.trim();
  if (!provided || provided !== secret) {
    return new Response(JSON.stringify({ error: "No autorizado." }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  return null;
}
