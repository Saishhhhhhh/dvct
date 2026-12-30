import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-body font-medium leading-none transition-all duration-[var(--duration-ui)] ease-[var(--ease-editorial)] rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-b from-[#27272C] via-[#17171B] to-[#0F0F12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] group-hover:from-[#2C2C32] group-hover:to-[#121216]",
        secondary:
          "bg-transparent text-[var(--color-ink)] border border-[var(--color-line)] hover:border-[var(--color-ink)] hover:bg-[var(--color-soft)] font-semibold",
        "secondary-dark":
          "bg-white/[0.04] text-white border border-white/25 hover:border-white hover:bg-white/10 font-semibold",
        "primary-on-dark":
          "bg-white text-[var(--color-ink)] hover:bg-[var(--color-soft)] border border-transparent hover:-translate-y-0.5 font-semibold",
      },
      size: {
        xs: "h-9 px-4 text-[13.5px] sm:px-5",
        sm: "h-10 px-5 text-[14px]",
        default: "h-11 px-6 text-[14.5px]",
        lg: "h-12 px-7 text-[15px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  wrapperClassName?: string;
}

export function Button({
  className,
  wrapperClassName,
  variant = "primary",
  size,
  href,
  children,
  tabIndex,
  ...props
}: ButtonProps) {
  const isPrimary = variant === "primary" || !variant;
  const innerClass = cn(
    buttonVariants({ variant, size }),
    isPrimary && "relative z-10 w-full tracking-[-0.01em]",
    className
  );

  const innerElement = href ? (
    <Link href={href} tabIndex={tabIndex} className={innerClass}>
      {children}
    </Link>
  ) : (
    <button tabIndex={tabIndex} className={innerClass} {...props}>
      {children}
    </button>
  );

  if (!isPrimary) {
    return innerElement;
  }

  return (
    <div
      className={cn(
        "group relative inline-flex shrink-0 rounded-full bg-black/55 p-[3.5px] ring-1 ring-white/15 backdrop-blur-md shadow-[0_6px_22px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:-translate-y-0.5",
        wrapperClassName
      )}
    >
      {/* Rest-state crisp top-edge specular highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 -top-[1px] h-[1.5px] bg-gradient-to-r from-transparent via-cyan-300/85 to-transparent transition-opacity duration-200 group-hover:opacity-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-7 -top-1 h-2 rounded-full bg-cyan-400/25 blur-sm transition-opacity duration-200 group-hover:opacity-0"
      />

      {/* Thin 1.5px inner rim with fast revolving Gemini-spectrum arc on hover */}
      <div className="relative flex-1 overflow-hidden rounded-full bg-white/15 p-[1.5px]">
        <span
          aria-hidden="true"
          className="animate-dvct-spin-border pointer-events-none absolute left-1/2 top-1/2 h-[360%] w-[360%] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 185deg, #38BDF8 240deg, #4285F4 282deg, #9B72CB 318deg, #D96570 345deg, transparent 360deg)",
          }}
        />
        {innerElement}
      </div>
    </div>
  );
}
