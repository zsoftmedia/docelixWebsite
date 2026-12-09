import { proxyAdminRequest } from "@/lib/marketingApi";
export function GET(request: Request) { return proxyAdminRequest(request, "blog-posts"); }
export function POST(request: Request) { return proxyAdminRequest(request, "blog-posts"); }
