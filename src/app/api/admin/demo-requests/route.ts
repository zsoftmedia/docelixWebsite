import { proxyAdminRequest } from "@/lib/marketingApi";
export function GET(request: Request) { return proxyAdminRequest(request, "demo-requests"); }
