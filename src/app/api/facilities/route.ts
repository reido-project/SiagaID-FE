import type { NextRequest } from "next/server";
import { proxy } from "../proxy";

export function GET(req: NextRequest) {
  return proxy(`/facilities${req.nextUrl.search}`);
}
