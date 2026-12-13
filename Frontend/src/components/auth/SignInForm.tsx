"use client";
import Link from "next/link";
import Field from "@/components/ui/Field";
import GoogleIcon from "@/components/ui/GoogleIcon";
import RollText from "@/components/ui/RollText";
import { R, focusRing } from "@/components/ui/styles";
import { ROUTES } from "@/constants/routes";
import { useSignInForm } from "@/hooks/useSignInForm";
import { LABELS } from "./constants";

export default function SignInForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    errors,
    formError,
    isBusy,
    onSubmit,
    handleGoogle,
    fromCheckout,
    signupHref,
  } = useSignInForm(onSuccess);

  return (
    <form onSubmit={onSubmit} noValidate className="m-rise">
      <div className="text-center">
        <h1 className="f-head text-3xl font-bold leading-tight md:text-[2rem]">
          Log in to Mono
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          Track orders, reuse saved sizes and check out faster.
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
        autoComplete="current-password"
        placeholder="Enter your password"
        error={errors.password?.message}
        labelAside={
          <Link
            href={ROUTES.forgotPassword}
            className={`text-xs font-medium text-neutral-600 underline underline-offset-4 transition-colors hover:text-neutral-900 ${focusRing}`}
          >
            Forgot password?
          </Link>
        }
        {...register("password")}
      />

      <label className="mt-2 flex cursor-pointer items-center gap-3 text-sm text-neutral-700">
        <input
          type="checkbox"
          className={`h-4 w-4 flex-shrink-0 cursor-pointer rounded accent-neutral-900 ${focusRing}`}
          {...register("remember")}
        />
        Keep me logged in
      </label>

      <button
        type="submit"
        disabled={isBusy}
        className={`group mt-6 flex h-12 w-full items-center justify-center ${R} bg-neutral-900 text-sm font-semibold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:bg-neutral-500 ${focusRing}`}
      >
        {isBusy ? (
          "Logging in..."
        ) : (
          <RollText label={LABELS.signin[0]} hover={LABELS.signin[1]} />
        )}
      </button>
      <p className="mt-3 text-center text-xs text-neutral-500">
        Items in your cart are kept when you log in.
      </p>

      {fromCheckout && (
        <Link
          href={ROUTES.guestCheckout}
          className={`group mt-4 flex h-12 w-full items-center justify-center ${R} border border-neutral-200 bg-white text-sm font-semibold transition-colors hover:border-neutral-900 ${focusRing}`}
        >
          <RollText label={LABELS.guest[0]} hover={LABELS.guest[1]} />
        </Link>
      )}

      <p className="mt-6 text-center text-sm text-neutral-600">
        New to Mono?{" "}
        <Link
          href={signupHref}
          className={`font-semibold text-neutral-900 underline underline-offset-4 ${focusRing}`}
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
