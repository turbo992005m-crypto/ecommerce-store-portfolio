import { NextResponse, type NextRequest } from "next/server";
import { assertSameOrigin } from "@/lib/csrf";
import { BACKEND_ENDPOINTS, backendRequest, errorMessage } from "@/lib/backend";
import { setSession } from "@/lib/session";
import { signUpSchema } from "@/schemas/auth.schema";
import type { BackendAuthResponse } from "@/types/user";

export async function POST(request: NextRequest) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;

  const parsed = signUpSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "Invalid data" },
      { status: 400 },
    );
  }

  try {
    const result = await backendRequest<BackendAuthResponse>(
      BACKEND_ENDPOINTS.register,
      { method: "POST", body: parsed.data },
    );

    if (!result.ok || !result.data?.token || !result.data.user) {
      return NextResponse.json(
        {
          message: errorMessage(
            result.data,
            "We couldn't create your account.",
          ),
        },
        { status: result.ok ? 502 : result.status },
      );
    }

    const res = NextResponse.json({ user: result.data.user }, { status: 201 });
    setSession(res, {
      token: result.data.token,
      role: result.data.user.role,
      remember: true,
    });
    return res;
  } catch {
    return NextResponse.json(
      { message: "Can't reach the server. Please try again." },
      { status: 502 },
    );
  }
}
