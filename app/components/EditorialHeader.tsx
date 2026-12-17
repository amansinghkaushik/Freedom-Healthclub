import React from "react";

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

interface EditorialHeaderProps {
  title: string;
  intro?: string;
  eyebrow?: string;
  maxWidth?: string;
  ariaLabel?: string;
}

export function EditorialHeader({
  title,
  intro,
  eyebrow,
  maxWidth = "880px",
  ariaLabel,
}: EditorialHeaderProps) {
  return (
    <section
      aria-label={ariaLabel || `${title} Header`}
      style={{ fontFamily: SF_PRO }}
      className="w-full bg-white pt-10 pb-12 sm:pt-14 sm:pb-16 text-black border-b border-[#e2e8f0]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div style={{ maxWidth }}>
          {eyebrow && (
            <p className="eyebrow text-[13px] uppercase tracking-wider text-[#64748b] mb-3">
              {eyebrow}
            </p>
          )}
          <h1
            style={{
              fontWeight: 400,
              lineHeight: 0.95,
              fontFamily: SF_PRO,
            }}
            className="m-0 text-[clamp(44px,6.8vw,96px)] font-normal !font-normal tracking-[-0.04em] text-[#000000]"
          >
            {title}
          </h1>
          {intro && (
            <p
              style={{
                fontWeight: 400,
                fontFamily: SF_PRO,
              }}
              className="mt-6 max-w-[680px] text-left text-[clamp(16px,1.25vw,19px)] leading-[1.42] text-[#000000]"
            >
              {intro}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default EditorialHeader;
