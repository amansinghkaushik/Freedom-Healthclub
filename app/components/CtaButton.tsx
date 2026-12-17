import Link from "next/link";
import { ArrowRight } from "lucide-react";
import React from "react";

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

interface CtaButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "light";
  showIcon?: boolean;
}

export const CtaButton = React.forwardRef<HTMLAnchorElement, CtaButtonProps>(
  (
    {
      href,
      children,
      className = "",
      variant = "primary",
      showIcon = true,
      style,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "group inline-flex h-12 w-fit items-center justify-center gap-[10px] px-5 py-3 text-[16px] font-normal leading-[1.4] whitespace-nowrap no-underline transition-colors duration-200";

    const variantStyles = {
      primary: "bg-[#003563] text-white hover:bg-[#00294d]",
      secondary: "bg-[#dce6ee] text-[#0c1822] hover:bg-[#cbdbe7]",
      light: "bg-white text-[#003563] hover:bg-[#f1f6fa]",
    }[variant];

    return (
      <Link
        ref={ref}
        href={href}
        style={{ fontFamily: SF_PRO, color: variant === "primary" ? "#fff" : undefined, ...style }}
        className={`${baseStyles} ${variantStyles} ${className}`}
        {...props}
      >
        <span>{children}</span>
        {showIcon && (
          <ArrowRight
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        )}
      </Link>
    );
  }
);

CtaButton.displayName = "CtaButton";

export default CtaButton;
