import React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "solid" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
  href?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  solid: "bg-brand text-white hover:bg-[#419945] hover:shadow-[0_8px_24px_rgba(76,175,80,.35)] hover:-translate-y-1",
  ghost: "text-brand hover:opacity-70",
  outline: "border border-brand text-brand hover:bg-brand hover:text-white",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 min-w-[80px] px-4 text-[13px]",
  md: "h-[52px] min-w-[128px] px-6 text-[15px]",
  lg: "h-14 min-w-[160px] px-8 text-[16px]",
};

/**
 * Reusable Button primitive.
 * When `href` is provided it renders an <a> tag instead of <button>.
 */
export function Button({
  variant = "solid",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";

  const classes = cn(base, variantStyles[variant], sizeStyles[size], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
