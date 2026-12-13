"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { R, focusRing } from "@/components/ui/styles";
import { WELCOME_COUPON } from "@/constants/promo";

// Decorative barcode widths (bar, gap, bar, ...)
const BARS = [
  2, 1, 1, 2, 3, 1, 1, 2, 1, 1, 3, 2, 1, 1, 2, 1, 3, 1, 1, 2, 3, 1, 1, 2, 1, 1,
  3, 1, 2, 1, 1, 2, 3,
];

export function WelcomeCoupon({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);
  const [issued] = useState(() =>
    new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(WELCOME_COUPON.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div
      className="m-swing relative mx-auto mt-2 w-56 pt-10"
      style={{ filter: "drop-shadow(0 16px 20px rgba(0,0,0,0.22))" }}
    >
      <div
        className="relative text-white"
        style={{
          background: "#171717",
          clipPath: "polygon(16% 0, 84% 0, 100% 8%, 100% 100%, 0 100%, 0 8%)",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-2.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-white ring-2 ring-neutral-600"
        />
        <div className="flex flex-col items-center px-5 pb-5 pt-9 text-center">
          <div className="[@media(max-height:700px)]:hidden">
            <Logo className="text-xl" />
            <p className="mt-1 text-[11px] text-white/60">Welcome offer</p>
          </div>

          <p className="f-logo mt-2 text-7xl font-extrabold italic leading-[0.85] tracking-[-0.04em]">
            {WELCOME_COUPON.percent}%
          </p>
          <p className="mt-1.5 text-xs text-white/70">off your first order</p>

          <div className="my-3 w-full border-t border-dashed border-white/25" />

          <span className="f-head text-xl font-bold tracking-[0.12em]">
            {WELCOME_COUPON.code}
          </span>
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Code copied" : "Copy discount code"}
            className={`mt-2 flex h-8 items-center gap-1.5 ${R} bg-white px-4 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-200 ${focusRing} focus-visible:outline-white`}
          >
            {copied ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            {copied ? "Copied" : "Copy code"}
          </button>

          <div
            aria-hidden="true"
            className="mt-4 flex flex-col items-center [@media(max-height:880px)]:hidden"
          >
            <div className="flex h-8 items-stretch">
              {BARS.map((w, i) => (
                <span
                  key={i}
                  style={{
                    width: w * 1.4,
                    background:
                      i % 2 === 0 ? "rgba(255,255,255,0.85)" : "transparent",
                  }}
                />
              ))}
            </div>
            <p className="mt-2 text-[11px] text-white/50">
              Issued to {name}, {issued}
            </p>
          </div>
        </div>
      </div>

      {/* thread through the hole */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-0 z-10 h-[57px] w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-neutral-400"
      />
    </div>
  );
}
