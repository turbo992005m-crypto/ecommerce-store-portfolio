import { NextResponse, type NextRequest } from "next/server";
import { assertSameOrigin } from "@/lib/csrf";
import { BACKEND_ENDPOINTS, backendRequest, errorMessage } from "@/lib/backend";
import { setSession } from "@/lib/session";
import { signInFormSchema } from "@/schemas/auth.schema";
import type { BackendAuthResponse } from "@/types/user";

export async function POST(request: NextRequest) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;

  const parsed = signInFormSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "Invalid data" },
      { status: 400 },
    );
  }

  const { remember, ...credentials } = parsed.data;

  try {
    const result = await backendRequest<BackendAuthResponse>(
      BACKEND_ENDPOINTS.login,
      { method: "POST", body: credentials },
    );

    if (!result.ok || !result.data?.token || !result.data.user) {
      return NextResponse.json(
        { message: errorMessage(result.data, "We couldn't log you in.") },
        { status: result.ok ? 502 : result.status },
      );
    }

    // The token goes into an httpOnly cookie. Only the user is sent to the browser.
    const res = NextResponse.json({ user: result.data.user });
    setSession(res, {
      token: result.data.token,
      role: result.data.user.role,
      remember,
    });
    return res;
  } catch {
    return NextResponse.json(
      { message: "Can't reach the server. Please try again." },
      { status: 502 },
    );
  }
}
