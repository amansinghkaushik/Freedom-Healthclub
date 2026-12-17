"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OrganizationHero } from "./OrganizationHero";
import { CtaButton } from "./CtaButton";

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  variant?: "photo" | "illustration" | "editorial" | "organization";
  actionLabel?: string;
  actionHref?: string;
  secondary?: { label: string; href: string };
  showVisual?: boolean;
};

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export { OrganizationHero };

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  variant = "editorial",
  actionLabel = "Request information",
  actionHref = "/contact",
  secondary,
  showVisual = true,
}: Props) {
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLElement>(null);
  const visualImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || variant === "organization") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        delay: 0.1,
      });

      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { opacity: 0, y: 44 },
          { opacity: 1, y: 0, duration: 0.85, clearProps: "transform" }
        );
      }

      if (introRef.current) {
        tl.fromTo(
          introRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.75, clearProps: "transform" },
          "-=0.5"
        );
      }

      if (actionsRef.current) {
        tl.fromTo(
          actionsRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: "transform" },
          "-=0.4"
        );
      }

      if (visualRef.current) {
        tl.fromTo(
          visualRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9, clearProps: "transform" },
          "-=0.45"
        );
      }

      // Ultra-prominent Parallax effect on hero visual: scrolls deeply along Y axis with user scroll
      if (visualImgRef.current && visualRef.current) {
        gsap.fromTo(
          visualImgRef.current,
          {
            yPercent: -20,
            scale: 1.1,
          },
          {
            yPercent: 20,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: visualRef.current,
              start: "clamp(top bottom)",
              end: "clamp(bottom top)",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );

        const img = visualImgRef.current;
        if (!img.complete) {
          img.addEventListener("load", () => {
            ScrollTrigger.refresh();
          }, { once: true });
        } else {
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [variant, image, pathname]);

  if (variant === "organization") {
    return (
      <OrganizationHero
        title={title}
        intro={intro}
        actionLabel={actionLabel}
        actionHref={actionHref}
        image={image || "/healthcare-operations-hero.png"}
        imageAlt={imageAlt}
      />
    );
  }

  const visualEnabled = showVisual && Boolean(image);

  return (
    <section
      ref={sectionRef}
      aria-label={`${title} Hero`}
      data-no-gsap="true"
      className="no-gsap w-full bg-white pt-10 pb-12 sm:pt-14 sm:pb-16 text-black border-b border-[#e2e8f0]"
      style={{ fontFamily: SF_PRO }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        <div
          className={`grid gap-10 lg:gap-16 items-center ${
            visualEnabled ? "lg:grid-cols-[1.1fr_0.9fr]" : "grid-cols-1"
          }`}
        >
          <div className="flex flex-col items-start max-w-[880px]">
            {/* Main Title: SF Pro, large display size, tracking -4%, matching website theme */}
            <h1
              ref={titleRef}
              style={{
                fontWeight: 400,
                lineHeight: 0.95,
                fontFamily: SF_PRO,
              }}
              className="m-0 text-[clamp(44px,6.8vw,96px)] font-normal !font-normal tracking-[-0.04em] text-[#000000] will-change-transform"
            >
              {title}
            </h1>

            {/* Intro Paragraph */}
            <p
              ref={introRef}
              style={{
                fontWeight: 400,
                fontFamily: SF_PRO,
              }}
              className="mt-6 max-w-[620px] text-left text-[clamp(16px,1.25vw,19px)] leading-[1.42] text-[#000000] will-change-transform"
            >
              {intro}
            </p>

            {/* Action Buttons */}
            <div ref={actionsRef} className="mt-8 flex flex-wrap items-center gap-4 will-change-transform">
              <CtaButton href={actionHref}>
                {actionLabel}
              </CtaButton>
              {secondary && (
                <Link
                  href={secondary.href}
                  className="inline-flex h-12 items-center justify-center px-5 py-3 text-[16px] font-normal text-[#003563] no-underline hover:underline"
                >
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>

          {visualEnabled && (
            <figure
              ref={visualRef}
              className="relative m-0 overflow-hidden rounded-2xl shadow-xl border border-[#d1dbe3] h-[400px] sm:h-[480px] w-full will-change-transform"
            >
              <img
                ref={visualImgRef}
                src={image}
                alt={imageAlt}
                className="absolute inset-x-0 -top-[36%] w-full h-[172%] object-cover will-change-transform select-none"
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

export default PageHero;
