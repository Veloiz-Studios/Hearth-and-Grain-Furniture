import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "dark" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  isExternal?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      isExternal,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-sans font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none";

    const variants = {
      primary:
        "bg-walnut text-white hover:bg-walnut-hover active:bg-walnut-dark shadow-sm hover:shadow",
      secondary:
        "bg-beige hover:bg-beige-dark text-espresso border border-sand/40",
      dark:
        "bg-espresso text-white hover:bg-espresso-light active:bg-black",
      outline:
        "bg-transparent border border-walnut text-walnut hover:bg-walnut hover:text-white",
      ghost:
        "bg-transparent text-espresso hover:bg-beige/40 active:bg-beige/70",
    };

    const sizes = {
      sm: "text-xs tracking-wider uppercase px-4 py-2 rounded-sm gap-2",
      md: "text-sm tracking-wide px-5 py-2.5 rounded-sm gap-2.5",
      lg: "text-base tracking-wide px-7 py-3.5 rounded-sm gap-3",
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    if (href) {
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={classes}
          >
            {children}
          </a>
        );
      }
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
