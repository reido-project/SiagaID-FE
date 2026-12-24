import { proxy } from "../../proxy";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    return Response.json(
      { success: false, message: "ID tidak valid" },
      { status: 400 },
    );
  }
  return proxy(`/facilities/${id}`);
}
