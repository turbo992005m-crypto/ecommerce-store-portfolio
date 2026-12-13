"use client";
import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { Eye, EyeOff } from "lucide-react";
import { focusRing, inputBad, inputBase, inputOk } from "./styles";

type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className"> & {
  label: string;
  error?: string;
  required?: boolean;
  labelAside?: ReactNode;
};

const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { label, error, required, labelAside, type, id, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={inputId} className="block text-sm font-medium">
          {label}
          {required && (
            <>
              {" "}
              <span aria-hidden="true" className="text-red-500">
                *
              </span>
            </>
          )}
        </label>
        {labelAside}
      </div>

      <div className="relative">
        <input
          {...rest}
          id={inputId}
          ref={ref}
          type={isPassword && show ? "text" : type}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`${inputBase} ${isPassword ? "pr-12" : ""} ${error ? inputBad : inputOk}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            className={`absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 transition-colors hover:text-neutral-900 ${focusRing}`}
          >
            {show ? (
              <EyeOff size={18} aria-hidden="true" />
            ) : (
              <Eye size={18} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <p
        id={errorId}
        role="alert"
        className="mt-2 min-h-5 px-2 text-xs text-red-600"
      >
        {error ?? ""}
      </p>
    </div>
  );
});

export default Field;
