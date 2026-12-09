import { proxyAdminRequest } from "@/lib/marketingApi";
export function PATCH(request: Request, context: { params: { id: string } }) {
  return proxyAdminRequest(request, `demo-requests/${encodeURIComponent(context.params.id)}`);
}
