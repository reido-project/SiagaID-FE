import type { NextRequest } from "next/server";
import { proxy } from "../../proxy";

export function GET(req: NextRequest) {
  return proxy(`/facilities/nearby${req.nextUrl.search}`);
}
