// Hanya dipakai route.ts (server).
const API_URL = process.env.API_URL ?? "http://localhost:8080";

export async function proxy(path: string, init?: RequestInit) {
  try {
    const res = await fetch(`${API_URL}${path}`, { ...init, cache: "no-store" });
    return new Response(res.body, {
      status: res.status,
      headers: {
        "Content-Type": res.headers.get("Content-Type") ?? "application/json",
      },
    });
  } catch (error) {
    console.error("PROXY ERROR:", path, error);
    return Response.json(
      { success: false, message: "Server tidak bisa dihubungi" },
      { status: 502 },
    );
  }
}
