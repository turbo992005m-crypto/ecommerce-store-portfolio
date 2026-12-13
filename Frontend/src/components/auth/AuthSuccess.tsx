"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { R } from "@/components/ui/styles";

export default function AuthSuccess({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="text-center">
      <span
        className={`m-pop mx-auto flex h-12 w-12 items-center justify-center ${R} bg-neutral-900 text-white ring-[6px] ring-neutral-100`}
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path className="m-check" d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="m-rise f-head mt-4 text-3xl font-bold leading-tight outline-none"
        style={{ animationDelay: "120ms" }}
      >
        {title}
      </h1>
      <p
        className="m-rise mt-2 text-sm text-neutral-500"
        style={{ animationDelay: "200ms" }}
      >
        {text}
      </p>
      {children}
    </div>
  );
}
