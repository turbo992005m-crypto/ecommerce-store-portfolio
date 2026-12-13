"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { focusRing } from "@/components/ui/styles";
import { fontVariables } from "@/lib/fonts";
import AuthPhotoPanel from "./AuthPhotoPanel";
import { authCss } from "./auth-styles";
import type { PanelCopy } from "./constants";

/** Two-column layout shared by the login and signup pages. */
export default function AuthShell({
  children,
  panelIndex,
  copy,
  status = "",
}: {
  children: ReactNode;
  panelIndex: number;
  copy: PanelCopy[];
  /** Announced to screen readers (e.g. "Logged in. Redirecting."). */
  status?: string;
}) {
  return (
    <div
      className={`${fontVariables} f-body grid min-h-svh w-full bg-white text-neutral-900 lg:grid-cols-2`}
    >
      <style>{authCss}</style>

      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>

      <div className="flex min-h-svh flex-col px-6 py-8 md:px-12">
        <header>
          <Link
            href="/"
            aria-label="Mono home"
            className={`inline-block ${focusRing}`}
          >
            <Logo className="text-4xl" />
          </Link>
        </header>

        <main className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
          {children}
        </main>
      </div>

      <AuthPhotoPanel panelIndex={panelIndex} copy={copy} />
    </div>
  );
}
