import { Sparkles, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Index 0 = form, 1 = success (shown for a moment before redirecting).
// Remote hosts must be allowed in next.config (images.remotePatterns).
export const IMAGES = [
  "https://images.unsplash.com/photo-1676576844085-ce6d79e4f277?w=1800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1562151270-c7d22ceb586a?w=1800&q=80&auto=format&fit=crop",
];
export const POSITIONS = ["50% 25%", "50% 35%"];

export type PanelCopy = {
  title: string;
  text: string;
  badges: { icon: LucideIcon; label: string }[];
};

// Only keep claims that are true for your store.
export const SIGNIN_PANEL_COPY: PanelCopy[] = [
  {
    title: "Welcome back to Mono.",
    text: "Pick up where you left off. Your saved sizes, favorites and order updates are waiting.",
    badges: [
      { icon: Truck, label: "Track your orders" },
      { icon: Sparkles, label: "Saved sizes & favorites" },
    ],
  },
  {
    title: "Good to see you again.",
    text: "Taking you back to your account.",
    badges: [{ icon: Sparkles, label: "Signed in" }],
  },
];

export const SIGNUP_PANEL_COPY: PanelCopy[] = [
  {
    title: "Join Mono.",
    text: "Create an account to save your sizes and favorites and follow every order.",
    badges: [
      { icon: Truck, label: "Track your orders" },
      { icon: Sparkles, label: "Saved sizes & favorites" },
    ],
  },
  {
    title: "You're all set.",
    text: "Taking you to your account.",
    badges: [{ icon: Sparkles, label: "Account created" }],
  },
];

// Button labels: [default text, text that rolls in on hover]
export const LABELS = {
  signin: ["Log in", "Welcome back"],
  signup: ["Create account", "Let's go"],
  guest: ["Continue as guest", "Check out fast"],
} as const;
