import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE } from "@/constants/auth";
import { BACKEND_ENDPOINTS, backendRequest, errorMessage } from "@/lib/backend";
import { clearSession } from "@/lib/session";
import type { User } from "@/types/user";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE)?.value;
  if (!token) {
    return NextResponse.json(
      { message: "Not authenticated" },
      { status: 401, headers: NO_STORE },
    );
  }

  try {
    const result = await backendRequest<User>(BACKEND_ENDPOINTS.me, { token });

    if (result.status === 401) {
      // Token expired or revoked: drop the stale cookies.
      const res = NextResponse.json(
        { message: "Not authenticated" },
        { status: 401, headers: NO_STORE },
      );
      clearSession(res);
      return res;
    }
    if (!result.ok || !result.data) {
      return NextResponse.json(
        { message: errorMessage(result.data, "Could not load your account.") },
        { status: result.ok ? 502 : result.status, headers: NO_STORE },
      );
    }
    return NextResponse.json(result.data, { headers: NO_STORE });
  } catch {
    return NextResponse.json(
      { message: "Can't reach the server. Please try again." },
      { status: 502, headers: NO_STORE },
    );
  }
}
