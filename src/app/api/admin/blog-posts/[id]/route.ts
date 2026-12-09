import { proxyAdminRequest } from "@/lib/marketingApi";
export function PATCH(request: Request, context: { params: { id: string } }) {
  return proxyAdminRequest(request, `blog-posts/${encodeURIComponent(context.params.id)}`);
}
