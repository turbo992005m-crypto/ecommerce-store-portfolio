"use client";
import { Suspense, useState } from "react";
import AuthShell from "@/components/auth/AuthShell";
import AuthSuccess from "@/components/auth/AuthSuccess";
import SignInForm from "@/components/auth/SignInForm";
import { SIGNIN_PANEL_COPY } from "@/components/auth/constants";

export default function LoginPage() {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <AuthShell
      panelIndex={isSuccess ? 1 : 0}
      copy={SIGNIN_PANEL_COPY}
      status={isSuccess ? "Logged in. Redirecting." : ""}
    >
      {isSuccess ? (
        <AuthSuccess
          title="Welcome back."
          text="Taking you back to your account."
        />
      ) : (
        // useSearchParams needs a Suspense boundary in the App Router
        <Suspense fallback={null}>
          <SignInForm onSuccess={() => setIsSuccess(true)} />
        </Suspense>
      )}
    </AuthShell>
  );
}
