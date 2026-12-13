"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import AuthSuccess from "@/components/auth/AuthSuccess";
import SignUpForm from "@/components/auth/SignUpForm";
import { WelcomeCoupon } from "@/components/auth/WelcomeCoupon";
import { SIGNUP_PANEL_COPY } from "@/components/auth/constants";
import { R, focusRing } from "@/components/ui/styles";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/contexts/AuthContext";

export default function SignupPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const { user } = useAuth();
  const first = user?.name?.trim().split(/\s+/)[0] ?? "";

  return (
    <AuthShell
      panelIndex={isSuccess ? 1 : 0}
      copy={SIGNUP_PANEL_COPY}
      status={isSuccess ? "Account created." : ""}
    >
      {isSuccess ? (
        <AuthSuccess
          title={first ? `You're in, ${first}.` : "You're in."}
          text="Here's a little something for your first order."
        >
          <WelcomeCoupon name={first} />
          <div className="mt-4 space-y-2">
            <Link
              href="/"
              className={`flex h-11 w-full items-center justify-center ${R} bg-neutral-900 text-sm font-semibold text-white transition-colors hover:bg-black ${focusRing}`}
            >
              Start shopping
            </Link>
            <Link
              href={ROUTES.account}
              className={`flex h-11 w-full items-center justify-center ${R} border border-neutral-200 text-sm font-semibold transition-colors hover:border-neutral-900 ${focusRing}`}
            >
              Go to my account
            </Link>
          </div>
        </AuthSuccess>
      ) : (
        <Suspense fallback={null}>
          <SignUpForm onSuccess={() => setIsSuccess(true)} />
        </Suspense>
      )}
    </AuthShell>
  );
}
