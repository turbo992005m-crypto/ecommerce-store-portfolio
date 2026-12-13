import { scorePassword, STRENGTH_LABELS } from "@/helpers/password";

export function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;
  const { level, filled } = scorePassword(password);

  return (
    <div className="mt-1 flex items-center gap-3 px-1">
      <div className="flex flex-1 gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${
              filled >= i ? "bg-neutral-900" : "bg-neutral-200"
            }`}
          />
        ))}
      </div>
      <span
        aria-live="polite"
        className="w-20 text-right text-xs font-medium text-neutral-700"
      >
        Strength: {STRENGTH_LABELS[level]}
      </span>
    </div>
  );
}
