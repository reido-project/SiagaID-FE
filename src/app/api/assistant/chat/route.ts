import { proxy } from "../../proxy";

export async function POST(req: Request) {
  return proxy("/assistant/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: await req.text(),
  });
}
