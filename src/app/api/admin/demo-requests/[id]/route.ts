import { proxyAdminRequest } from "@/lib/marketingApi";
export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  return proxyAdminRequest(request, `demo-requests/${encodeURIComponent(id)}`);
}
