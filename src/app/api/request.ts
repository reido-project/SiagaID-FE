// Di browser lewat proxy Next (/api), di server langsung ke backend Go.
const BASE_URL =
  typeof window === "undefined"
    ? (process.env.API_URL ?? "http://localhost:8080")
    : "/api";

export class ApiError extends Error {
  status: number;
  errors?: unknown; // detail validasi dari nvtval

  constructor(status: number, message: string, errors?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, init);
  const body = await res.json().catch(() => null);

  if (!res.ok || !body?.success) {
    const message =
      typeof body?.message === "string"
        ? body.message
        : `Request gagal (${res.status})`;
    throw new ApiError(res.status, message, body?.errors);
  }

  return body as T;
}
