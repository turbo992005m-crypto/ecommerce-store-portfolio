import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE } from "@/constants/auth";
import { assertSameOrigin } from "@/lib/csrf";
import { BACKEND_ENDPOINTS, backendRequest } from "@/lib/backend";
import { clearSession } from "@/lib/session";

export async function POST(request: NextRequest) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;

  const token = request.cookies.get(AUTH_COOKIE)?.value;

  // Best effort: tell the backend to revoke the token, but always clear our cookies.
  if (token) {
    try {
      await backendRequest(BACKEND_ENDPOINTS.logout, { method: "POST", token });
    } catch {
      /* ignore */
    }
  }

  const res = new NextResponse(null, { status: 204 });
  clearSession(res);
  return res;
}
