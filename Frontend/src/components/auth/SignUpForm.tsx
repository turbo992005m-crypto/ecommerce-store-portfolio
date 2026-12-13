"use client";
import Link from "next/link";
import Field from "@/components/ui/Field";
import GoogleIcon from "@/components/ui/GoogleIcon";
import RollText from "@/components/ui/RollText";
import { R, focusRing } from "@/components/ui/styles";
import { useSignUpForm } from "@/hooks/useSignUpForm";
import { LABELS } from "./constants";
import { PasswordStrength } from "@/components/ui/PasswordStrength";

export default function SignUpForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    errors,
    formError,
    isBusy,
    onSubmit,
    handleGoogle,
    loginHref,
    password,
  } = useSignUpForm(onSuccess);

  return (
    <form onSubmit={onSubmit} noValidate className="m-rise">
      <div className="text-center">
        <h1 className="f-head text-3xl font-bold leading-tight md:text-[2rem]">
          Create your Mono account
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          Save your sizes, track orders and check out faster.
        </p>
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        className={`mt-7 flex h-12 w-full items-center justify-center gap-3 ${R} border border-neutral-200 bg-white text-sm font-semibold transition-colors hover:border-neutral-900 hover:bg-neutral-50 ${focusRing}`}
      >
        <GoogleIcon />
        Continue with Google
      </button>

      <div className="my-6 flex items-center gap-4 text-xs text-neutral-400">
        <span className="h-px flex-1 bg-neutral-200" />
        or
        <span className="h-px flex-1 bg-neutral-200" />
      </div>

      {formError && (
        <p
          role="alert"
          className={`mb-4 ${R} border border-red-200 bg-red-50 px-5 py-3 text-center text-xs text-red-700`}
        >
          {formError}
        </p>
      )}

      <Field
        label="Full name"
        required
        type="text"
        autoComplete="name"
        placeholder="Your name"
        error={errors.name?.message}
        {...register("name")}
      />

      <Field
        label="Email address"
        required
        type="email"
        autoComplete="email"
        inputMode="email"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="name@example.com"
        error={errors.email?.message}
        {...register("email")}
      />

      <Field
        label="Password"
        required
        type="password"
        autoComplete="new-password"
        placeholder="At least 6 characters"
        error={errors.password?.message}
        {...register("password")}
      />
      <PasswordStrength password={password} />

      <button
        type="submit"
        disabled={isBusy}
        className={`group mt-4 flex h-12 w-full items-center justify-center ${R} bg-neutral-900 text-sm font-semibold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:bg-neutral-500 ${focusRing}`}
      >
        {isBusy ? (
          "Creating account..."
        ) : (
          <RollText label={LABELS.signup[0]} hover={LABELS.signup[1]} />
        )}
      </button>

      <p className="mt-6 text-center text-sm text-neutral-600">
        Already have an account?{" "}
        <Link
          href={loginHref}
          className={`font-semibold text-neutral-900 underline underline-offset-4 ${focusRing}`}
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
