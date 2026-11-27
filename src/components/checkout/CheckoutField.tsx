import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

const controlClass =
  "mt-2 w-full border-b border-ivory/30 bg-transparent py-3.5 font-sans text-[0.9375rem] text-ivory outline-none transition-colors duration-500 ease-luxe placeholder:text-ivory/30 focus:border-ivory";

type FieldShellProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
};

function FieldShell({
  id,
  label,
  hint,
  error,
  optional,
  children,
}: FieldShellProps) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-ivory/55">
        {label}
        {optional ? (
          <span className="ml-2 normal-case tracking-normal text-ivory/35">
            Optional
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="type-caption mt-2 text-ivory/40">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          className="type-caption mt-2 text-champagne"
          role="alert"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

type TextFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className">;

export function CheckoutTextField({
  id,
  label,
  error,
  hint,
  optional,
  ...props
}: TextFieldProps) {
  const describedBy =
    [hint && !error ? `${id}-hint` : null, error ? `${id}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <FieldShell
      id={id}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
    >
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(controlClass, error && "border-champagne/70")}
        {...props}
      />
    </FieldShell>
  );
}

type SelectFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
} & Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "id" | "className" | "children"
>;

export function CheckoutSelectField({
  id,
  label,
  error,
  hint,
  optional,
  children,
  ...props
}: SelectFieldProps) {
  const describedBy =
    [hint && !error ? `${id}-hint` : null, error ? `${id}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <FieldShell
      id={id}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
    >
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          controlClass,
          "appearance-none pr-8",
          error && "border-champagne/70",
          !props.value && "text-ivory/35",
        )}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}
