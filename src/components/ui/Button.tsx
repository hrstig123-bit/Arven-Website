import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "solid-dark" | "solid-ivory" | "outline-dark" | "outline-ivory";

const base =
  "group/btn relative isolate inline-flex min-h-13 items-center justify-center gap-4 overflow-hidden px-8 py-4 eyebrow transition-colors duration-500 ease-luxe disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  "solid-dark": "bg-graphite text-ivory",
  "solid-ivory": "bg-ivory text-graphite hover:text-ivory",
  "outline-dark":
    "text-graphite ring-1 ring-inset ring-graphite/35 hover:text-ivory",
  "outline-ivory":
    "text-ivory ring-1 ring-inset ring-ivory/45 hover:text-graphite",
};

/** Colour of the panel that slides up behind the label on hover. */
const fills: Record<Variant, string> = {
  "solid-dark": "bg-leather",
  "solid-ivory": "bg-leather",
  "outline-dark": "bg-graphite",
  "outline-ivory": "bg-ivory",
};

type SharedProps = {
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonProps = SharedProps &
  (
    | ({ href: string } & Omit<ComponentPropsWithoutRef<"a">, "className">)
    | ({ href?: undefined } & Omit<
        ComponentPropsWithoutRef<"button">,
        "className"
      >)
  );

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={cn("h-2.5 w-6 shrink-0", className)}
    >
      <path d="M0 5h22.5M18.5 1l4 4-4 4" />
    </svg>
  );
}

function Inner({
  variant,
  arrow,
  children,
}: Required<Pick<SharedProps, "variant" | "arrow">> & {
  children: ReactNode;
}) {
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 translate-y-[101%] transition-transform duration-700 ease-luxe group-hover/btn:translate-y-0",
          fills[variant],
        )}
      />
      <span>{children}</span>
      {arrow && (
        <ArrowIcon className="transition-transform duration-700 ease-luxe group-hover/btn:translate-x-1.5" />
      )}
    </>
  );
}

/** Primary call-to-action. Renders a link when `href` is given. */
export function Button({
  variant = "solid-dark",
  arrow = true,
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (props.href !== undefined) {
    return (
      <a className={classes} {...props}>
        <Inner variant={variant} arrow={arrow}>
          {children}
        </Inner>
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      <Inner variant={variant} arrow={arrow}>
        {children}
      </Inner>
    </button>
  );
}
