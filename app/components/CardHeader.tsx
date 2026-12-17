import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import React from "react";

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export type CardHeaderProps = {
  label: string;
  href: string;
  ariaLabel: string;
  badgeRef?: React.RefObject<HTMLParagraphElement | null>;
  className?: string;
};

export function CardHeader({
  label,
  href,
  ariaLabel,
  badgeRef,
  className = "",
}: CardHeaderProps) {
  return (
    <div className={`relative z-10 flex w-full items-center justify-between ${className}`}>
      <p
        ref={badgeRef}
        style={{ fontFamily: SF_PRO }}
        className="m-0 whitespace-nowrap text-justify text-[16px] font-normal leading-none tracking-[-0.04em] text-black uppercase will-change-transform"
      >
        {label}
      </p>
      <Link
        href={href}
        aria-label={ariaLabel}
        style={{ color: "#fff" }}
        className="flex h-12 w-12 items-center justify-center overflow-clip bg-[#003563] transition-colors duration-200 hover:bg-[#00294d]"
      >
        <ArrowUpRight
          size={18}
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0"
        />
      </Link>
    </div>
  );
}

export default CardHeader;
